// ============================================================================
// lib/data-services.js
// Persistencia segura de perfiles, bitácora y composiciones.
//
// • Un registro por archivo (no un JSON global): dos estudiantes que guardan a la
//   vez no se pisan los datos.
// • En Vercel usa Vercel Blob PRIVADO (si el almacén no lo admite, cae a público con
//   rutas impredecibles); en local, archivos en data/store/.
// • Las rutas se derivan con HMAC: conocer un id no permite adivinar dónde está.
// • Identidad sin cuentas: cada perfil recibe un token secreto que solo vive en su
//   dispositivo; el servidor guarda únicamente su hash SHA-256.
// ============================================================================

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const ID_RE = /^[A-Za-z0-9_-]{3,80}$/;
const MAX_LOGS = 2000;
const MAX_SESSIONS = 300;
const MAX_COMPOSITIONS_PER_USER = 200;
const MAX_COMPOSITION_CHARS = 20000;

export function sha256(text) {
  return crypto.createHash('sha256').update(String(text)).digest('hex');
}

export function makeId(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
}

export function isValidId(id) {
  return typeof id === 'string' && ID_RE.test(id);
}

function safeEqualHex(a, b) {
  const ba = Buffer.from(String(a), 'hex');
  const bb = Buffer.from(String(b), 'hex');
  return ba.length === bb.length && ba.length > 0 && crypto.timingSafeEqual(ba, bb);
}

// ---------------------------------------------------------------------------
// ALMACÉN DE REGISTROS
// ---------------------------------------------------------------------------
/**
 * @param {object} opts
 * @param {string} opts.dir        carpeta local (modo archivo)
 * @param {object} [opts.blobApi]  { put, get, del, list } de @vercel/blob (o un doble de prueba)
 * @param {string} [opts.secret]   clave HMAC para derivar rutas
 */
export function createRecordStore({ dir, blobApi = null, secret = 'cuerdaviva-dev' } = {}) {
  const mode = blobApi ? 'cloud' : 'local';
  let blobAccess = 'private';

  const keyFor = (kind, id) => crypto.createHmac('sha256', secret).update(`${kind}:${id}`).digest('hex').slice(0, 40);
  const blobPath = (kind, id) => `cuerdaviva/v2/${kind}/${keyFor(kind, id)}.json`;
  const filePath = (kind, id) => path.join(dir, kind, `${keyFor(kind, id)}.json`);

  async function readStream(result) {
    if (!result || !result.stream) return null;
    return new Response(result.stream).text();
  }

  async function blobGet(pathname) {
    try {
      return await readStream(await blobApi.get(pathname, { access: blobAccess, useCache: false }));
    } catch (err) {
      if (/not ?found/i.test(err?.message || '') || err?.name === 'BlobNotFoundError') return null;
      if (blobAccess === 'private' && /access|private|public/i.test(err?.message || '')) {
        blobAccess = 'public';
        return readStream(await blobApi.get(pathname, { access: blobAccess, useCache: false }));
      }
      throw err;
    }
  }

  async function blobPut(pathname, body) {
    const options = () => ({
      access: blobAccess,
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: 'application/json',
      cacheControlMaxAge: 60
    });
    try {
      await blobApi.put(pathname, body, options());
    } catch (err) {
      // Almacenes creados como públicos no aceptan blobs privados: la ruta HMAC sigue siendo impredecible.
      if (blobAccess === 'private' && /access|private|public/i.test(err?.message || '')) {
        blobAccess = 'public';
        await blobApi.put(pathname, body, options());
      } else {
        throw err;
      }
    }
  }

  return {
    mode,
    get accessMode() { return mode === 'cloud' ? blobAccess : 'local'; },

    async get(kind, id) {
      if (mode === 'cloud') {
        const text = await blobGet(blobPath(kind, id));
        return text ? JSON.parse(text) : null;
      }
      try {
        return JSON.parse(fs.readFileSync(filePath(kind, id), 'utf8'));
      } catch (_) {
        return null;
      }
    },

    async put(kind, id, record) {
      const body = JSON.stringify(record);
      if (mode === 'cloud') return blobPut(blobPath(kind, id), body);
      const file = filePath(kind, id);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const tmp = `${file}.${process.pid}.tmp`;
      fs.writeFileSync(tmp, body, 'utf8');
      fs.renameSync(tmp, file);
    },

    async del(kind, id) {
      if (mode === 'cloud') return blobApi.del(blobPath(kind, id));
      try { fs.unlinkSync(filePath(kind, id)); } catch (_) {}
    },

    /** Todos los registros de un tipo (para analítica agregada). */
    async list(kind, max = 1000) {
      if (mode === 'cloud') {
        const res = await blobApi.list({ prefix: `cuerdaviva/v2/${kind}/`, limit: max });
        const out = [];
        for (const b of res.blobs || []) {
          const text = await blobGet(b.pathname).catch(() => null);
          if (text) out.push(JSON.parse(text));
        }
        return out;
      }
      const folder = path.join(dir, kind);
      if (!fs.existsSync(folder)) return [];
      return fs.readdirSync(folder).filter(f => f.endsWith('.json')).slice(0, max).map(f => {
        try { return JSON.parse(fs.readFileSync(path.join(folder, f), 'utf8')); } catch (_) { return null; }
      }).filter(Boolean);
    }
  };
}

