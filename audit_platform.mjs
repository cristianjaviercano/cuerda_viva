// ============================================================================
// audit_platform.mjs
// Suite de Verificación Exhaustiva para CuerdaViva!:
// 1. Integridad de Activos Estáticos e Imágenes Nano Banana
// 2. Coherencia del DOM en index.html y Selectores CSS
// 3. Método Numérico Keyner 10–60, Acordes DIS y Funciones Teóricas
// 4. Integridad Curricular (9 Unidades, 36 Lecciones, +150 Retos y Mapeo a THEORY_LIBRARY)
// 5. Canciones y Tablaturas Keyner, Folclor y Alabanzas
// 6. Base de Datos Atómica y Endpoints REST de server.js
// 7. Motor de Persistencia y Bitácora de UserStore (Aciertos / No Aciertos / Remediación)
// ============================================================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Importaciones de módulos del proyecto
import {
  toKeynerFretCode,
  parseKeynerFretCode,
  formatKeynerChordSymbol,
  formatChordLabel,
  NOTES_ES,
  NOTE_COLORS,
  getFretMidi
} from './js/music-theory.js';
import { CHORDS_DB, getChordData } from './js/chords-db.js';
import { TABS_DB } from './js/tabs-db.js';
import { MASTER_SONGS, isChristmasSong, isChristmasSeason } from './js/songs-db.js';
import { RHYTHM_PATTERNS } from './js/rhythm-trainer.js';
import {
  SKILL_UNITS,
  RETO_30_DIAS,
  THEORY_LIBRARY,
  UNIT_CAPSTONES
} from './js/curriculum-db.js';
import {
  GUITAR_PARTS_3D,
  KEYNER_HARMONIC_TABLE,
  NANO_BANANA_GALLERY
} from './js/guitar-3d.js';
import {
  UserStore,
  createDefaultUserState
} from './js/user-store.js';
import {
  createRequestHandler,
  CONTENT_SECURITY_POLICY
} from './server.js';
import {
  createRecordStore,
  createUserService,
  createCompositionService,
  sha256
} from './lib/data-services.js';
import {
  MAX_HEARTS,
  shuffledOrder,
  neutralFeedback,
  loseHeart,
  gainHearts,
  pickReviewTheory,
  chunkTheory,
  countWords,
  estimateLessonMinutes,
  modelStepSeconds,
  SELF_ASSESSMENT_RUBRIC,
  scoreSelfAssessment
} from './js/pedagogy.js';
import { GLOSSARY, annotateGlossary } from './js/glossary.js';
import {
  CIRCLE_MAJORS,
  majorScale,
  keySignature,
  relativeMinor,
  diatonicChords,
  neighbors as cofNeighbors,
  progressionChords,
  PROGRESSIONS,
  capoFret,
  bestCapoShape,
  triadMidis,
  makeCircleQuestion,
  keyFromSignature,
  signatureTrick,
  relativeMajor,
  scaleArc,
  tritoneKey,
  DRAW_STEPS
} from './js/circle-of-fifths.js';
import { CIRCLE_THEORY_CARDS, CIRCLE_SOURCE } from './js/circle-view.js';
import { BOOKS, CONTRIBUTIONS, COPYRIGHT, groupWorksByAuthor, normalizeAuthor, renderCreditsHTML } from './js/credits.js';
import {
  OnsetDetector,
  beatGrid,
  scoreTiming,
  describeTimingTendency,
  countChordChanges,
  ChordChangeCounter,
  makeEarRounds
} from './js/practice-metrics.js';
import {
  INTERVALS_DAYS,
  MASTERY_BOX,
  addDays,
  reviewCard,
  recordReview,
  dueTheoryIds,
  srsSummary,
  pickReviewItems
} from './js/spaced-repetition.js';
import {
  analyzeItems,
  buildItemBank,
  observedSecondsByType,
  itemsToCSV,
  pearson,
  median as medianOf
} from './js/item-analysis.js';
import {
  COMPOSER_BEATS,
  CIRCLE_OF_FIFTHS_DATA,
  SONGWRITING_THEORY,
  COMPOSER_TEMPLATES,
  formatChordForNotation,
  getHarmonicCircleForKey,
  getStyleProgressions,
  suggestNextChords,
  countSpanishSyllables,
  analyzeLyricsMeterAndRhyme
} from './js/composer-db.js';
import { buildSongPdfBytes } from './js/pdf-exporter.js';

let passedChecks = 0;
let totalChecks = 0;

function assert(condition, message) {
  totalChecks++;
  if (!condition) {
    console.error(`❌ FALLÓ [${totalChecks}]: ${message}`);
    throw new Error(message);
  } else {
    passedChecks++;
    console.log(`  ✓ [${passedChecks}]: ${message}`);
  }
}

