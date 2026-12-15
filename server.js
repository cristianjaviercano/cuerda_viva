import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { analyzeItems, buildItemBank, observedSecondsByType } from './js/item-analysis.js';
import { SKILL_UNITS } from './js/curriculum-db.js';
import {
  createRecordStore,
  createUserService,
  createCompositionService,
  publicUser,
  isValidId
} from './lib/data-services.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 8080);
// Carpeta local de datos (en Vercel sin Blob, /tmp es efímero: se avisa en /api/health).
const DEFAULT_DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'cuerdaviva_store')
  : path.join(__dirname, 'data', 'store');

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.mjs': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.webmanifest': 'application/manifest+json; charset=UTF-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function readJsonBody(req, maxBytes = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let body = '';
    let bytes = 0;
    req.on('data', chunk => {
      bytes += chunk.length;
      if (bytes > maxBytes) {
        reject(new Error('Payload demasiado grande'));
        req.destroy();
        return;
      }
      body += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (_) {
        reject(new Error('JSON inválido'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, securityHeaders({
    'Content-Type': 'application/json; charset=UTF-8',
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  }));
  res.end(JSON.stringify(data));
}

// ==================== CABECERAS DE SEGURIDAD ====================
// La CSP bloquea scripts inyectados (solo se ejecuta código propio y Three.js desde esm.sh;
// vercel.live permite la barra de comentarios en las vistas previas de Vercel).
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' https://esm.sh https://vercel.live",
  "connect-src 'self' https://esm.sh https://vercel.live wss://ws-us3.pusher.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://vercel.live",
  "font-src 'self' https://fonts.gstatic.com https://vercel.live",
  "img-src 'self' data: blob: https://vercel.live https://vercel.com",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "frame-src https://vercel.live",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'"
].join('; ');

export function securityHeaders(extra = {}) {
  return {
    'Content-Security-Policy': CONTENT_SECURITY_POLICY,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'microphone=(self), camera=(), geolocation=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    ...extra
  };
}

let cachedBlobApi;
async function loadBlobApi() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  if (cachedBlobApi === undefined) {
    try {
      const mod = await import('@vercel/blob');
      cachedBlobApi = { put: mod.put, get: mod.get, del: mod.del, list: mod.list };
    } catch (err) {
      console.warn('Vercel Blob no disponible:', err?.message || err);
      cachedBlobApi = null;
    }
  }
  return cachedBlobApi;
}

function bearerToken(req) {
  const h = String(req.headers?.authorization || req.headers?.Authorization || '');
  const m = h.match(/^Bearer\s+([A-Za-z0-9_-]{16,128})$/);
  return m ? m[1] : null;
}

/**
 * @param {object} opts
 * @param {string} [opts.rootDir]  raíz de archivos estáticos
 * @param {string} [opts.dataDir]  carpeta local de datos (modo sin Blob)
 * @param {object|null} [opts.blobApi] API de Blob inyectada (pruebas); por defecto se usa @vercel/blob si hay token
 */
export function createRequestHandler({ rootDir = __dirname, dataDir = DEFAULT_DATA_DIR, blobApi } = {}) {
  let services = null;
  async function getServices() {
    if (services) return services;
    const api = blobApi !== undefined ? blobApi : await loadBlobApi();
    const store = createRecordStore({
      dir: dataDir,
      blobApi: api,
      secret: process.env.CUERDAVIVA_SECRET || process.env.BLOB_READ_WRITE_TOKEN || 'cuerdaviva-dev'
    });
    services = { store, users: createUserService(store), compositions: createCompositionService(store) };
    return services;
  }

  return async function handleRequest(req, res) {
    const rawUrl = req.url || '/';
    let reqPath;
    try {
      reqPath = decodeURIComponent(rawUrl.split('?')[0]);
    } catch (_) {
      return sendJson(res, 400, { error: 'URL inválida.' });
    }
    const method = (req.method || 'GET').toUpperCase();
    const cleanPath = reqPath.startsWith('/api') ? (reqPath.slice(4) || '/') : reqPath;
    const isApi = reqPath.startsWith('/api') || cleanPath === '/health' || cleanPath.startsWith('/users') || cleanPath.startsWith('/compositions');

    // ==================== API REST (perfiles, bitácora y composiciones) ====================
    if (isApi) {
      try {
        const { store, users, compositions } = await getServices();
        const unauthorized = () => sendJson(res, 401, { error: 'Falta o no es válido el token de este perfil.' });

        if (method === 'GET' && (cleanPath === '/health' || cleanPath === '' || cleanPath === '/')) {
          return sendJson(res, 200, {
            ok: true,
            storage: store.mode,
            access: store.accessMode,
            persistent: store.mode === 'cloud' || !process.env.VERCEL
          });
        }

        // Analítica de ítems agregada y anónima (sin nombres ni ids).
        if (method === 'GET' && cleanPath === '/analytics/items') {
          const all = await users.allForAnalytics();
          const analysis = analyzeItems(all, buildItemBank(SKILL_UNITS));
          return sendJson(res, 200, { ...analysis, observedSecondsByType: observedSecondsByType(all) });
        }

        // Ya no existe un listado global de estudiantes: cada dispositivo conoce solo sus perfiles.
        if (method === 'GET' && cleanPath === '/users') {
          return sendJson(res, 200, { users: [], activeUserId: null });
        }

        if (method === 'POST' && cleanPath === '/users/register') {
          const body = await readJsonBody(req);
          const result = await users.register(body);
          if (result.error) return sendJson(res, result.status || 400, { error: result.error });
          return sendJson(res, 201, result);
        }

        if (method === 'POST' && cleanPath === '/users/select') {
          const body = await readJsonBody(req);
          const record = await users.authenticate(String(body.userId || ''), bearerToken(req));
          if (!record) return unauthorized();
          return sendJson(res, 200, { user: publicUser(record) });
        }

        const userMatch = cleanPath.match(/^\/users\/([^/]+)(?:\/(state|log|logs|remediation))?$/);
        if (userMatch) {
          const record = await users.authenticate(userMatch[1], bearerToken(req));
          if (!record) return unauthorized();
          const action = userMatch[2] || '';

          if (method === 'GET' && !action) return sendJson(res, 200, { user: publicUser(record) });
          if (method === 'DELETE' && !action) return sendJson(res, 200, await users.remove(record));
          if (method === 'PUT' && action === 'state') {
            const body = await readJsonBody(req);
            return sendJson(res, 200, await users.updateState(record, body.state || body));
          }
          if (method === 'POST' && action === 'log') {
            return sendJson(res, 201, await users.appendLog(record, await readJsonBody(req)));
          }
          if (method === 'POST' && action === 'remediation') {
            const result = await users.recordRemediation(record, await readJsonBody(req));
            if (result.error) return sendJson(res, result.status || 400, { error: result.error });
            return sendJson(res, 200, result);
          }
          if (method === 'DELETE' && action === 'logs') return sendJson(res, 200, await users.clearLogs(record));
          return sendJson(res, 405, { error: 'Método no permitido.' });
        }

        // Composiciones: solo el dueño (perfil + token) puede listarlas, guardarlas o borrarlas.
        if (cleanPath === '/compositions' || cleanPath.startsWith('/compositions/')) {
          const ownerId = String(req.headers?.['x-cuerdaviva-user'] || '');
          const owner = await users.authenticate(ownerId, bearerToken(req));
          if (!owner) return unauthorized();

          if (method === 'GET' && cleanPath === '/compositions') {
            return sendJson(res, 200, await compositions.list(owner.id));
          }
          if (method === 'POST' && cleanPath === '/compositions') {
            const result = await compositions.upsert(owner.id, await readJsonBody(req, 256 * 1024));
            if (result.error) return sendJson(res, result.status || 400, { error: result.error });
            return sendJson(res, result.created ? 201 : 200, result);
          }
          const compMatch = cleanPath.match(/^\/compositions\/([^/]+)$/);
          if (compMatch && method === 'DELETE') {
            if (!isValidId(compMatch[1])) return sendJson(res, 400, { error: 'Id inválido.' });
            const result = await compositions.remove(owner.id, compMatch[1]);
            if (result.error) return sendJson(res, result.status || 404, { error: result.error });
            return sendJson(res, 200, result);
          }
        }

        return sendJson(res, 404, { error: 'Endpoint API no encontrado.' });
      } catch (err) {
        const clientError = /JSON inválido|Payload demasiado grande/.test(err?.message || '');
        if (!clientError) console.error('Error en API:', err?.message || err);
        return sendJson(res, clientError ? 400 : 500, { error: clientError ? err.message : 'Error interno del servidor.' });
      }
    }

    // ==================== ARCHIVOS ESTÁTICOS ====================
    let filePath = reqPath === '/' ? '/index.html' : reqPath;
    const resolvedPath = path.resolve(rootDir, '.' + filePath);
    if (!resolvedPath.startsWith(rootDir)) {
      res.writeHead(403, securityHeaders({ 'Content-Type': 'text/plain; charset=UTF-8' }));
      res.end('403 Forbidden');
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(resolvedPath, (err, content) => {
      if (err) {
        if (err.code === 'ENOENT') {
          res.writeHead(404, securityHeaders({ 'Content-Type': 'text/plain; charset=UTF-8' }));
          res.end('404 Not Found');
        } else {
          res.writeHead(500, securityHeaders({ 'Content-Type': 'text/plain; charset=UTF-8' }));
          res.end(`Error del servidor: ${err.code}`);
        }
      } else {
        res.writeHead(200, securityHeaders({
          'Content-Type': contentType,
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        }));
        res.end(content);
      }
    });
  };
}

export function startServer(port = PORT, maxAttempts = 5) {
  const handler = createRequestHandler();
  const server = http.createServer(handler);
  let currentPort = port;

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && currentPort < port + maxAttempts) {
      currentPort++;
      console.warn(`⚠️ Puerto ${currentPort - 1} ocupado. Probando automáticamente en el puerto ${currentPort}...`);
      setTimeout(() => server.listen(currentPort), 120);
    } else {
      console.error('Error al iniciar el servidor HTTP:', err);
    }
  });

  server.listen(port, () => {
    const actualPort = server.address().port;
    console.log('='.repeat(72));
    console.log(`🎸 CuerdaViva! corriendo en http://localhost:${actualPort}`);
    console.log(`   Alabanzas Católicas + Vallenato, Cumbia, Porro & Pasillo (Método Keyner)`);
    console.log(`   API de Registro de Usuarios & Bitácora activa en /api/users`);
    console.log('='.repeat(72));
  });
  return server;
}

const arg1 = process.argv[1] ? path.resolve(process.argv[1]) : '';
const thisFile = path.resolve(__filename);
const isAudit = arg1.includes('audit');
const isDirectRun = !isAudit && (arg1 === thisFile || Boolean(process.env.VERCEL));

if (isDirectRun) {
  startServer();
}

const defaultHandler = createRequestHandler({ rootDir: __dirname });

export default function handler(req, res) {
  return defaultHandler(req, res);
}