// ---------------------------------------------------------------------------
// PERFILES Y BITÁCORA
// ---------------------------------------------------------------------------
export function createDefaultState() {
  return {
    xp: 0,
    dailyXp: 0,
    dailyGoal: 50,
    streak: 1,
    lastDate: new Date().toISOString().slice(0, 10),
    hearts: 5,
    instrument: 'nylon',
    completedLessons: [],
    completedDays: []
  };
}

function normalizeLog(logEntry = {}) {
  const outcome = logEntry.outcome === 'no_acierto' ? 'no_acierto' : 'acierto';
  return {
    id: isValidId(logEntry.id) ? logEntry.id : makeId('log'),
    timestamp: String(logEntry.timestamp || new Date().toISOString()).slice(0, 40),
    lessonId: String(logEntry.lessonId || 'free_practice').slice(0, 80),
    lessonTitle: String(logEntry.lessonTitle || '').slice(0, 200),
    unitId: String(logEntry.unitId || '').slice(0, 40),
    questionId: String(logEntry.questionId || '').slice(0, 80),
    questionText: String(logEntry.questionText || '').slice(0, 400),
    questionType: String(logEntry.questionType || 'quiz').slice(0, 40),
    theoryId: String(logEntry.theoryId || 'general_music').slice(0, 80),
    theoryTitle: String(logEntry.theoryTitle || 'Teoría Musical').slice(0, 200),
    outcome,
    phase: logEntry.phase === 'remediation' ? 'remediation' : 'initial',
    userAnswer: String(logEntry.userAnswer || '').slice(0, 400),
    expectedAnswer: String(logEntry.expectedAnswer || '').slice(0, 400),
    durationMs: Number.isFinite(Number(logEntry.durationMs)) && logEntry.durationMs !== null
      ? Math.max(0, Math.min(1800000, Math.round(Number(logEntry.durationMs))))
      : null,
    optionIndex: Number.isInteger(logEntry.optionIndex) ? logEntry.optionIndex : null,
    sessionMode: ['lesson', 'review', 'standalone_remediation'].includes(logEntry.sessionMode) ? logEntry.sessionMode : 'lesson'
  };
}

function sanitizeState(state) {
  const s = state && typeof state === 'object' && !Array.isArray(state) ? state : {};
  const out = { ...createDefaultState(), ...s };
  if (Array.isArray(out.sessions)) out.sessions = out.sessions.slice(-MAX_SESSIONS);
  return out;
}

/** Perfil sin secretos, listo para enviar al cliente. */
export function publicUser(record) {
  if (!record) return null;
  const { tokenHash, ...rest } = record;
  return rest;
}