async function runAudit() {
  console.log('='.repeat(72));
  console.log('🚀 INICIANDO AUDITORÍA INTEGRAL DE CUERDAVIVA!');
  console.log('='.repeat(72));

  // --------------------------------------------------------------------------
  // 1. VERIFICACIÓN DE ARCHIVOS ESTÁTICOS E ILUSTRACIONES
  // --------------------------------------------------------------------------
  console.log('\n[1/7] Verificando Archivos Estáticos e Ilustraciones Nano Banana...');
  const expectedImages = [
    'assets/img/guitar_parts_diagram.jpg',
    'assets/img/guitar_posture_styles.jpg',
    'assets/img/guitar_hands_numbering.jpg',
    'assets/img/keyner_numeric_fretboard.jpg'
  ];
  for (const relPath of expectedImages) {
    const full = path.join(__dirname, relPath);
    assert(fs.existsSync(full), `Existe archivo de imagen: ${relPath}`);
    const stat = fs.statSync(full);
    assert(stat.size > 100000, `Imagen tiene tamaño real válido (${Math.round(stat.size / 1024)} KB): ${relPath}`);
  }

  // --------------------------------------------------------------------------
  // 2. VERIFICACIÓN DE ESTRUCTURA DOM EN index.html Y ESTILOS CSS
  // --------------------------------------------------------------------------
  console.log('\n[2/7] Verificando Selectores y Marcado DOM en index.html y css/style.css...');
  const htmlContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const cssContent = fs.readFileSync(path.join(__dirname, 'css', 'style.css'), 'utf8');

  const requiredIds = [
    'main-nav',
    'btn-home-logo',
    'btn-open-user-modal',
    'nav-user-name',
    'nav-user-avatar',
    'nav-user-alerts',
    'btn-open-audio-modal',
    'view-learn',
    'view-tabs',
    'view-songs',
    'view-rhythms',
    'view-fretboard',
    'view-guitar3d',
    'view-challenge',
    'modal-audio-tuner',
    'modal-lesson',
    'modal-chord-detail',
    'modal-user-profile',
    'user-modal-body',
    'lesson-progress-fill',
    'lesson-phase-badge',
    'lesson-hearts-count',
    'lesson-step-body',
    'lesson-footer-bar',
    'btn-lesson-primary',
    'btn-quit-lesson'
  ];
  for (const id of requiredIds) {
    assert(htmlContent.includes(`id="${id}"`), `index.html contiene el elemento con id="${id}"`);
  }

  // Verificar navegación 3D en topbar
  assert(htmlContent.includes('data-nav="guitar3d"'), 'index.html incluye botón de navegación para "guitar3d"');

  // Verificar selectores CSS críticos
  const requiredCssSelectors = [
    '.user-profile-pill',
    '.pending-dot',
    '.sidebar-kpi-mini-row',
    '.weak-alert-banner',
    '.lesson-theory-img-box',
    '.remediation-theory-panel',
    '.remediation-alert-banner',
    '.g3d-studio-wrap',
    '.g3d-canvas-stage',
    '.keyner-readout-card',
    '.km-grid',
    '.g3d-full-poster-img',
    '.ht-chord-tile',
    '.modal-user-lg',
    '.user-switch-card',
    '.kpi-cards-grid',
    '.weak-theory-row',
    '.attempt-log-table',
    '.outcome-pill-ok',
    '.outcome-pill-miss'
  ];
  for (const sel of requiredCssSelectors) {
    assert(cssContent.includes(sel), `css/style.css define el selector: ${sel}`);
  }

  // --------------------------------------------------------------------------
  // 3. MÉTODO NUMÉRICO KEYNER 10–60 Y TEORÍA DE ACORDES
  // --------------------------------------------------------------------------
  console.log('\n[3/7] Verificando Método Numérico Keyner 10-60 y Utilidades Teóricas...');
  assert(toKeynerFretCode(4, 3) === '43', 'toKeynerFretCode(4, 3) genera "43"');
  assert(toKeynerFretCode(1, 0) === '10', 'toKeynerFretCode(1, 0) genera "10"');
  assert(toKeynerFretCode(1, 12) === '112', 'toKeynerFretCode(1, 12) genera "112"');

  const p1 = parseKeynerFretCode('43');
  assert(p1.s === 4 && p1.f === 3, 'parseKeynerFretCode("43") devuelve s: 4, f: 3');
  const p2 = parseKeynerFretCode('112');
  assert(p2.s === 1 && p2.f === 12, 'parseKeynerFretCode("112") devuelve s: 1, f: 12');

  assert(formatKeynerChordSymbol('C') === 'DO+', 'formatKeynerChordSymbol("C") genera "DO+"');
  assert(formatKeynerChordSymbol('Am') === 'LA-', 'formatKeynerChordSymbol("Am") genera "LA-"');
  assert(formatKeynerChordSymbol('G7') === '5ª DO', 'formatKeynerChordSymbol("G7") genera "5ª DO"');
  assert(formatKeynerChordSymbol('D#dim7').includes('DIS.'), 'formatKeynerChordSymbol("D#dim7") incluye etiqueta "DIS."');

  assert(formatChordLabel('Am', 'keyner') === 'LA-', 'formatChordLabel("Am", "keyner") genera "LA-"');

  // Verificar presencia de acordes disminuidos requeridos por el libro de Keyner (DIS.)
  const dimChords = ['D#dim7', 'Bdim7', 'F#dim7'];
  for (const dc of dimChords) {
    assert(CHORDS_DB[dc] !== undefined, `CHORDS_DB contiene el acorde disminuido ${dc}`);
    const data = getChordData(dc);
    assert(data.voicings && data.voicings.length > 0, `getChordData("${dc}") tiene posiciones disponibles`);
  }

  // --------------------------------------------------------------------------
  // 4. INTEGRIDAD CURRICULAR: 9 UNIDADES, 36 LECCIONES, +150 RETOS Y MAPPING TEÓRICO
  // --------------------------------------------------------------------------
  console.log('\n[4/7] Verificando Estructura Curricular Completa y Mapeo a THEORY_LIBRARY...');
  assert(SKILL_UNITS.length === 9, `Existen exactamente 9 Unidades en SKILL_UNITS (obtenidas: ${SKILL_UNITS.length})`);

  let totalLessonsCount = 0;
  let totalStepsCount = 0;
  let totalQuestionsCount = 0;
  const theoryUsage = new Set();

  SKILL_UNITS.forEach((unit, uIdx) => {
    assert(unit.lessons && unit.lessons.length === 4, `Unidad ${uIdx + 1} (${unit.title}) tiene exactamente 4 lecciones`);
    unit.lessons.forEach((lesson) => {
      totalLessonsCount++;
      assert(lesson.id && lesson.title && Array.isArray(lesson.steps), `Lección ${lesson.id} tiene ID, título y arreglo de pasos`);
      assert(lesson.steps.length >= 3, `Lección ${lesson.id} tiene contenido expandido (>= 3 pasos, tiene ${lesson.steps.length})`);

      lesson.steps.forEach((step, sIdx) => {
        totalStepsCount++;
        const stId = `${lesson.id}_s${sIdx}`;
        assert(step.type, `Paso ${stId} tiene propiedad "type"`);

        // Mapeo obligatorio a THEORY_LIBRARY
        if (step.theoryId) {
          theoryUsage.add(step.theoryId);
          assert(
            THEORY_LIBRARY[step.theoryId] !== undefined,
            `Paso ${stId} mapea a una teoría válida en THEORY_LIBRARY: "${step.theoryId}"`
          );
        }

        if (step.type === 'theory') {
          assert(step.body && step.title, `Paso teórico ${stId} tiene cuerpo y título`);
          if (step.actionTarget) {
            assert(
              ['tabs', 'songs', 'rhythms', 'fretboard', 'guitar3d'].includes(step.actionTarget.tab),
              `Paso ${stId} tiene actionTarget válido a pestaña: ${step.actionTarget.tab}`
            );
          }
        } else if (step.type === 'quiz') {
          totalQuestionsCount++;
          assert(Array.isArray(step.options) && step.options.length >= 2, `Quiz ${stId} tiene opciones válidas`);
          assert(
            typeof step.correctIndex === 'number' && step.correctIndex >= 0 && step.correctIndex < step.options.length,
            `Quiz ${stId} tiene correctIndex dentro del rango (índice: ${step.correctIndex}, opciones: ${step.options.length})`
          );
          assert(step.explanation, `Quiz ${stId} incluye explicación pedagógica`);
        } else if (step.type === 'fretboard_find') {
          totalQuestionsCount++;
          assert(
            step.targetString >= 1 && step.targetString <= 6,
            `Fretboard find ${stId} tiene targetString 1..6 (${step.targetString})`
          );
          assert(
            step.targetFret >= 0 && step.targetFret <= 15,
            `Fretboard find ${stId} tiene targetFret 0..15 (${step.targetFret})`
          );
          assert(step.hint, `Fretboard find ${stId} incluye pista de orientación`);
        } else if (step.type === 'play_guitar_chord') {
          totalQuestionsCount++;
          assert(step.chord, `Play chord ${stId} tiene propiedad chord`);
          const chordData = getChordData(step.chord);
          assert(chordData && chordData.voicings.length > 0, `Acorde de reto ${step.chord} existe en biblioteca de acordes`);
        } else if (step.type === 'play_guitar_note') {
          totalQuestionsCount++;
          assert(
            typeof step.targetMidi === 'number' && step.targetMidi >= 40 && step.targetMidi <= 88,
            `Play note ${stId} tiene targetMidi de guitarra válido (${step.targetMidi})`
          );
        }
      });
    });
  });

  assert(totalLessonsCount === 36, `Total de 36 Lecciones (9 unidades × 4 lecciones = ${totalLessonsCount})`);
  assert(totalQuestionsCount >= 100, `Total de preguntas y retos prácticos interactivos >= 100 (actual: ${totalQuestionsCount})`);
  assert(totalStepsCount >= 140, `Total de pasos didácticos >= 140 (actual: ${totalStepsCount})`);

  console.log(`  ℹ️ Curriculum expandido verificado: 9 unidades · 36 lecciones · ${totalStepsCount} pasos (${totalQuestionsCount} retos evaluables).`);
  console.log(`  ℹ️ Total de teorías activas cubiertas en THEORY_LIBRARY: ${theoryUsage.size} teorías.`);

  // Verificar Reto de 30 Días
  assert(RETO_30_DIAS.length === 30, `RETO_30_DIAS tiene exactamente 30 días definidos (tiene: ${RETO_30_DIAS.length})`);
  RETO_30_DIAS.forEach(day => {
    assert(day.day && day.title && day.focus && day.minutes, `Día ${day.day} del Reto tiene estructura completa`);
  });

  // --------------------------------------------------------------------------
  // 5. CANCIONES, TABLATURAS Y RITMOS (MÉTODO KEYNER + FOLCLOR + ALABANZA)
  // --------------------------------------------------------------------------
  console.log('\n[5/7] Verificando Base de Canciones, Tablaturas y Ritmos...');
  const keynerSongs = [
    'col_pueblito_viejo',
    'col_espumas',
    'col_oropel',
    'col_pescador_lucero',
    'col_al_sur',
    'col_el_ano_viejo'
  ];
  for (const sid of keynerSongs) {
    const s = MASTER_SONGS.find(item => item.id === sid);
    assert(s !== undefined, `MASTER_SONGS contiene la canción del libro Keyner: "${sid}"`);
    assert(s.sourceMethod === 'keyner', `Canción "${sid}" está etiquetada con sourceMethod: "keyner"`);
    assert(s.keynerIntro, `Canción "${sid}" incluye la introducción numérica de Keyner: ${s.keynerIntro}`);
  }

  const keynerTabs = [
    'tab_keyner_escala_do',
    'tab_keyner_pueblito_viejo',
    'tab_keyner_oropel',
    'tab_keyner_espumas',
    'tab_keyner_pescador_lucero',
    'tab_keyner_carmen_bolivar',
    'tab_keyner_el_ano_viejo'
  ];
  for (const tid of keynerTabs) {
    const t = TABS_DB.find(item => item.id === tid);
    assert(t !== undefined, `TABS_DB contiene la tablatura del método Keyner: "${tid}"`);
    assert(t.sourceMethod === 'keyner', `Tablatura "${tid}" está etiquetada con sourceMethod: "keyner"`);
    assert(t.steps && t.steps.length >= 8, `Tablatura "${tid}" tiene notas y pasos reales (total: ${t.steps.length})`);
  }

  // Verificar los 18 ritmos incluyendo folclor andino y vallenato
  const requiredRhythms = [
    'paseo_vallenato',
    'merengue_vallenato',
    'cumbia',
    'porro_colombiano',
    'pasillo_colombiano',
    'bambuco_colombiano',
    'guabina_andina',
    'bolero_clasico'
  ];
  for (const rid of requiredRhythms) {
    assert(RHYTHM_PATTERNS[rid] !== undefined, `RHYTHM_PATTERNS contiene el patrón rítmico: "${rid}"`);
    assert(RHYTHM_PATTERNS[rid].steps && RHYTHM_PATTERNS[rid].steps.length >= 4, `Patrón "${rid}" tiene pasos de rasgueo definidos`);
  }
  assert(Object.values(RHYTHM_PATTERNS).filter(p => p.category !== 'keyner').length === 18, `Existen exactamente 18 patrones de rasgueo y percusión generales`);
  assert(Object.values(RHYTHM_PATTERNS).filter(p => p.category === 'keyner').length === 18, `Existen los 18 ritmos del libro de Keyner ("De los Ritmos")`);

  // Verificar Guitarra 3D
  assert(GUITAR_PARTS_3D.length === 10, `GUITAR_PARTS_3D tiene 10 piezas anatómicas definidas`);
  assert(KEYNER_HARMONIC_TABLE.length === 9, `KEYNER_HARMONIC_TABLE tiene 9 tonalidades fundamentales del libro`);
  assert(NANO_BANANA_GALLERY.length === 4, `NANO_BANANA_GALLERY tiene 4 láminas didácticas`);

  // --------------------------------------------------------------------------
  // 6. PRUEBA DE BASE DE DATOS Y ENDPOINTS REST DE server.js
  // --------------------------------------------------------------------------
  console.log('\n[6/7] Verificando Base de Datos Atómica y Endpoints REST de server.js...');
  const tempDataDir = path.join('/tmp', `cuerdaviva_audit_store_${Date.now()}`);
  try {
    // 6.1 Servicios de datos (modo archivo local)
    const store = createRecordStore({ dir: tempDataDir, secret: 'audit-secret' });
    const usersSvc = createUserService(store);
    const reg = await usersSvc.register({ name: 'Simón Bolívar', avatar: '🪗', levelLabel: 'Intermedio', logs: [{ id: 'log_legado_1', outcome: 'no_acierto', theoryId: 'guitar_posture' }] });
    assert(reg.created && reg.token && reg.token.length >= 30, 'register crea el perfil y entrega un token secreto');
    assert(!('tokenHash' in reg.user), 'El perfil devuelto nunca incluye el hash del token');
    assert(reg.user.logs.length === 1, 'register migra la bitácora local existente');
    const stored = JSON.parse(fs.readFileSync(path.join(tempDataDir, 'users', fs.readdirSync(path.join(tempDataDir, 'users'))[0]), 'utf8'));
    assert(stored.tokenHash === sha256(reg.token) && !JSON.stringify(stored).includes(reg.token), 'En disco solo se guarda el hash SHA-256 del token');
    assert(!fs.readdirSync(path.join(tempDataDir, 'users'))[0].includes(reg.user.id), 'El nombre del archivo deriva de HMAC: no revela el id del perfil');
    assert(await usersSvc.authenticate(reg.user.id, reg.token), 'authenticate acepta el token correcto');
    assert(!(await usersSvc.authenticate(reg.user.id, 'x'.repeat(32))), 'authenticate rechaza un token incorrecto');
    const dup = await usersSvc.register({ id: reg.user.id, name: 'Impostor' });
    assert(dup.status === 409, 'No se puede registrar (ni secuestrar) un id existente');
    const rec = await usersSvc.authenticate(reg.user.id, reg.token);
    const stateRes = await usersSvc.updateState(rec, { xp: 120, streak: 3 });
    assert(stateRes.ok && stateRes.user.state.xp === 120, 'updateState persiste XP y racha');
    const logRes0 = await usersSvc.appendLog(rec, { lessonId: 'u1_l1', questionId: 'q1', theoryId: 'guitar_posture', outcome: 'acierto', phase: 'remediation' });
    assert(logRes0.ok && rec.reviewedTheories.guitar_posture?.masteredAt, 'appendLog registra el acierto en remediación como teoría consolidada');
    const clearRes = await usersSvc.clearLogs(rec);
    assert(clearRes.ok && clearRes.user.logs.length === 0, 'clearLogs vacía la bitácora del usuario');

    // 6.2 Modo nube con un Vercel Blob simulado: privado por defecto y respaldo a público
    const fakeBlobs = new Map();
    const makeFakeBlob = (supportsPrivate) => ({
      calls: [],
      async put(pathname, body, opts) {
        this.calls.push(opts.access);
        if (opts.access === 'private' && !supportsPrivate) throw new Error('Cannot use private access on a public store');
        fakeBlobs.set(pathname, { body, access: opts.access });
      },
      async get(pathname, opts) {
        const b = fakeBlobs.get(pathname);
        if (!b) return null;
        if (b.access !== opts.access) throw new Error(`access mismatch: blob is ${b.access}`);
        return { stream: new Blob([b.body]).stream() };
      },
      async del(pathname) { fakeBlobs.delete(pathname); },
      async list({ prefix }) { return { blobs: [...fakeBlobs.keys()].filter(k => k.startsWith(prefix)).map(pathname => ({ pathname })) }; }
    });
    const privBlob = makeFakeBlob(true);
    const cloudStore = createRecordStore({ blobApi: privBlob, secret: 'audit-secret' });
    const cloudUsers = createUserService(cloudStore);
    const cloudReg = await cloudUsers.register({ name: 'Ana Coro' });
    assert(cloudStore.mode === 'cloud' && privBlob.calls[0] === 'private' && cloudStore.accessMode === 'private', 'En la nube los perfiles se guardan como blobs PRIVADOS');
    assert([...fakeBlobs.keys()].every(k => /^cuerdaviva\/v2\/users\/[0-9a-f]{40}\.json$/.test(k)), 'Rutas de blob derivadas por HMAC (sin ids ni nombres)');
    assert(await cloudUsers.authenticate(cloudReg.user.id, cloudReg.token), 'El perfil en la nube se autentica con su token');
    fakeBlobs.clear();
    const pubBlob = makeFakeBlob(false);
    const pubStore = createRecordStore({ blobApi: pubBlob, secret: 'audit-secret' });
    const pubReg = await createUserService(pubStore).register({ name: 'Luis Coro' });
    assert(pubReg.created && pubStore.accessMode === 'public' && await createUserService(pubStore).authenticate(pubReg.user.id, pubReg.token),
      'Si el almacén no admite blobs privados, cae a público con rutas impredecibles y sigue funcionando');

    // 6.3 Composiciones aisladas por dueño
    const compSvc = createCompositionService(store);
    const reg2 = await usersSvc.register({ name: 'Otra Persona' });
    const saved = await compSvc.upsert(reg.user.id, { title: 'Mi Alabanza Propia', author: 'Cristian Cano', content: 'VERSO 1\n[SOL]Gracias Señor por tu [RE]luz' });
    assert(saved.created && saved.composition.ownerId === reg.user.id, 'La composición queda asociada a su dueño');
    assert((await compSvc.list(reg2.user.id)).compositions.length === 0, 'Otro perfil no ve las composiciones ajenas');
    assert((await compSvc.remove(reg2.user.id, saved.composition.id)).status === 404, 'Otro perfil no puede borrar composiciones ajenas');
    assert((await createCompositionService(createRecordStore({ dir: tempDataDir, secret: 'audit-secret' })).list(reg.user.id)).compositions[0]?.title === 'Mi Alabanza Propia',
      'La composición persiste tras recargar el almacén');
    const big = await compSvc.upsert(reg.user.id, { title: 'x'.repeat(500), content: 'y'.repeat(50000) });
    assert(big.composition.title.length === 120 && big.composition.content.length === 20000, 'Los campos de una composición se recortan a tamaños seguros');

    // 6.4 Endpoints HTTP con autenticación
    const handler = createRequestHandler({ rootDir: __dirname, dataDir: path.join(tempDataDir, 'http'), blobApi: null });

    const mockRequest = (method, url, body = null, headers = {}) => {
      return new Promise((resolve) => {
        let reqData = body ? JSON.stringify(body) : '';
        const req = {
          method,
          url,
          headers,
          on: (event, cb) => {
            if (event === 'data' && reqData) cb(Buffer.from(reqData));
            if (event === 'end') cb();
          },
          destroy: () => {}
        };
        let statusCode = 200;
        let resHeaders = {};
        let resBody = '';
        const res = {
          writeHead: (st, hd) => {
            statusCode = st;
            resHeaders = hd;
          },
          end: (data) => {
            resBody = data;
            resolve({
              status: statusCode,
              headers: resHeaders,
              json: () => JSON.parse(resBody || '{}'),
              text: () => String(resBody)
            });
          }
        };
        handler(req, res);
      });
    };
    const auth = (id, token) => ({ authorization: `Bearer ${token}`, 'x-cuerdaviva-user': id });

    const healthRes = await mockRequest('GET', '/api/health');
    assert(healthRes.status === 200 && healthRes.json().ok === true && healthRes.json().storage === 'local', 'GET /api/health responde 200 e informa el modo de almacenamiento');
    const usersRes = await mockRequest('GET', '/api/users');
    assert(usersRes.status === 200 && usersRes.json().users.length === 0, 'GET /api/users ya no expone un listado global de estudiantes');

    const regApiRes = await mockRequest('POST', '/api/users/register', { name: 'Mariana Pajón', avatar: '🏆' });
    const regBody = regApiRes.json();
    assert(regApiRes.status === 201 && regBody.created === true && regBody.token, 'POST /api/users/register responde 201 con el token del perfil');
    const uid = regBody.user.id;
    assert((await mockRequest('GET', `/api/users/${uid}`)).status === 401, 'GET de un perfil sin token responde 401');
    assert((await mockRequest('GET', `/api/users/${uid}`, null, auth(uid, 'z'.repeat(32)))).status === 401, 'GET de un perfil con token ajeno responde 401');
    assert((await mockRequest('PUT', `/api/users/${uid}/state`, { state: { xp: 9999 } })).status === 401, 'Nadie puede modificar el progreso de otro perfil sin su token');
    const getOwn = await mockRequest('GET', `/api/users/${uid}`, null, auth(uid, regBody.token));
    assert(getOwn.status === 200 && getOwn.json().user.name === 'Mariana Pajón' && !getOwn.text().includes('tokenHash'), 'El dueño lee su perfil (sin el hash del token)');

    const staticRes = await mockRequest('GET', '/index.html');
    assert(staticRes.status === 200 && staticRes.text().includes('CuerdaViva!'), 'Manejador sirve estáticos (index.html)');
    assert(staticRes.headers['Content-Security-Policy'] === CONTENT_SECURITY_POLICY && /script-src 'self'/.test(CONTENT_SECURITY_POLICY) && !/script-src[^;]*unsafe-inline/.test(CONTENT_SECURITY_POLICY),
      'Las páginas llevan CSP que prohíbe scripts en línea');
    assert(staticRes.headers['X-Content-Type-Options'] === 'nosniff' && healthRes.headers['Content-Security-Policy'], 'Cabeceras de seguridad también en las respuestas del API');
    assert((await mockRequest('GET', '/%E0%A4%A')).status === 400, 'Una URL mal codificada responde 400 sin tumbar el servidor');

    // Composiciones vía HTTP: 401 sin token; aislamiento entre perfiles
    assert((await mockRequest('GET', '/api/compositions')).status === 401, 'GET /api/compositions sin token responde 401');
    assert((await mockRequest('POST', '/api/compositions', { title: 'Spam' })).status === 401, 'POST /api/compositions sin token responde 401');
    const cmpRes = await mockRequest('POST', '/api/compositions', { id: 'cmp_audit_1', title: 'Luz <img src=x onerror=alert(1)>', content: '[C]hola' }, auth(uid, regBody.token));
    assert(cmpRes.status === 201, 'El dueño guarda su composición');
    const other = (await mockRequest('POST', '/api/users/register', { name: 'Intruso' })).json();
    assert((await mockRequest('GET', '/api/compositions', null, auth(other.user.id, other.token))).json().compositions.length === 0, 'Otro perfil no lista composiciones ajenas por HTTP');
    assert((await mockRequest('DELETE', '/api/compositions/cmp_audit_1', null, auth(other.user.id, other.token))).status === 404, 'Otro perfil no puede borrar composiciones ajenas por HTTP');
    assert((await mockRequest('GET', '/api/compositions', null, auth(uid, regBody.token))).json().compositions.length === 1, 'La composición del dueño sigue intacta');

    // Analítica: el servidor conserva tiempo y opción, y agrega sin exponer nombres
    const logRes = await mockRequest('POST', `/api/users/${uid}/log`, {
      lessonId: 'u1_l1', questionId: 'u1_l1_s2', questionType: 'quiz', outcome: 'acierto', phase: 'initial', durationMs: 12345.6, optionIndex: 1, sessionMode: 'lesson'
    }, auth(uid, regBody.token));
    const savedEntry = logRes.json().entry;
    assert(savedEntry.durationMs === 12346 && savedEntry.optionIndex === 1 && savedEntry.sessionMode === 'lesson',
      'POST /log conserva durationMs, optionIndex y sessionMode para la analítica');
    const anaRes = await mockRequest('GET', '/api/analytics/items');
    const anaBody = anaRes.json();
    const anaItem = (anaBody.items || []).find(i => i.questionId === 'u1_l1_s2');
    assert(anaRes.status === 200 && anaItem && anaItem.n === 1 && anaItem.medianSec > 12, 'GET /api/analytics/items agrega las respuestas por reto');
    assert(!anaRes.text().includes('Mariana') && !anaRes.text().includes(uid), 'La analítica del servidor no expone nombres ni ids de estudiantes');

    // XSS: Canciones escapa los datos de las composiciones
    const ssSrcXss = fs.readFileSync(path.join(__dirname, 'js', 'song-studio.js'), 'utf8');
    assert(/<strong>\$\{h\(s\.title\)\}<\/strong>/.test(ssSrcXss) && /song-main-title">\$\{h\(song\.title\)\}/.test(ssSrcXss) && /lyric-text-span">\$\{seg\.lyric \? h\(seg\.lyric\)/.test(ssSrcXss),
      'Canciones escapa título, autor, acordes y letra (XSS almacenado corregido)');
    assert(!/onclick=/.test(fs.readFileSync(path.join(__dirname, 'js', 'app.js'), 'utf8')) && !/onclick=/.test(fs.readFileSync(path.join(__dirname, 'js', 'pdf-exporter.js'), 'utf8')),
      'Sin manejadores onclick en línea (compatibles con la CSP)');
  } finally {
    fs.rmSync(tempDataDir, { recursive: true, force: true });
  }

  // --------------------------------------------------------------------------
  // 7. PRUEBA DEL CLIENTE UserStore (LOCALSTORAGE, CSV BOM, JSON Y KPI ACCURACY)
  // --------------------------------------------------------------------------
  console.log('\n[7/7] Verificando Motor de Persistencia y Métricas de UserStore...');
  const clientStore = new UserStore();
  const defState = createDefaultUserState();
  assert(defState.xp === 0 && defState.hearts === 5 && defState.streak === 1, 'createDefaultUserState inicializa valores sanos');

  // Simular registro en memoria de UserStore
  clientStore.registry = {
    activeUserId: 'test_u1',
    users: [
      {
        id: 'test_u1',
        name: 'Andrés Cepeda',
        avatar: '🎸',
        levelLabel: 'Avanzado',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        state: defState,
        reviewedTheories: {},
        logs: []
      }
    ]
  };

  // Grabar 3 intentos iniciales (2 aciertos, 1 no acierto)
  clientStore.recordAttempt({
    lessonId: 'u1_l1',
    questionId: 'q1',
    theoryId: 'guitar_anatomy',
    theoryTitle: 'Anatomía de la Guitarra',
    outcome: 'acierto',
    phase: 'initial'
  });
  clientStore.recordAttempt({
    lessonId: 'u1_l1',
    questionId: 'q2',
    theoryId: 'guitar_posture',
    theoryTitle: 'Postura Ergonómica',
    outcome: 'no_acierto',
    phase: 'initial'
  });
  clientStore.recordAttempt({
    lessonId: 'u1_l1',
    questionId: 'q3',
    theoryId: 'hands_nails',
    theoryTitle: 'Numeración de Manos',
    outcome: 'acierto',
    phase: 'initial'
  });

  let stats = clientStore.getStats();
  assert(stats.totalAttempts === 3, 'UserStore cuenta 3 intentos en total');
  assert(stats.hits === 2 && stats.misses === 1, 'UserStore desglosa 2 aciertos y 1 no acierto');
  assert(stats.accuracyPct === 67, `Precisión global calculada: ${stats.accuracyPct}% (esperado: 67%)`);

  let weak = clientStore.getWeakTheories();
  assert(weak.length === 1 && weak[0].theoryId === 'guitar_posture' && weak[0].needsReview === true, 'getWeakTheories detecta "guitar_posture" como pendiente de repaso');

  // Ahora el estudiante hace la remediación obligatoria y acierta
  clientStore.recordAttempt({
    lessonId: 'u1_l1',
    questionId: 'q2',
    theoryId: 'guitar_posture',
    theoryTitle: 'Postura Ergonómica',
    outcome: 'acierto',
    phase: 'remediation'
  });

  stats = clientStore.getStats();
  assert(stats.remediationWins === 1, 'remediationWins se incrementa a 1');
  assert(stats.hits === 3, 'Total aciertos sube a 3');

  weak = clientStore.getWeakTheories();
  assert(weak.length === 1 && weak[0].needsReview === false, 'Tras acierto en remediación, needsReview pasa a false (teoría consolidada)');

  // Exportar CSV y verificar BOM para Excel
  const csv = clientStore.exportLogsCSV();
  assert(csv.startsWith('\uFEFF'), 'exportLogsCSV incluye BOM UTF-8 (\\uFEFF) para visualización correcta en Excel');
  assert(csv.includes('Postura Ergonómica') && csv.includes('REPASO_OBLIGATORIO'), 'exportLogsCSV incluye datos de fases y teorías');

  // Exportar JSON
  const jsonStr = clientStore.exportLogsJSON();
  const jsonParsed = JSON.parse(jsonStr);
  assert(jsonParsed.user && jsonParsed.stats && Array.isArray(jsonParsed.logs), 'exportLogsJSON genera estructura válida con usuario, stats y logs');

  // ==================== 8. VALIDEZ DE LA EVALUACIÓN (PEDAGOGÍA) ====================
  console.log('\n🧪 8. Validez de la evaluación: barajado, distractores y vidas');

  const quizzes = [];
  for (const u of SKILL_UNITS) for (const l of u.lessons) l.steps.forEach((st, i) => {
    if (st.type === 'quiz') quizzes.push({ id: `${l.id}_s${i}`, st });
  });

  for (const { id, st } of quizzes) {
    const norm = st.options.map(o => String(o).toLowerCase().trim());
    assert(
      st.options.length >= 3 && st.correctIndex >= 0 && st.correctIndex < st.options.length && new Set(norm).size === norm.length,
      `Quiz ${id}: ≥3 opciones únicas y correctIndex válido`
    );
  }

  // Pista de longitud: la opción correcta no debe ser sistemáticamente la más larga.
  const longestCorrect = quizzes.filter(({ st }) => {
    const L = st.options.map(o => o.length);
    return L.every((v, i) => i === st.correctIndex || v < L[st.correctIndex]);
  }).length;
  const longestPct = longestCorrect / quizzes.length;
  assert(longestPct <= 0.35, `Sesgo de longitud: correcta = más larga en ${(longestPct * 100).toFixed(1)}% (≤ 35%)`);

  // Barajado Fisher–Yates: permutación válida y distribución uniforme (semilla fija).
  let seed = 12345;
  const rng = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const perm = shuffledOrder(4, rng);
  assert([...perm].sort().join(',') === '0,1,2,3', 'shuffledOrder devuelve una permutación válida');
  const slotCount = [0, 0, 0, 0];
  const RUNS = 20000;
  for (let r = 0; r < RUNS; r++) slotCount[shuffledOrder(4, rng).indexOf(1)]++;
  const maxDev = Math.max(...slotCount.map(c => Math.abs(c / RUNS - 0.25)));
  assert(maxDev < 0.02, `La respuesta correcta cae en cada posición ~25% (desviación máx. ${(maxDev * 100).toFixed(2)}%)`);

  const appSrc = fs.readFileSync(path.join(__dirname, 'js', 'app.js'), 'utf8');
  assert(appSrc.includes('shuffledOrder(step.options.length)'), 'El ejecutor de lecciones baraja las opciones del quiz');
  assert(!/Math\.max\(1,\s*this\.state\.hearts/.test(appSrc), 'Las vidas pueden llegar a 0 (sin piso artificial en 1)');
  assert(!/this\.state\.hearts\s*=\s*5;/.test(appSrc), 'No existe recarga gratuita de vidas en el cliente');

  // Retroalimentación neutra al fallar
  assert(neutralFeedback('¡Correcto! Los trastes son...') === 'Los trastes son...', 'neutralFeedback elimina "¡Correcto!" inicial');
  assert(neutralFeedback('Sin elogio.') === 'Sin elogio.', 'neutralFeedback no altera textos sin elogio');

  // Economía de vidas
  assert(loseHeart(1).hearts === 0 && loseHeart(1).depleted, 'Perder la última vida deja 0 y marca agotamiento');
  assert(loseHeart(0).hearts === 0, 'Las vidas nunca son negativas');
  assert(loseHeart(3, { isRemediation: true }).hearts === 3, 'Los errores en remediación no restan vidas');
  assert(gainHearts(4, 2) === MAX_HEARTS && gainHearts(0, 2) === 2, 'gainHearts respeta el máximo');

  // Selección de teoría para recuperar vidas
  assert(
    pickReviewTheory([{ theoryId: 'x', needsReview: false }, { theoryId: 'guitar_posture', needsReview: true }], SKILL_UNITS, []) === 'guitar_posture',
    'pickReviewTheory prioriza teorías pendientes de la bitácora'
  );
  const fallbackTheory = pickReviewTheory([], SKILL_UNITS, ['u1_l1'], () => 0);
  assert(Boolean(THEORY_LIBRARY[fallbackTheory]), 'pickReviewTheory usa lecciones completadas si no hay pendientes');
  assert(
    pickReviewTheory([{ theoryId: 'hands_nails', needsReview: false }], SKILL_UNITS, []) === 'hands_nails',
    'pickReviewTheory reutiliza teorías falladas y ya consolidadas (recuperación espaciada)'
  );
  assert(pickReviewTheory([], SKILL_UNITS, []) === null, 'pickReviewTheory devuelve null sin historial');
  assert(!/gainHearts\(this\.state\.hearts,\s*MAX_HEARTS\)/.test(appSrc), 'Sin historial no se regalan vidas');

  // ==================== 9. RETOS DE HABILIDAD MEDIBLES ====================
  console.log('\n🎯 9. Retos de habilidad: ataques, pulso, cambios de acorde y oído');

  // 9.1 Detector de ataques sobre una envolvente sintética (rasgueos con decaimiento, cuadros de 16 ms)
  const strumTimes = [1000, 1857, 2714, 3571];
  const det = new OnsetDetector({ minRms: 0.01 });
  const detected = [];
  for (let t = 0; t <= 4300; t += 16) {
    let env = 0.002;
    strumTimes.forEach(st => { if (t >= st) env += 0.2 * Math.exp(-(t - st) / 250); });
    if (det.push(env, t)) detected.push(t);
  }
  assert(detected.length === strumTimes.length, `OnsetDetector detecta ${strumTimes.length} rasgueos (detectó ${detected.length})`);
  assert(detected.every((t, i) => Math.abs(t - strumTimes[i]) <= 16), 'Cada ataque se detecta en ≤ 1 cuadro (16 ms) del rasgueo real');

  // 9.2 Precisión rítmica
  const grid = beatGrid(1000, 60, 4);
  assert(grid.join(',') === '1000,2000,3000,4000', 'beatGrid genera pulsos a 60 BPM cada 1000 ms');
  const perfect = scoreTiming(grid, grid, 90);
  assert(perfect.hitRate === 1 && perfect.meanAbsMs === 0, 'Ataques exactos → 100% de acierto y 0 ms de error');
  const late = scoreTiming(grid.map(b => b + 40), grid, 90);
  assert(late.hitRate === 1 && late.meanSignedMs === 40, 'Ataques +40 ms → dentro de tolerancia con sesgo +40 ms (tarde)');
  const sloppy = scoreTiming([1000, 2150, 3400], grid, 90);
  assert(sloppy.hits === 1 && sloppy.missed === 1, 'Ataques fuera de tolerancia o ausentes no cuentan como acierto');
  assert(scoreTiming([1000, 1500, 2000, 3000, 4000], grid, 90).extra === 1, 'Se reportan ataques extra fuera del pulso');
  assert(/tarde/.test(describeTimingTendency(60)) && /adelant/.test(describeTimingTendency(-60)) && /centrado/.test(describeTimingTendency(5)),
    'describeTimingTendency diagnostica tarde / adelantado / centrado');

  // 9.3 Cambios de acorde
  const frames = [];
  const seq = [['A', 0, 400], ['B', 400, 800], [null, 800, 900], ['A', 900, 1300], ['B', 1300, 1380], ['A', 1380, 1700]];
  seq.forEach(([label, a, b]) => { for (let t = a; t < b; t += 20) frames.push({ t, label }); });
  assert(countChordChanges(frames, { minHoldMs: 200 }) === 2, 'countChordChanges cuenta A→B→A = 2 e ignora destellos < 200 ms y silencios');
  const ccc = new ChordChangeCounter({ minHoldMs: 200 });
  frames.forEach(f => ccc.push(f.label, f.t));
  assert(ccc.changes === 2, 'ChordChangeCounter (tiempo real) coincide con countChordChanges');

  // 9.4 Oído
  const ear = makeEarRounds(400);
  assert(ear.every(r => getChordData(r.chord)), 'Todos los acordes del entrenamiento auditivo existen en CHORDS_DB');
  assert(ear.every(r => (r.quality === 'minor') === /m$/.test(r.chord)), 'La calidad Mayor/menor de cada ronda coincide con el acorde');
  const minorShare = ear.filter(r => r.quality === 'minor').length / ear.length;
  assert(minorShare > 0.4 && minorShare < 0.6, `Mayor y menor aparecen equilibrados (${Math.round(minorShare * 100)}% menor)`);

  // 9.5 Integridad curricular de los retos
  const drillSteps = [];
  for (const u of SKILL_UNITS) for (const l of u.lessons) l.steps.forEach((st, i) => {
    if (['chord_change', 'strum_timing', 'ear_quality'].includes(st.type)) drillSteps.push({ id: `${l.id}_s${i}`, st });
  });
  assert(drillSteps.length >= 10, `El currículo incluye ${drillSteps.length} retos de habilidad medibles (≥ 10)`);
  for (const { id, st } of drillSteps) {
    let ok = Boolean(THEORY_LIBRARY[st.theoryId]) && Boolean(st.title) && Boolean(st.instruction);
    if (st.type === 'chord_change') ok = ok && st.chords.length === 2 && st.chords.every(c => getChordData(c)) && st.targetChanges > 0 && st.durationSec >= 15;
    if (st.type === 'strum_timing') ok = ok && st.bpm >= 40 && st.bpm <= 160 && st.bars * st.beatsPerBar >= 6 && st.toleranceMs >= 50 && st.minHitRate > 0 && st.minHitRate <= 1 && (!st.chord || getChordData(st.chord));
    if (st.type === 'ear_quality') ok = ok && st.rounds >= 3 && st.minCorrect <= st.rounds;
    assert(ok, `Reto ${id} (${st.type}) con parámetros y teoría válidos`);
  }
  assert(/DRILL_TYPES\.includes\(step\.type\)/.test(appSrc), 'El ejecutor de lecciones despacha los retos de habilidad');

  // ==================== 10. SECUENCIA DIDÁCTICA (PARTE C) ====================
  console.log('\n🧭 10. Secuencia didáctica: prerrequisitos, práctica intercalada y compatibilidad');

  const orderedLessons = SKILL_UNITS.flatMap((u, ui) => u.lessons.map(l => ({ unit: ui + 1, lesson: l })));

  // 10.1 Compatibilidad del progreso guardado: los 36 IDs originales se conservan
  const expectedIds = [];
  for (let u = 1; u <= 9; u++) for (let l = 1; l <= 4; l++) expectedIds.push(`u${u}_l${l}`);
  const actualIds = orderedLessons.map(o => o.lesson.id);
  assert(expectedIds.every(id => actualIds.includes(id)) && new Set(actualIds).size === 36,
    'Se conservan los 36 IDs de lección (el progreso guardado sigue siendo válido)');

  // 10.2 Sin referencias adelantadas: cada reto evalúa una teoría ya presentada
  const introducedAt = {};
  const forwardRefs = [];
  orderedLessons.forEach(({ lesson }, idx) => {
    lesson.steps.forEach(st => {
      if (st.type === 'theory' && st.theoryId && !(st.theoryId in introducedAt)) introducedAt[st.theoryId] = idx;
    });
    lesson.steps.forEach((st, i) => {
      if (st.type !== 'theory' && st.theoryId && !(st.theoryId in introducedAt)) forwardRefs.push(`${lesson.id}_s${i}→${st.theoryId}`);
    });
  });
  assert(forwardRefs.length === 0, `Ningún reto evalúa una teoría aún no presentada${forwardRefs.length ? ': ' + forwardRefs.join(', ') : ''}`);

  // 10.3 Hitos de secuencia
  const unitOf = theoryId => orderedLessons[introducedAt[theoryId]]?.unit;
  const firstLesson = orderedLessons[0].lesson;
  assert(firstLesson.steps.some(st => st.type === 'play_guitar_chord'), 'La primera lección ya hace sonar un acorde (sonido en los primeros minutos)');
  assert(SKILL_UNITS[0].lessons.some(l => l.steps.some(st => st.type === 'strum_timing')), 'El pulso rítmico se entrena desde la Unidad 1');
  assert(SKILL_UNITS[0].lessons.some(l => l.steps.some(st => st.type === 'chord_change')), 'Los cambios de acorde se entrenan desde la Unidad 1');
  assert(unitOf('strumming_44_engine') <= 2, `El rasgueo 4/4 se presenta en la Unidad ${unitOf('strumming_44_engine')} (≤ 2)`);
  assert(unitOf('harmonic_circle_basic') >= 5, `Las funciones armónicas se presentan en la Unidad ${unitOf('harmonic_circle_basic')} (≥ 5)`);
  assert(introducedAt.keyner_numeric_grid < introducedAt.tab_reading_techniques, 'La matriz Keyner se presenta antes que la lectura TAB que la usa');
  assert(introducedAt.minor_open_chords < introducedAt.harmonic_circle_basic && introducedAt.major_open_chords < introducedAt.harmonic_circle_basic,
    'Los acordes mayores y menores se presentan antes que el círculo armónico');

  // 10.4 Los códigos numéricos Keyner no aparecen antes de presentarse el método
  const keynerIdx = introducedAt.keyner_numeric_grid;
  const codeLeaks = [];
  orderedLessons.slice(0, keynerIdx).forEach(({ lesson }) => {
    lesson.steps.forEach((st, i) => {
      const txt = [st.body, st.question, st.instruction, st.explanation, st.hint, st.highlightBox, ...(st.options || [])].filter(Boolean).join(' ');
      if (/cód\.\s*\d|código Keyner|`[1-6]\d`|"[1-6]\d"/.test(txt)) codeLeaks.push(`${lesson.id}_s${i}`);
    });
  });
  assert(codeLeaks.length === 0, `Sin códigos Keyner antes de la Unidad ${orderedLessons[keynerIdx].unit}${codeLeaks.length ? ': ' + codeLeaks.join(', ') : ''}`);

  // 10.5 Práctica intercalada
  const PRACTICE = ['play_guitar_chord', 'play_guitar_note', 'fretboard_find', 'chord_change', 'strum_timing', 'ear_quality'];
  const lessonsWithoutPractice = orderedLessons.filter(({ lesson }) => !lesson.steps.some(st => PRACTICE.includes(st.type))).map(o => o.lesson.id);
  assert(lessonsWithoutPractice.length === 0, 'Cada lección incluye al menos un reto práctico');
  const allEval = orderedLessons.flatMap(o => o.lesson.steps).filter(st => st.type !== 'theory');
  const practiceShare = allEval.filter(st => PRACTICE.includes(st.type)).length / allEval.length;
  assert(practiceShare >= 0.5, `Los retos prácticos son ≥ 50% de lo evaluado (${(practiceShare * 100).toFixed(1)}%)`);

  // ==================== 11. REPASO ESPACIADO (PARTE D) ====================
  console.log('\n📅 11. Repaso espaciado (Leitner) y sesiones de repaso');

  assert(addDays('2026-01-31', 1) === '2026-02-01' && addDays('2026-12-31', 1) === '2027-01-01', 'addDays cruza meses y años correctamente');

  const D0 = '2026-03-01';
  let card = reviewCard(null, true, D0);
  assert(card.box === 1 && card.due === addDays(D0, INTERVALS_DAYS[1]), 'Primer acierto → caja 1, repaso al día siguiente');
  const sameDay = reviewCard(card, true, D0);
  assert(sameDay.box === 1, 'Un segundo acierto el MISMO día no sube de caja (solo cuenta lo espaciado)');
  card = reviewCard(card, true, addDays(D0, 1));
  assert(card.box === 2 && card.due === addDays(D0, 1 + INTERVALS_DAYS[2]), 'Acierto al día siguiente → caja 2, intervalo de 3 días');
  card = reviewCard(card, true, addDays(D0, 4));
  assert(card.box === MASTERY_BOX, `Aciertos en 3 días distintos → caja ${MASTERY_BOX} (dominada)`);
  const lapsed = reviewCard(card, false, addDays(D0, 11));
  assert(lapsed.box === 0 && lapsed.lapses === 1 && lapsed.due === addDays(D0, 12), 'Un fallo devuelve la tarjeta a la caja 0 y la programa para mañana');
  let capped = null;
  for (let d = 0; d < 20; d++) capped = reviewCard(capped, true, addDays(D0, d * 40));
  assert(capped.box === INTERVALS_DAYS.length - 1, 'La caja nunca supera el máximo');

  let srs = {};
  srs = recordReview(srs, 'a', true, '2026-03-01');   // due 03-02
  srs = recordReview(srs, 'b', false, '2026-03-01');  // due 03-02, caja 0
  srs = recordReview(srs, 'c', true, '2026-03-05');   // due 03-06
  assert(dueTheoryIds(srs, '2026-03-02').join(',') === 'b,a', 'dueTheoryIds devuelve las pendientes, primero las de caja más baja');
  assert(dueTheoryIds(srs, '2026-03-01').length === 0, 'Nada pendiente el mismo día del primer estudio');
  const sum = srsSummary(srs, '2026-03-02');
  assert(sum.total === 3 && sum.due === 2 && sum.mastered === 0 && sum.nextDue === '2026-03-06', 'srsSummary resume pendientes, dominadas y próximo repaso');

  const allTheories = Object.keys(THEORY_LIBRARY);
  const reviewSet = pickReviewItems(allTheories, SKILL_UNITS, { max: 6 });
  assert(reviewSet.length === 6, 'pickReviewItems respeta el tamaño máximo de la sesión');
  assert(new Set(reviewSet.map(r => r.theoryId)).size === reviewSet.length, 'Una pregunta por teoría: la sesión intercala temas distintos');
  const allReview = pickReviewItems(allTheories, SKILL_UNITS, { max: 99 });
  assert(allReview.every(r => !['theory', 'play_guitar_chord', 'play_guitar_note'].includes(r.step.type)),
    'El repaso excluye pasos teóricos y retos validables sin tocar');
  assert(allReview.filter(r => ['chord_change', 'strum_timing'].includes(r.step.type)).length <= 1, 'Como máximo un reto largo (≥ 20 s) por sesión');
  const tId = 'minor_open_chords';
  const r0 = pickReviewItems([tId], SKILL_UNITS, { srs: { [tId]: { reps: 0 } } })[0];
  const r1 = pickReviewItems([tId], SKILL_UNITS, { srs: { [tId]: { reps: 1 } } })[0];
  assert(r0 && r1 && r0.questionId !== r1.questionId, 'El ítem rota entre repasos: no siempre la misma pregunta');
  const excl = pickReviewItems([tId], SKILL_UNITS, { excludeLessonId: r0.lessonId });
  assert(excl.every(r => r.lessonId !== r0.lessonId), 'El calentamiento excluye retos de la lección que se va a estudiar');

  assert(/recordReview\(this\.state\.srs/.test(appSrc) && /openDailyReview\(\)/.test(appSrc) && /_reviewQid/.test(appSrc),
    'La app registra el repaso espaciado, ofrece el Repaso del día y el calentamiento');
  assert(/protectedPhase = isRemediation \|\| !sess \|\| sess\.mode !== 'lesson'/.test(appSrc), 'Repasar nunca resta vidas');

  // ==================== 12. CANCIONES PARA TODOS ====================
  console.log('\n🎉 12. Canciones para todos (dominio público / tradicionales)');
  const popular = MASTER_SONGS.filter(sg => sg.category === 'popular');
  assert(popular.length >= 8, `Hay ${popular.length} canciones para todos (≥ 8)`);
  assert(popular.some(sg => /cumplea/i.test(sg.title)), 'Incluye "Cumpleaños Feliz"');
  for (const sg of popular) {
    const chords = [...sg.content.matchAll(/\[([^\]]+)\]/g)].map(m => m[1]);
    const ok = chords.length >= 3
      && chords.every(c => getChordData(c))
      && sg.progressionLoop.every(c => getChordData(c))
      && Boolean(RHYTHM_PATTERNS[sg.rhythmId])
      && Boolean(sg.occasion)
      && (!sg.linkedTabId || TABS_DB.some(t => t.id === sg.linkedTabId));
    assert(ok, `Canción "${sg.title}": acordes existentes, ritmo válido, ocasión y TAB vinculada coherentes`);
    if (!sg.excerptOnly) {
      assert(/Tradicional|tradicional|dominio público|\((1[0-8]\d\d|19[01]\d)|s\. XVIII/.test(sg.author),
        `Canción "${sg.title}" declara origen tradicional o de dominio público (${sg.author})`);
    }
  }
  const popTabs = TABS_DB.filter(t => t.category === 'popular');
  assert(popTabs.length >= 3, `Hay ${popTabs.length} tablaturas de melodías para todos (≥ 3)`);
  for (const t of popTabs) {
    const firstPos = t.steps.every(e => e.s >= 1 && e.s <= 6 && e.f >= 0 && e.f <= 4 && e.dur > 0);
    assert(firstPos, `TAB "${t.title}" está en primera posición (trastes 0–4)`);
  }
  const cumpleTab = TABS_DB.find(t => t.id === 'tab_cumpleanos_feliz');
  const cumpleMidis = cumpleTab.steps.map(e => getFretMidi(e.s, e.f)).join(',');
  assert(cumpleMidis === '50,50,52,50,55,54,50,50,52,50,57,55,50,50,62,59,55,54,52,60,60,59,55,57,55',
    'La melodía de "Cumpleaños Feliz" es correcta nota a nota (D D E D G F# · D D E D A G · D D D\' B G F# E · C C B G A G)');
  const pulses = cumpleTab.steps.reduce((a, e) => a + e.dur, 0);
  assert(pulses === 1 + 8 * 3, 'Cumpleaños Feliz: anacrusa de 1 pulso + 8 compases de 3/4');

  const practiceRefs = orderedLessons.flatMap(o => (o.lesson.practiceSongs || []).map(ps => ({ lesson: o.lesson.id, ...ps })));
  assert(practiceRefs.length >= 8, `Las lecciones recomiendan ${practiceRefs.length} canciones para aplicar lo aprendido`);
  for (const ps of practiceRefs) {
    const exists = ps.tab === 'songs' ? MASTER_SONGS.some(sg => sg.id === ps.itemId) : TABS_DB.some(t => t.id === ps.itemId);
    assert(exists, `Lección ${ps.lesson} enlaza "${ps.itemId}" existente`);
  }

  // ==================== 13. DISEÑO INSTRUCCIONAL (PARTE E) ====================
  console.log('\n🧩 13. Diseño instruccional: objetivos, una idea por pantalla, glosario y autoevaluación');

  // 13.1 Objetivos observables y duración
  const VAGUE_VERBS = /^(conocer|entender|saber|comprender|aprender|familiarizarse|apreciar|ver|estudiar)\b/i;
  for (const { lesson } of orderedLessons) {
    const objs = lesson.objectives || [];
    const okObjs = objs.length >= 1 && objs.length <= 3 && objs.every(o => o.length <= 110 && !VAGUE_VERBS.test(o) && /^[A-ZÁÉÍÓÚ]/.test(o));
    assert(okObjs, `Lección ${lesson.id}: 1–3 objetivos observables (sin "conocer/entender/saber…")`);
    const min = estimateLessonMinutes(lesson);
    assert(min >= 2 && min <= 12, `Lección ${lesson.id}: duración estimada ${min} min (2–12)`);
  }

  // 13.2 Una idea por pantalla: tarjetas ≤ 80 palabras sin perder contenido
  const words = t => String(t).replace(/[*`•]/g, ' ').split(/\s+/).filter(Boolean);
  let theoryCards = 0;
  const longCards = [];
  const lostContent = [];
  const checkChunks = (id, text) => {
    const chunks = chunkTheory(text);
    theoryCards += chunks.length;
    chunks.forEach((c, i) => { if (countWords(c) > 80) longCards.push(`${id}#${i}`); });
    if (words(chunks.join(' ')).join(' ') !== words(text).join(' ')) lostContent.push(id);
  };
  orderedLessons.forEach(({ lesson }) => lesson.steps.forEach((st, i) => { if (st.type === 'theory') checkChunks(`${lesson.id}_s${i}`, st.body); }));
  Object.values(THEORY_LIBRARY).forEach(t => checkChunks(`lib:${t.id}`, t.explanation));
  assert(longCards.length === 0, `Ninguna pantalla teórica supera 80 palabras (${theoryCards} tarjetas)${longCards.length ? ': ' + longCards.join(', ') : ''}`);
  assert(lostContent.length === 0, `La división en tarjetas conserva todo el texto original${lostContent.length ? ': ' + lostContent.join(', ') : ''}`);
  assert(/_pageTheoryChunks\(body, chunkTheory\(step\.body\)/.test(appSrc) && /_pageTheoryChunks\(body, chunkTheory\(theory\.explanation\)/.test(appSrc),
    'La teoría de la lección y la de remediación se muestran una idea por pantalla');

  // 13.3 Glosario emergente
  const stripTags = h => h.replace(/<[^>]+>/g, '');
  const sampleHtml = '<p>El <strong>dominante secundario</strong> lleva a la tónica; pisa el traste y otro traste.</p><code>traste</code><img alt="traste">';
  const annotated = annotateGlossary(sampleHtml);
  assert(stripTags(annotated) === stripTags(sampleHtml), 'annotateGlossary no altera el texto visible');
  assert((annotated.match(/class="gloss-term"/g) || []).length === 3, 'Marca solo la primera aparición de cada término (dominante secundario, tónica, traste)');
  assert(annotated.includes('<code>traste</code>') && annotated.includes('alt="traste"'), 'No marca dentro de <code> ni de atributos');
  assert(!/data-def="[^"]*<button/.test(annotated), 'Las definiciones insertadas no se vuelven a anotar');
  assert(GLOSSARY.every(([, def]) => countWords(def) <= 25), 'Cada definición del glosario tiene ≤ 25 palabras');
  const corpus = orderedLessons.flatMap(o => o.lesson.steps).map(st => [st.body, st.question].filter(Boolean).join(' ')).join(' ')
    + ' ' + Object.values(THEORY_LIBRARY).map(t => t.explanation).join(' ');
  const usedTerms = GLOSSARY.filter(([term]) => new RegExp(`(?<![\\p{L}])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'iu').test(corpus));
  assert(usedTerms.length / GLOSSARY.length >= 0.8, `El ${Math.round(usedTerms.length / GLOSSARY.length * 100)}% de los términos del glosario aparece en el curso (≥ 80%)`);

  // 13.4 Autoevaluación de cierre de unidad
  assert(SKILL_UNITS.every(u => UNIT_CAPSTONES[u.id]?.task), 'Cada unidad tiene una tarea de cierre para autoevaluarse');
  assert(Object.values(UNIT_CAPSTONES).every(c => !c.songId || MASTER_SONGS.some(sg => sg.id === c.songId)), 'Las canciones de las tareas de cierre existen');
  assert(SELF_ASSESSMENT_RUBRIC.length === 4 && SELF_ASSESSMENT_RUBRIC.every(c => c.levels.length === 3 && THEORY_LIBRARY[c.theoryId]),
    'La rúbrica tiene 4 criterios × 3 niveles vinculados a teorías existentes');
  const best = scoreSelfAssessment({ limpieza: 3, pulso: 3, transiciones: 3, postura: 3 });
  const weakSA = scoreSelfAssessment({ limpieza: 1, pulso: 2, transiciones: 1, postura: 3 });
  assert(best.total === 12 && best.level === 'Dominado' && best.reviewTheories.length === 0, 'Puntaje máximo → "Dominado" sin repasos');
  assert(weakSA.total === 7 && weakSA.level === 'Necesita práctica' && weakSA.reviewTheories.join(',') === 'minor_open_chords,major_open_chords',
    'Los criterios en nivel 1 programan el repaso de su teoría');
  assert(/openUnitSelfAssessment\(/.test(appSrc) && /recordReview\(this\.state\.srs, tid, false\)/.test(appSrc) && /no se sube a ningún servidor/.test(appSrc),
    'La app ofrece la autoevaluación, la conecta con el repaso espaciado y la grabación es solo local');

  // ==================== 14. ANÁLISIS DE ÍTEMS (PARTE F) ====================
  console.log('\n📊 14. Análisis de ítems con una población sintética de habilidad conocida');

  assert(pearson([0, 0, 1, 1], [0.1, 0.2, 0.8, 0.9]) > 0.9 && pearson([1, 1], [0.5, 0.5]) === null, 'pearson calcula la correlación y devuelve null sin varianza');
  assert(medianOf([3, 1, 2]) === 2 && medianOf([4, 1, 3, 2]) === 2.5 && medianOf([]) === null, 'median correcta (impar, par y vacía)');

  // Población: 40 estudiantes con habilidad θ ∈ [0,1]; generador determinista.
  let seedIA = 7;
  const rngIA = () => ((seedIA = (seedIA * 1103515245 + 12345) % 2147483648) / 2147483648);
  const bank = buildItemBank(SKILL_UNITS);
  const quizIds = Object.keys(bank).filter(id => bank[id].type === 'quiz');
  const QG = quizIds[0];   // ítem "bueno": acierta según θ
  const QE = quizIds[1];   // ítem "muy fácil": todos aciertan
  const QR = quizIds[2];   // ítem "invertido": aciertan los de θ bajo (clave errónea)
  const QH = quizIds[3];   // ítem "muy difícil": solo θ > 0,85
  const fillers = quizIds.slice(4, 14);
  const t0 = Date.parse('2026-05-01T10:00:00Z');
  const synthUsers = Array.from({ length: 40 }, (_, u) => {
    const theta = (u + 0.5) / 40;
    const logs = [];
    let k = 0;
    const add = (qid, correct, extra = {}) => logs.push({
      timestamp: new Date(t0 + (k++) * 60000).toISOString(), questionId: qid, questionType: 'quiz',
      phase: 'initial', outcome: correct ? 'acierto' : 'no_acierto', durationMs: 20000 + u * 100,
      optionIndex: correct ? bank[qid].correctIndex : (bank[qid].correctIndex === 0 ? 1 : 0), ...extra
    });
    fillers.forEach(q => add(q, rngIA() < theta));
    add(QG, rngIA() < theta);
    add(QE, true);
    add(QR, theta < 0.5);
    add(QH, theta > 0.85);
    // Un reintento posterior en remediación NO debe contar
    add(QG, true, { phase: 'remediation' });
    const sessions = [{ mode: 'lesson', lessonId: 'u1_l1', outcome: u < 12 ? 'abandono' : 'victoria', lastQuestionId: u < 12 ? QH : null }];
    return { id: `u${u}`, logs, state: { sessions } };
  });
  const ia = analyzeItems(synthUsers, bank);
  const it = id => ia.items.find(i => i.questionId === id);

  assert(ia.respondents === 40 && it(QG).n === 40, 'Usa una respuesta por estudiante e ignora la remediación');
  assert(it(QE).p === 1 && it(QE).flags.includes('muy_facil'), `Ítem trivial → p = 1 y alerta "muy fácil"`);
  assert(it(QH).p < 0.4 && it(QH).flags.includes('muy_dificil'), `Ítem difícil → p = ${it(QH).p.toFixed(2)} y alerta "muy difícil"`);
  assert(it(QG).rpb > 0.2 && it(QG).D > 0.2 && !it(QG).flags.some(f => /discriminacion/.test(f)),
    `Ítem que depende de la habilidad → rpb = ${it(QG).rpb.toFixed(2)}, D = ${it(QG).D.toFixed(2)}, sin alertas de discriminación`);
  assert(it(QR).rpb < 0 && it(QR).flags.includes('discriminacion_negativa'), `Ítem con clave invertida → rpb = ${it(QR).rpb.toFixed(2)} y alerta de discriminación negativa`);
  assert(it(QG).options.length === bank[QG].options.length && it(QG).flags.includes('distractor_no_funcional'),
    'Detecta distractores que nadie elige (los errores sintéticos usan una sola opción)');
  assert(it(QH).abandons === 12 && it(QH).flags.includes('abandono_alto'), 'Atribuye los abandonos al reto donde ocurren y alerta si superan el 20%');
  const lessonU11 = ia.lessons.find(l => l.lessonId === 'u1_l1');
  assert(lessonU11.started === 40 && lessonU11.completed === 28 && lessonU11.abandoned === 12, 'Tasa de finalización por lección (28/40)');
  assert(ia.items[0].flags.length >= ia.items[ia.items.length - 1].flags.length, 'Los retos con alertas se listan primero');

  // Pocos datos → sin alertas (evita conclusiones con muestras pequeñas)
  const small = analyzeItems(synthUsers.slice(0, 5), bank);
  assert(small.items.every(i => !i.flags.some(f => f !== 'abandono_alto')), 'Con < 10 respuestas no se emiten alertas de dificultad ni discriminación');

  // Calibración de tiempos
  const obs = observedSecondsByType(synthUsers);
  assert(obs.quiz >= 20 && obs.quiz <= 24, `Mediana real de las preguntas: ${obs.quiz} s`);
  const someLesson = orderedLessons[0].lesson;
  assert(estimateLessonMinutes(someLesson, { quiz: 120 }) > estimateLessonMinutes(someLesson),
    'La duración estimada de una lección se recalibra con los tiempos observados');
  assert(modelStepSeconds({ type: 'quiz' }) === 30, 'El modelo inicial de tiempos sigue disponible cuando no hay datos');

  // Exportación
  const iaCsv = itemsToCSV(ia);
  assert(iaCsv.startsWith('﻿') && iaCsv.split('\n').length === ia.items.length + 1 && iaCsv.includes('discriminacion_negativa'),
    'itemsToCSV exporta una fila por reto, con BOM para Excel y las alertas');

  // Instrumentación de la app
  assert(/durationMs,\s*\n\s*optionIndex,\s*\n\s*sessionMode/.test(appSrc) && /_recordSessionEnd\('abandono'\)/.test(appSrc) && /optionIndex: sess\.selectedOption/.test(appSrc),
    'La app registra tiempo de respuesta, opción elegida y sesiones abandonadas');
  assert(/estimateLessonMinutes\(lesson, this\._getObservedSeconds\(\)\)/.test(appSrc), 'La ruta muestra duraciones calibradas con datos reales');

  // ==================== 15. AGRADECIMIENTOS Y DERECHOS DE AUTOR ====================
  console.log('\n📚 15. Agradecimientos, libros y derechos de autor');
  const creditsHtml = renderCreditsHTML({ songs: MASTER_SONGS, tabs: TABS_DB });
  const creditAuthors = groupWorksByAuthor(MASTER_SONGS, TABS_DB);
  assert(['Keyner Ramírez Mojica', 'Carlos Mario Vásquez Rojas', 'Luis Medina y Juan Caliva', 'Iván Becerra'].every(a => BOOKS.some(b => b.author.includes(a))),
    'Se agradece a los autores de los cuatro métodos principales');
  assert(MASTER_SONGS.every(sg => creditAuthors.some(a => a.author === normalizeAuthor(sg.author) && a.works.includes(sg.title))),
    `Cada canción del cancionero aparece con su autor en los créditos (${creditAuthors.length} autores)`);
  assert(/©/.test(creditsHtml) && creditsHtml.includes(COPYRIGHT.holder) && /MIT/.test(creditsHtml) && /BY-NC-SA/.test(creditsHtml),
    'La vista de créditos declara el copyright y las licencias de código y contenido');
  assert(/sin ánimo de lucro/.test(creditsHtml) && /coros/.test(creditsHtml) && CONTRIBUTIONS.some(c => /no son contractuales/i.test(c)) && CONTRIBUTIONS.some(c => /donaciones/.test(c)),
    'Declara el propósito pedagógico sin ánimo de lucro y que las contribuciones son libres, no contractuales y donaciones');
  assert(/pertenecen a sus respectivos autores/.test(creditsHtml) && /issues/.test(creditsHtml), 'Reconoce los derechos de terceros y ofrece un canal para solicitudes de retiro');
  assert(!renderCreditsHTML({ songs: [{ title: '<img src=x onerror=alert(1)>', author: '<b>x</b>' }] }).includes('<img src=x'), 'La vista de créditos escapa el HTML de los datos');
  assert(fs.existsSync(path.join(__dirname, 'LICENSE')) && fs.existsSync(path.join(__dirname, 'CREDITOS.md')), 'El repositorio incluye LICENSE y CREDITOS.md');
  assert(/data-nav="credits"/.test(fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')) && /renderCreditsView\(\)/.test(appSrc), 'La pestaña 📚 Créditos está en la navegación');

  // ==================== 16. NAVIDAD: VILLANCICOS ====================
  console.log('\n🎄 16. Sección de Navidad (villancicos tradicionales y de dominio público)');
  const carols = MASTER_SONGS.filter(isChristmasSong);
  assert(carols.length >= 15, `Hay ${carols.length} villancicos (≥ 15)`);
  assert(['Tutaina', 'Vamos, Pastores, Vamos', 'Dulce Jesús Mío'].every(t => carols.some(c => c.title.startsWith(t))),
    'Incluye los villancicos de la Novena de Aguinaldos (Tutaina, Vamos Pastores, Gozos)');
  for (const c of carols) {
    const chords = [...c.content.matchAll(/\[([^\]]+)\]/g)].map(m => m[1]);
    assert(chords.every(ch => getChordData(ch)) && c.progressionLoop.every(ch => getChordData(ch)),
      `Villancico "${c.title}": todos sus acordes existen en la biblioteca`);
  }
  const PROTECTED = /burrito sabanero|tamborilero|ni[ñn]o del tambor|feliz navidad|blanca navidad|navidad sin ti|rodolfo el reno/i;
  const protectedSongs = MASTER_SONGS.filter(sg => PROTECTED.test(sg.title));
  assert(protectedSongs.length >= 4 && protectedSongs.every(sg => sg.excerptOnly && sg.rightsNote),
    `Los ${protectedSongs.length} villancicos con derechos vigentes se publican solo como acordes + fragmento, con nota de derechos`);
  const lyricLines = sg => sg.content.split('\n').map(l => l.replace(/\[[^\]]+\]/g, '').trim())
    .filter(l => /\p{L}{3,}/u.test(l) && !/^(FRAGMENTO|ACORDES|CORO|ESTROFA|ESTRIBILLO)/.test(l));
  assert(MASTER_SONGS.filter(sg => sg.excerptOnly).every(sg => lyricLines(sg).length <= 3),
    'Las obras protegidas muestran como máximo 3 líneas de letra (cita breve)');
  assert(MASTER_SONGS.filter(sg => sg.excerptOnly).every(sg => /\(\d{4}/.test(sg.author) && sg.youtubeQuery),
    'Cada obra protegida acredita autor y año, y remite a la versión oficial');
  assert(carols.filter(c => c.category === 'popular' && !c.excerptOnly).every(c => /tradicional|dominio público|\((1[0-8]\d\d|19[01]\d)|s\. XVIII/i.test(c.author)),
    'Los villancicos con letra completa son tradicionales o de dominio público');
  const cumple = MASTER_SONGS.find(sg => sg.id === 'pop_cumpleanos_feliz');
  assert(/Mildred J\. Hill y Patty S\. Hill/.test(cumple.author), 'Cumpleaños Feliz acredita a Mildred y Patty Hill (1893)');
  const jb = TABS_DB.find(t => t.id === 'tab_jingle_bells');
  const jbExpected = [52,52,52, 52,52,52, 52,55,48,50, 52, 53,53,53,53, 53,52,52,52,52, 52,50,50,52, 50,55,
    52,52,52, 52,52,52, 52,55,48,50, 52, 53,53,53,53, 53,52,52,52,52, 55,55,53,50, 48];
  assert(jb.steps.map(e => getFretMidi(e.s, e.f)).join(',') === jbExpected.join(',') && jb.steps.reduce((a, e) => a + e.dur, 0) === 64,
    'La melodía de Jingle Bells (1857) es correcta nota a nota: 16 compases de 4/4');
  assert(isChristmasSeason(new Date(2026, 10, 15)) && isChristmasSeason(new Date(2026, 11, 24)) && isChristmasSeason(new Date(2027, 0, 6)),
    'La temporada navideña va del 15 de noviembre al 6 de enero');
  assert(!isChristmasSeason(new Date(2026, 10, 14)) && !isChristmasSeason(new Date(2027, 0, 7)) && !isChristmasSeason(new Date(2026, 6, 1)),
    'Fuera de temporada no se muestra el aviso de Navidad');
  const nochePaz = TABS_DB.find(t => t.id === 'tab_noche_de_paz');
  const npMidis = nochePaz.steps.map(e => getFretMidi(e.s, e.f));
  // Noche de Paz (Gruber, 1818) en Do: G A G E · G A G E · D D B · C C G · A A C B A · G A G E · A A C B A · G A G E · D D F D B · C E · C G E · G F D · C
  const npExpected = [55,57,55,52, 55,57,55,52, 62,62,59, 60,60,55, 57,57,60,59,57, 55,57,55,52, 57,57,60,59,57, 55,57,55,52, 62,62,65,62,59, 60,64, 60,55,52, 55,53,50, 48];
  assert(npMidis.join(',') === npExpected.join(','), 'La melodía de "Noche de Paz" es correcta nota a nota');
  assert(nochePaz.steps.reduce((a, e) => a + e.dur, 0) === 23 * 3 && nochePaz.steps.every(e => e.f <= 4), 'Noche de Paz: 23 compases de 3/4 en primera posición');
  assert(MASTER_SONGS.find(sg => sg.id === 'pop_noche_de_paz').linkedTabId === 'tab_noche_de_paz', 'La canción Noche de Paz enlaza su tablatura');
  const ssSrc = fs.readFileSync(path.join(__dirname, 'js', 'song-studio.js'), 'utf8');
  const tpSrc = fs.readFileSync(path.join(__dirname, 'js', 'tab-player.js'), 'utf8');
  assert(/data-sgrp="navidad"/.test(ssSrc) && /data-cat="navidad"/.test(tpSrc) && /isChristmasSeason\(\)/.test(appSrc),
    'Filtros "🎄 Navidad" en Canciones y Tablaturas, y aviso de temporada en la Ruta');

  // =========================================================================
  // 15. ESTUDIO COMPOSITOR: BEATS, CÍRCULO ARMÓNICO, MÉTRICA/RIMAS Y PDF
  // =========================================================================
  console.log('\n✍️ 15. Verificando Estudio Compositor, Beats de Ritmos, Métrica y Exportador PDF...');
  assert(htmlContent.includes('id="view-composer"'), 'index.html incluye la sección #view-composer');
  assert(htmlContent.includes('data-nav="composer"'), 'index.html incluye el botón de navegación "Compositor"');
  assert(cssContent.includes('.composer-wrap') && cssContent.includes('.cmp-beat-chip') && cssContent.includes('.cmp-authorship-box'), 'css/style.css define los estilos del Estudio Compositor');

  const requiredBeats = ['beat_cumbia', 'beat_porro', 'beat_paseo_vallenato', 'beat_merengue_vallenato', 'beat_pop_moderno', 'beat_pop_balada'];
  for (const bId of requiredBeats) {
    assert(COMPOSER_BEATS[bId] && Array.isArray(COMPOSER_BEATS[bId].percussion), `Beat "${bId}" existe con pista de percusión multicapa`);
  }
  assert(Object.keys(COMPOSER_BEATS).length >= 10, `Existen al menos 10 beats de ritmos (${Object.keys(COMPOSER_BEATS).length})`);
  assert(SONGWRITING_THEORY.length === 5, 'SONGWRITING_THEORY contiene 5 capítulos completos de composición');
  assert(CIRCLE_OF_FIFTHS_DATA.length === 12, 'CIRCLE_OF_FIFTHS_DATA contiene las 12 tonalidades del círculo de quintas');
  assert(COMPOSER_TEMPLATES.length >= 5, 'COMPOSER_TEMPLATES incluye 5 plantillas de inicio rápido');

  assert(formatChordForNotation('C', 'latin') === 'DO', 'Notación Cancionero Católico formatea C como DO');
  assert(formatChordForNotation('Am', 'latin') === 'LAm', 'Notación Cancionero Católico formatea Am como LAm');
  assert(formatChordForNotation('G7', 'latin') === 'SOL7', 'Notación Cancionero Católico formatea G7 como SOL7');

  const circleC = getHarmonicCircleForKey('C', 'latin');
  assert(circleC.some(c => c.degree === 'I' && c.display === 'DO'), 'Círculo armónico de Do incluye I = DO');
  assert(circleC.some(c => c.degree === 'VIm' && c.display === 'LAm'), 'Círculo armónico de Do incluye VIm = LAm');
  assert(circleC.some(c => c.degree === 'V7' && c.display === 'SOL7'), 'Círculo armónico de Do incluye V7 = SOL7');

  const nextSugg = suggestNextChords('C', 'C', 'latin');
  assert(nextSugg.suggestions.length >= 3, 'suggestNextChords devuelve al menos 3 sugerencias armónicas coherentes');

  const progsVal = getStyleProgressions('C', 'vallenato', 'latin');
  assert(progsVal.length === 4 && progsVal[0].displayChords.length === 4, 'getStyleProgressions genera 4 progresiones vallenatas de 4 acordes');

  const sylCheck = countSpanishSyllables('[DO]Bajo la sombra de un palo de [FA]mango');
  assert(sylCheck.metric >= 10 && sylCheck.metric <= 13, `Contador de sílabas métricas calcula correctamente (${sylCheck.metric} síl.)`);

  const rhymeCheck = analyzeLyricsMeterAndRhyme(`VERSO 1\n[DO]Canta conmigo esta canción\n[SOL]desde el fondo del corazón`);
  const lyricMeta = rhymeCheck.lines.filter(l => l.type === 'lyric');
  assert(lyricMeta.length === 2 && lyricMeta[0].rhymeLetter === 'A' && lyricMeta[1].rhymeLetter === 'A' && lyricMeta[1].rhymeType === 'consonante', 'Detector de rimas identifica rima consonante A-A (canción/corazón)');

  const pdfBytes = buildSongPdfBytes({
    title: 'Brisa del Valle',
    author: 'Cristian Cano',
    key: 'C',
    bpm: 92,
    meter: '4/4',
    beatName: 'Beat de Paseo Vallenato',
    notation: 'latin',
    declaredOriginal: true,
    content: 'VERSO 1\n[DO]Canta conmigo esta [SOL7]canción\n[FA]desde el fondo del cora[DO]zón'
  });
  const pdfText = new TextDecoder('latin1').decode(pdfBytes);
  assert(pdfBytes instanceof Uint8Array && pdfBytes.length > 1000, `buildSongPdfBytes genera PDF binario válido (${pdfBytes.length} bytes)`);
  assert(pdfText.startsWith('%PDF-1.4') && pdfText.includes('%%EOF'), 'PDF generado cumple estructura %PDF-1.4 ... %%EOF');

  // ==================== 17. CÍRCULO DE QUINTAS ====================
  console.log('\n⭕ 17. Círculo de quintas');
  assert(CIRCLE_MAJORS.join(' ') === 'C G D A E B F# Db Ab Eb Bb F', 'Orden de las 12 tonalidades por quintas (sentido horario)');
  for (let i = 0; i < 12; i++) {
    const a = CIRCLE_MAJORS[i]; const b = CIRCLE_MAJORS[(i + 1) % 12];
    assert((majorScale(b).map(n => n)[0] && ((triadMidis(b)[0] - triadMidis(a)[0]) % 12 + 12) % 12 === 7),
      `${a} → ${b}: cada paso horario sube una quinta justa (7 semitonos)`);
  }
  const EXPECTED_SIG = { C: 'none0', G: 'sharps1', D: 'sharps2', A: 'sharps3', E: 'sharps4', B: 'sharps5', 'F#': 'sharps6', Db: 'flats5', Ab: 'flats4', Eb: 'flats3', Bb: 'flats2', F: 'flats1' };
  for (const k of CIRCLE_MAJORS) {
    const sig = keySignature(k);
    assert(`${sig.type}${sig.count}` === EXPECTED_SIG[k], `Armadura de ${k} Mayor: ${sig.count} ${sig.type}`);
  }
  assert(keySignature('A').accidentals.join(' ') === 'F# C# G#' && keySignature('Eb').accidentals.join(' ') === 'Bb Eb Ab',
    'Las alteraciones siguen el orden Fa-Do-Sol-Re-La-Mi-Si (sostenidos) y Si-Mi-La-Re-Sol-Do-Fa (bemoles)');
  assert(majorScale('F#').join(' ') === 'F# G# A# B C# D# E#' && majorScale('Db').join(' ') === 'Db Eb F Gb Ab Bb C' && majorScale('F').join(' ') === 'F G A Bb C D E',
    'Escalas con ortografía correcta (Fa# Mayor tiene Mi#, Reb Mayor tiene Solb)');
  const EXPECTED_REL = { C: 'Am', G: 'Em', D: 'Bm', A: 'F#m', E: 'C#m', B: 'G#m', 'F#': 'D#m', Db: 'Bbm', Ab: 'Fm', Eb: 'Cm', Bb: 'Gm', F: 'Dm' };
  assert(CIRCLE_MAJORS.every(k => relativeMinor(k) === EXPECTED_REL[k]), 'Las 12 relativas menores son correctas');
  assert(diatonicChords('G').map(d => d.chord).join(' ') === 'G Am Bm C D Em F#dim', 'Acordes diatónicos de Sol Mayor: G Am Bm C D Em F#°');
  const nbC = cofNeighbors('C');
  assert(nbC.IV === 'F' && nbC.V === 'G' && nbC.vi === 'Am' && nbC.ii === 'Dm' && nbC.iii === 'Em', 'La familia de vecinos de Do: F, G, Am, Dm, Em');
  assert(cofNeighbors('F#').V === 'C#' && cofNeighbors('Db').IV === 'Gb', 'Los vecinos se deletrean desde la tonalidad (dominante de Fa# = Do#)');
  assert(progressionChords('C', PROGRESSIONS.find(p => p.id === 'ii-V-I')).join(' ') === 'Dm G C' && progressionChords('G', PROGRESSIONS.find(p => p.id === 'I-vi-IV-V')).join(' ') === 'G Em C D',
    'Progresiones resueltas por grados (ii–V–I en Do; I–vi–IV–V en Sol)');
  assert(capoFret('Bb', 'A') === 1 && bestCapoShape('Bb').shape === 'A' && bestCapoShape('Eb').fret === 1 && bestCapoShape('G').fret === 0,
    'Capotraste: Sib = formas de La con capo 1; las tonalidades abiertas no necesitan capo');
  assert(triadMidis('Am').map(m => m % 12).join(',') === '9,0,4,9' && triadMidis('Bdim').map(m => m % 12).join(',') === '11,2,5,11', 'Tríadas para escuchar (menor y disminuida)');
  for (let i = 0; i < 60; i++) {
    const q = makeCircleQuestion();
    if (!(q.options.length === 4 && q.options.includes(q.answer) && new Set(q.options).size === 4)) {
      assert(false, `Pregunta del círculo mal formada: ${JSON.stringify(q)}`);
    }
  }
  assert(true, 'Las preguntas de práctica tienen 4 opciones únicas e incluyen la respuesta correcta (60 generadas)');
  assert(CIRCLE_THEORY_CARDS.length >= 15 && CIRCLE_THEORY_CARDS.every(c => countWords(c.body) <= 60), `Teoría del círculo: ${CIRCLE_THEORY_CARDS.length} tarjetas de una idea (≤ 60 palabras)`);
  assert(/data-nav="circle"/.test(fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')) && /CircleOfFifthsView/.test(appSrc), 'El círculo de quintas es una sección propia en la navegación');

  // 17.b Contenido basado en «El ciclo de quintas» (P. Fernández-Cid)
  const SIG15 = { sharps: ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'], flats: ['C', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'] };
  for (const type of ['sharps', 'flats']) {
    for (let n = 0; n <= 7; n++) {
      const r = keyFromSignature(type, n);
      if (r.major !== SIG15[type][n] || r.signature.count !== n) assert(false, `keyFromSignature(${type}, ${n}) incorrecto`);
    }
  }
  assert(true, 'Las 15 armaduras (0–7 sostenidos y 0–7 bemoles) dan su tonalidad mayor correcta, incluidas Do#, Solb y Dob');
  assert(keyFromSignature('flats', 3).minor === 'Cm' && keyFromSignature('sharps', 4).minor === 'C#m', 'Cada armadura indica también su relativa menor');
  assert(/Re Mayor/.test(signatureTrick('sharps', 2)) && /Mib Mayor/.test(signatureTrick('flats', 3)) && /Fa Mayor/.test(signatureTrick('flats', 1)),
    'Trucos: último sostenido + semitono; penúltimo bemol; un bemol = Fa Mayor');
  assert(relativeMajor('C#m') === 'E' && relativeMajor('Gm') === 'Bb' && relativeMajor('D#m') === 'F#', 'Armadura menor: relativa mayor a tres semitonos (Do#m → Mi)');
  assert(scaleArc('C').map(a => a.index).join(',') === '11,0,1,2,3,4,5' && scaleArc('C').map(a => a.degree).join(' ') === 'IV I V II VI III VII',
    'Los 7 grados de una tonalidad ocupan posiciones contiguas (IV I V II VI III VII)');
  assert(tritoneKey('C') === 'F#' && tritoneKey('G') === 'Db', 'La tonalidad opuesta del círculo está a un tritono');
  assert(progressionChords('C', PROGRESSIONS.find(p => p.id === 'ii-bII7-I')).join(' ') === 'Dm Db7 C' && progressionChords('C', PROGRESSIONS.find(p => p.id === 'iii-vi-ii-V-I')).join(' ') === 'Em Am Dm G C',
    'Progresiones nuevas: iii–vi–ii–V–I y sustituto tritonal ii–♭II7–I');
  assert(triadMidis('Db7').map(m => m % 12).join(',') === '1,5,8,11' && triadMidis('Cmaj7').map(m => m % 12).join(',') === '0,4,7,11', 'Acordes de séptima para escuchar (dominante y mayor 7)');
  assert(DRAW_STEPS.length === 4 && DRAW_STEPS[0].reveal.join(' ') === 'F C G D A E B' && DRAW_STEPS[3].minors, 'Método para dibujar el círculo en 4 pasos (Fa-Do-Sol-Re-La-Mi-Si → bemoles → enarmonías → menores)');
  assert(CIRCLE_SOURCE.author === 'Pablo Fernández-Cid' && BOOKS.some(b => /ciclo de quintas/i.test(b.title)), 'La fuente del círculo de quintas está acreditada en la sección y en Créditos');

  // ---- 18. Mástil: las 12 quintas (dominantes) del Método Keyner ----
  console.log('\n[18] Mástil: quintas Keyner y filtros del diccionario...');
  {
    const PCN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const OPEN_PC = [4, 9, 2, 7, 11, 4];
    for (const root of PCN) {
      const name = `${root}7`;
      const d = CHORDS_DB[name];
      assert(d && d.category === 'Dominante 7' && d.voicings.length >= 2, `CHORDS_DB tiene ${name} (5ª de ${PCN[(PCN.indexOf(root) + 5) % 12]}) con posición abierta/sin cejilla y alternativa`);
      const r = PCN.indexOf(root);
      const want = new Set([r, (r + 4) % 12, (r + 7) % 12, (r + 10) % 12]);
      const ok = (d?.voicings || []).every(v => {
        const pcs = v.frets.map((f, i) => (f < 0 ? null : (OPEN_PC[i] + f) % 12)).filter(x => x !== null);
        return pcs.every(pc => want.has(pc)) && [r, (r + 4) % 12, (r + 10) % 12].every(pc => pcs.includes(pc));
      });
      assert(ok, `Todas las digitaciones de ${name} suenan fundamental, 3ª y 7ª sin notas ajenas`);
    }
    const fbSrc = fs.readFileSync(path.join(__dirname, 'js/fretboard.js'), 'utf8');
    const groupsSrc = fbSrc.match(/const DICT_FILTER_GROUPS = \{([\s\S]*?)\};/)?.[1] || '';
    const covered = new Set([...groupsSrc.matchAll(/'([^']+)'/g)].map(m => m[1]));
    const cats = new Set(Object.values(CHORDS_DB).map(c => c.category));
    assert([...cats].every(c => covered.has(c)), `Cada categoría del diccionario (${[...cats].join(', ')}) aparece en algún filtro del Mástil`);
    assert((fbSrc.match(/\{ chord: '[A-G]#?7', of: '[^']+' \}/g) || []).length === 12 && /'quintas', '5️⃣ Quintas \(5ª DE\)'/.test(fbSrc),
      'El Mástil tiene el filtro "Quintas (5ª DE)" con las 12 quintas ordenadas por el círculo');
  }

  // ---- 19. Intro Keyner → notas (lectura en piano) ----
  {
    const { keynerIntroToNotes } = await import('./js/music-theory.js');
    assert(keynerIntroToNotes('10-23-32-41-52-60') === 'Mi4-Re4-La3-Re#3-Si2-Mi2', 'Intro Keyner a notas: cuerda+traste → nota con octava real (10 = Mi4, 60 = Mi2)');
    assert(keynerIntroToNotes('23 · 22-20 (BIS) (Cód. Keyner)') === 'Re4 · Do#4-Si3 (BIS) (Cód. Keyner)', 'Conserva separadores y textos (BIS) al convertir');
    assert(keynerIntroToNotes('17', { american: true }) === 'B4', 'Opción en cifrado americano (17 = B4)');
    const withIntro = MASTER_SONGS.filter(sg => sg.keynerIntro);
    assert(withIntro.length >= 9 && withIntro.every(sg => !/\b[1-6]\d{1,2}\b/.test(keynerIntroToNotes(sg.keynerIntro))),
      `Las ${withIntro.length} intros Keyner se convierten completas a notas (sin códigos sin traducir)`);
    const ssSrc = fs.readFileSync(path.join(__dirname, 'js/song-studio.js'), 'utf8');
    assert(/data-intro-toggle/.test(ssSrc) && /keyner-intro-notes/.test(ssSrc), 'La ficha de la canción tiene el botón para pasar de números a notas');
  }

  // ---- 20. Ritmos y tabla de acordes del libro de Keyner ----
  {
    const K = await import('./js/keyner-rhythms.js');
    const { STEP_META } = await import('./js/rhythm-trainer.js');
    const kp = Object.values(RHYTHM_PATTERNS).filter(p => p.category === 'keyner');
    assert(K.KEYNER_RHYTHMS.map(r => r.n).join(',') === Array.from({ length: 18 }, (_, i) => i + 1).join(','), 'Los 18 ritmos del libro están numerados 1–18 en su orden');
    assert(kp.every(p => p.steps.every(st => STEP_META[st])), 'Cada signo de Keyner se traduce a un golpe que el laboratorio sabe tocar');
    assert(kp.every(p => p.steps.length === p.counts.length && p.steps.length === p.syllables.length && p.steps.length === p.percussion.length && p.bookText), 'Cada ritmo Keyner trae conteo, sílabas, percusión y el texto del libro');
    const sig = id => RHYTHM_PATTERNS[id].steps.join(' ');
    assert(sig('keyner_vals') === 'B1 ima ima' && sig('keyner_pasillo') === 'B1 B2 ima' && sig('keyner_ranchera') === 'B1 D D',
      'Vals = bajo y dos acordes; Pasillo = dos bajos y un acorde; Ranchera = bajo y dos rasgueos');
    assert(sig('keyner_vallenato').startsWith('B1 ima X ima D ima X') && sig('keyner_balada_arpegiada') === 'B1 i m a m i',
      'Vallenato (bajo, acorde, apagado, acorde, rasgueado, acorde, apagado) y Balada arpegiada I.M.A.M.I.');
    const kSongs = MASTER_SONGS.filter(sg => sg.sourceMethod === 'keyner');
    assert(kSongs.length >= 10 && kSongs.every(sg => RHYTHM_PATTERNS[sg.keynerRhythmId]?.category === 'keyner'), `Las ${kSongs.length} canciones del libro están enlazadas a su ritmo de Keyner`);
    const table = K.KEYNER_CHORD_TABLE.flatMap(g => g.chords);
    assert(table.length === 25 && table.every(([ch]) => CHORDS_DB[ch]), 'La tabla de acordes del libro (pp. 20-21: Mayor, Menor y 5ª de cada tono) existe completa en el diccionario');
    assert(K.KEYNER_CHORD_TABLE.filter(g => g.chords.length === 3).every(g => /^5ª DE/.test(g.chords[2][1])), 'Cada tono de la tabla incluye su 5ª con el nombre del libro');
  }

  // ---- 21. El nombre del autor del libro solo aparece en citas de fuente ----
  {
    const citeOk = /^\s*(\/\/|\*|\/\*)|^\s*(author|artist|sourceBook):|K\. Ramírez Mojica|<strong>Keyner Ramírez Mojica<\/strong>/;
    const offenders = [];
    for (const f of fs.readdirSync(path.join(__dirname, 'js')).filter(n => n.endsWith('.js') && n !== 'credits.js').map(n => `js/${n}`).concat(['index.html'])) {
      fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').forEach((line, i) => {
        if (/(?<![A-Za-z_])Keyner(?![A-Za-z_])/.test(line) && !citeOk.test(line)) offenders.push(`${f}:${i + 1}`);
      });
    }
    assert(offenders.length === 0, `"Keyner" no se usa como etiqueta de la app, solo en citas de fuente${offenders.length ? ` (revisar: ${offenders.slice(0, 5).join(', ')})` : ''}`);
    assert(BOOKS.some(b => /Ramírez Mojica/.test(b.author || '')), 'La cita completa del libro (autor y título) sigue en Créditos');
  }

  // ---- 22. Intros de los villancicos del libro como tablatura ----
  {
    const codesOf = txt => (txt.replace(/\(Cód\. numérico\)|\(BIS\)|Entonación:/g, '').match(/\b[1-6]\d{1,2}\b/g) || []);
    const xmas = MASTER_SONGS.filter(sg => sg.occasion === 'Navidad' && sg.keynerIntro);
    assert(xmas.length >= 8, `Hay ${xmas.length} villancicos del libro con intro numérica`);
    for (const sg of xmas) {
      const t = TABS_DB.find(x => x.id === sg.linkedTabId);
      assert(t && t.sourceMethod === 'keyner' && t.occasion === 'Navidad' && t.linkedSongId === sg.id, `"${sg.title}" tiene su intro como TAB navideña vinculada`);
      if (!t) continue;
      const valid = t.steps.every(e => e.s >= 1 && e.s <= 6 && e.f >= 0 && e.f <= 12 && e.dur > 0 && e.lyric === `${e.s}${e.f}`);
      assert(valid, `TAB "${t.id}": cada nota coincide con su código numérico (cuerda + traste)`);
      const intro = codesOf(sg.keynerIntro);
      const tabCodes = t.steps.map(e => e.lyric);
      assert(intro.every((c, i) => tabCodes[i] === c), `TAB "${t.id}" reproduce la intro del libro en orden (${intro.length} notas)`);
    }
  }

  // ---- 23. App instalable (PWA): manifiesto, íconos y uso sin conexión ----
  {
    const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
    const manifest = JSON.parse(read('manifest.webmanifest'));
    assert(manifest.display === 'standalone' && manifest.start_url && manifest.scope === '/' && manifest.lang === 'es', 'Manifiesto: se abre como app (standalone) en español');
    const pngSize = f => { const b = fs.readFileSync(path.join(__dirname, f)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
    for (const ic of manifest.icons) {
      const f = ic.src.replace(/^\//, '');
      const ok = fs.existsSync(path.join(__dirname, f)) && pngSize(f).join('x') === ic.sizes;
      assert(ok, `Ícono ${ic.src} existe y mide ${ic.sizes}`);
    }
    assert(manifest.icons.some(i => i.purpose === 'maskable') && manifest.icons.some(i => i.sizes === '512x512'), 'Manifiesto con ícono 512 y versión "maskable" (Android)');
    const idx = read('index.html');
    assert(/rel="manifest" href="\/manifest\.webmanifest"/.test(idx) && /rel="apple-touch-icon"/.test(idx), 'index.html enlaza el manifiesto y el ícono para iPad/iPhone');
    assert(/id="btn-install-app"/.test(idx), 'Botón "Instalar" en la barra superior');
    const sw = read('sw.js');
    const shell = [...sw.matchAll(/'(\/[^']*)'/g)].map(m => m[1]);
    const jsFiles = fs.readdirSync(path.join(__dirname, 'js')).filter(n => n.endsWith('.js')).map(n => `/js/${n}`);
    const missing = jsFiles.filter(f => !shell.includes(f));
    assert(missing.length === 0, `El service worker guarda todos los módulos JS para usar la app sin conexión${missing.length ? ` (faltan: ${missing.join(', ')})` : ''}`);
    const brokenShell = shell.filter(p => p !== '/' && !fs.existsSync(path.join(__dirname, p)));
    assert(brokenShell.length === 0, `Todos los archivos precargados del service worker existen${brokenShell.length ? ` (rotos: ${brokenShell.join(', ')})` : ''}`);
    assert(/startsWith\('\/api\/'\)/.test(sw), 'El service worker nunca guarda en caché las rutas /api/ (datos de perfiles)');
    assert(/\{[^}]*sw\.js[^}]*manifest\.webmanifest/.test(read('vercel.json')), 'vercel.json incluye sw.js y el manifiesto en el despliegue');
  }

  // ---- 24. Los libros de referencia (PDF con derechos) no se publican ----
  {
    const { execSync } = await import('child_process');
    let tracked = [];
    try { tracked = execSync('git ls-files', { cwd: __dirname, encoding: 'utf8' }).split('\n'); } catch (_) { /* sin git: se omite */ }
    const pdfs = tracked.filter(f => /\.pdf$/i.test(f) || f.startsWith('Metodos/'));
    assert(pdfs.length === 0, `El repositorio no contiene PDF de libros de referencia${pdfs.length ? ` (${pdfs.slice(0, 3).join(', ')})` : ''}`);
    assert(!/Metodos|\.pdf/i.test(fs.readFileSync(path.join(__dirname, 'vercel.json'), 'utf8')), 'El despliegue (vercel.json) no incluye la carpeta Metodos ni PDF');
  }

  // ---- 25. Ruta del Mástil: ejercicios cuerda a cuerda con compás ----
  {
    const R = await import('./js/fretboard-route.js');
    const all = R.ROUTE_LEVELS.flatMap(l => l.exercises);
    assert(R.ROUTE_LEVELS.length >= 6 && all.length >= 30, `Ruta del Mástil: ${R.ROUTE_LEVELS.length} niveles y ${all.length} ejercicios`);
    assert(new Set(all.map(e => e.id)).size === all.length, 'Cada ejercicio de la ruta tiene un id único');
    const order = R.ROUTE_LEVELS.map(l => l.id).join('>');
    assert(order === 'aire>dedos>brincos>puntos>canciones>libro', `La ruta sube de dificultad: ${order}`);
    for (const ex of all) {
      let built = null;
      try { built = R.buildRouteNotes(ex); } catch (err) { built = null; }
      const notes = built?.notes || [];
      const okNotes = notes.length > 0 && notes.every(n => n.rest || (n.s >= 1 && n.s <= 6 && n.f >= 0 && n.f <= 15 && n.midi === getFretMidi(n.s, n.f) && n.beats > 0));
      let okBars = true;
      if (ex.bars) ex.bars.forEach((_, i) => { if (Math.abs(notes.filter(n => n.bar === i).reduce((a, n) => a + n.beats, 0) - ex.meter) > 1e-9) okBars = false; });
      assert(built && okNotes && okBars && [3, 4].includes(ex.meter) && ex.bpm >= 40 && ex.bpm <= 160,
        `Ejercicio "${ex.id}": notas válidas (cuerda 1-6, traste 0-15)${ex.bars ? ', cada compás suma ' + ex.meter + ' tiempos' : ', TAB ' + ex.tabId} y tempo 40-160`);
    }
    const firstLevel = R.ROUTE_LEVELS[0].exercises.flatMap(e => R.buildRouteNotes(e).notes);
    assert(firstLevel.every(n => n.rest || n.f === 0), 'Nivel 1: solo cuerdas al aire');
    const dedos = R.ROUTE_LEVELS[1].exercises.flatMap(e => R.buildRouteNotes(e).notes);
    assert(dedos.every(n => n.f <= 4) && dedos.every(n => R.suggestedFinger(n.f) === n.f), 'Nivel 2: primera posición, un dedo por traste (dedo = traste)');
    const puntos = R.ROUTE_LEVELS[3].exercises.flatMap(e => R.buildRouteNotes(e).notes);
    assert(puntos.some(n => n.f === 12) && [5, 7, 9].every(f => puntos.some(n => n.f === f)), 'Nivel 4 recorre los puntos del mástil (5, 7, 9 y 12)');
    const cumple = R.ROUTE_LEVELS[4].exercises[0];
    assert(cumple.tabId === 'tab_cumpleanos_feliz', 'Nivel 5 empieza con Cumpleaños Feliz');
    assert(R.ROUTE_LEVELS[5].exercises.every(e => TABS_DB.find(t => t.id === e.tabId)?.sourceMethod === 'keyner'), 'Nivel 6 usa solo melodías del libro (código numérico)');
    assert(R.isLevelUnlocked(0, {}) && !R.isLevelUnlocked(1, {}) && R.isLevelUnlocked(1, { aire_agudas: { stars: 1 }, aire_bajos: { stars: 1 } }), 'Los niveles se abren al completar la mitad del anterior');
    assert(R.starsForAccuracy(0.95, true) === 3 && R.starsForAccuracy(0.8, true) === 2 && R.starsForAccuracy(0.4, true) === 0 && R.starsForAccuracy(0, false) === 1, 'Estrellas: 3/2/1 según precisión con micrófono; 1 en modo guiado');
    assert(/data-fbmode="route"/.test(fs.readFileSync(path.join(__dirname, 'js/fretboard.js'), 'utf8')), 'El Mástil tiene el modo "Ruta del Mástil"');
  }

  console.log('\n' + '='.repeat(72));
  console.log(`🎉 AUDITORÍA CULMINADA CON ÉXITO: ${passedChecks}/${totalChecks} VERIFICACIONES PASADAS`);
  console.log('='.repeat(72));
}

runAudit().catch(err => {
  console.error('\n❌ ERROR FATAL DURANTE LA AUDITORÍA:', err);
  process.exit(1);
});
