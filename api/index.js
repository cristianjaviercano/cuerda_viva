import path from 'path';
import { fileURLToPath } from 'url';
import { createRequestHandler } from '../server.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// La persistencia (Vercel Blob o archivos locales) la decide server.js.
const handler = createRequestHandler({ rootDir: path.resolve(__dirname, '..') });

export default async function vercelHandler(req, res) {
  return handler(req, res);
}