export function createUserService(store) {
  return {
    async register(payload = {}) {
      const name = String(payload.name || '').trim().slice(0, 60);
      if (!name) return { error: 'El nombre de usuario es obligatorio.', status: 400 };
      const id = isValidId(payload.id) ? payload.id : makeId('usr');
      if (await store.get('users', id)) {
        // Nunca se entrega un perfil existente a quien no tiene su token.
        return { error: 'Ese identificador ya existe en el servidor.', status: 409 };
      }
      const token = crypto.randomBytes(24).toString('base64url');
      const now = new Date().toISOString();
      const record = {
        id,
        name,
        avatar: String(payload.avatar || '🎸').slice(0, 8),
        levelLabel: String(payload.levelLabel || 'Principiante').slice(0, 40),
        createdAt: now,
        updatedAt: now,
        state: sanitizeState(payload.initialState),
        reviewedTheories: payload.reviewedTheories && typeof payload.reviewedTheories === 'object' ? payload.reviewedTheories : {},
        logs: Array.isArray(payload.logs) ? payload.logs.slice(-MAX_LOGS).map(normalizeLog) : [],
        tokenHash: sha256(token)
      };
      await store.put('users', id, record);
      return { user: publicUser(record), token, created: true };
    },

    /** Devuelve el registro solo si el token corresponde al perfil. */
    async authenticate(id, token) {
      if (!isValidId(id) || !token) return null;
      const record = await store.get('users', id);
      if (!record || !record.tokenHash) return null;
      return safeEqualHex(record.tokenHash, sha256(token)) ? record : null;
    },

    async updateState(record, statePatch = {}) {
      record.state = sanitizeState({ ...(record.state || {}), ...(statePatch || {}) });
      record.updatedAt = new Date().toISOString();
      await store.put('users', record.id, record);
      return { ok: true, user: publicUser(record) };
    },

    async appendLog(record, logEntry = {}) {
      const entry = normalizeLog(logEntry);
      record.logs = [...(Array.isArray(record.logs) ? record.logs : []), entry].slice(-MAX_LOGS);
      if (entry.outcome === 'acierto' && entry.phase === 'remediation') {
        record.reviewedTheories = record.reviewedTheories || {};
        const prev = record.reviewedTheories[entry.theoryId] || {};
        record.reviewedTheories[entry.theoryId] = { ...prev, masteredAt: entry.timestamp, reviewCount: prev.reviewCount || 1 };
      }
      record.updatedAt = new Date().toISOString();
      await store.put('users', record.id, record);
      return { ok: true, entry };
    },

    async recordRemediation(record, payload = {}) {
      const theoryId = String(payload.theoryId || '').trim().slice(0, 80);
      if (!theoryId) return { error: 'theoryId requerido.', status: 400 };
      const now = new Date().toISOString();
      record.reviewedTheories = record.reviewedTheories || {};
      const prev = record.reviewedTheories[theoryId] || { reviewCount: 0 };
      record.reviewedTheories[theoryId] = {
        ...prev,
        reviewedAt: now,
        masteredAt: payload.mastered ? now : prev.masteredAt,
        reviewCount: (prev.reviewCount || 0) + (payload.reviewed ? 1 : 0)
      };
      record.updatedAt = now;
      await store.put('users', record.id, record);
      return { ok: true, reviewedTheories: record.reviewedTheories };
    },

    async clearLogs(record) {
      record.logs = [];
      record.reviewedTheories = {};
      record.updatedAt = new Date().toISOString();
      await store.put('users', record.id, record);
      return { ok: true, user: publicUser(record) };
    },

    async remove(record) {
      await store.del('users', record.id);
      await store.del('compositions', record.id);
      return { ok: true, deletedId: record.id };
    },

    /** Solo bitácora y sesiones, sin nombres ni ids reales. */
    async allForAnalytics() {
      const users = await store.list('users');
      return users.map((u, i) => ({
        id: `anon_${i}`,
        logs: Array.isArray(u.logs) ? u.logs : [],
        state: { sessions: Array.isArray(u.state?.sessions) ? u.state.sessions : [] }
      }));
    }
  };
}

// ---------------------------------------------------------------------------
// COMPOSICIONES (un archivo por autor; solo el dueño lee y escribe)
// ---------------------------------------------------------------------------
function normalizeComposition(item, ownerId) {
  const now = new Date().toISOString();
  return {
    id: isValidId(item.id) ? item.id : makeId('cmp'),
    ownerId,
    title: String(item.title || 'Mi Composición sin Título').trim().slice(0, 120),
    author: String(item.author || 'Estudiante Principal').trim().slice(0, 80),
    key: String(item.key || 'C').trim().slice(0, 8),
    notation: String(item.notation || 'latin').trim().slice(0, 16),
    beatId: String(item.beatId || 'beat_pop_balada').trim().slice(0, 60),
    beatName: String(item.beatName || '').trim().slice(0, 80),
    bpm: Math.max(30, Math.min(260, Number(item.bpm) || 92)),
    meter: String(item.meter || '4/4').trim().slice(0, 8),
    declaredOriginal: item.declaredOriginal !== false,
    content: String(item.content || '').slice(0, MAX_COMPOSITION_CHARS),
    createdAt: String(item.createdAt || now).slice(0, 40),
    updatedAt: String(item.updatedAt || now).slice(0, 40)
  };
}

export function createCompositionService(store) {
  async function load(ownerId) {
    const rec = await store.get('compositions', ownerId);
    return rec && Array.isArray(rec.compositions) ? rec : { ownerId, compositions: [] };
  }
  return {
    async list(ownerId) {
      return { compositions: (await load(ownerId)).compositions, storage: store.mode };
    },
    async upsert(ownerId, item) {
      if (!item || typeof item !== 'object') return { error: 'Composición inválida.', status: 400 };
      const db = await load(ownerId);
      const record = normalizeComposition(item, ownerId);
      const idx = db.compositions.findIndex(c => c.id === record.id);
      const created = idx === -1;
      if (created && db.compositions.length >= MAX_COMPOSITIONS_PER_USER) {
        return { error: `Máximo ${MAX_COMPOSITIONS_PER_USER} composiciones por perfil.`, status: 413 };
      }
      if (created) db.compositions.unshift(record);
      else db.compositions[idx] = record;
      await store.put('compositions', ownerId, db);
      return { composition: record, created, storage: store.mode };
    },
    async remove(ownerId, id) {
      const db = await load(ownerId);
      const before = db.compositions.length;
      db.compositions = db.compositions.filter(c => c.id !== id);
      if (db.compositions.length === before) return { error: 'Composición no encontrada.', status: 404 };
      await store.put('compositions', ownerId, db);
      return { ok: true, deletedId: id, storage: store.mode };
    }
  };
}
