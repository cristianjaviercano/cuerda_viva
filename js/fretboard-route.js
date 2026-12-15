// ============================================================================
// js/fretboard-route.js
// Ruta del Mástil: ejercicios cuerda a cuerda con el método numérico y compás.
// Progresión: cuerdas al aire → un dedo por traste → brincos y arpegios →
// puntos del mástil → canciones fáciles → melodías del libro (cód. numérico).
//
// Código numérico: primer dígito = cuerda (1ª aguda … 6ª grave), resto = traste.
//   13 = 1ª cuerda, traste 3 (Sol)   ·   60 = 6ª al aire (Mi grave)   ·   112 = 1ª, traste 12
// En los compases escritos a mano cada nota dura lo mismo dentro del compás,
// salvo que se indique con ":tiempos" (p. ej. "13:2"); "-" es silencio.
// ============================================================================

import { TABS_DB } from './tabs-db.js';
import { getFretMidi, midiToNoteInfo } from './music-theory.js';

export const ROUTE_STORAGE_KEY = 'cv_fret_route_v1';

/** Niveles de la ruta. Cada ejercicio tiene `bars` (compases escritos) o `tabId` (TAB existente). */
export const ROUTE_LEVELS = [
  {
    id: 'aire',
    icon: '🌬️',
    title: 'Nivel 1 · Cuerdas al aire',
    goal: 'Ubica cada cuerda por su número sin mirar: 1ª es la más delgada (Mi agudo) y 6ª la más gruesa (Mi grave). Pulsa al ritmo del metrónomo.',
    exercises: [
      { id: 'aire_agudas', title: 'Las agudas: 1ª, 2ª y 3ª', meter: 4, bpm: 70,
        tip: 'Pulsa con índice (i) y medio (m) alternados. Una nota por tiempo.',
        bars: ['10 10 10 10', '20 20 20 20', '30 30 30 30', '20 20 10:2'] },
      { id: 'aire_bajos', title: 'Los bajos: 6ª, 5ª y 4ª', meter: 4, bpm: 70,
        tip: 'Los bajos se tocan con el pulgar (p), como el bajo del vals y del pasillo.',
        bars: ['60 60 60 60', '50 50 50 50', '40 40 40 40', '50 50 60:2'] },
      { id: 'aire_escalera', title: 'Escalera 6 → 1 y de regreso', meter: 4, bpm: 72,
        tip: 'Recorre las 6 cuerdas sin perder el pulso: tu mano aprende la distancia entre cuerdas.',
        bars: ['60 50 40 30', '20 10:3', '10 20 30 40', '50 60:3'] },
      { id: 'aire_brinco', title: 'Brinco de cuerda (saltar una)', meter: 4, bpm: 66,
        tip: 'Salta una cuerda en cada paso: 6ª→4ª, 5ª→3ª… Es el movimiento de los arpegios.',
        bars: ['60 40 50 30', '40 20 30 10', '10 30 20 40', '30 50 40 60'] }
    ]
  },
  {
    id: 'dedos',
    icon: '🖐️',
    title: 'Nivel 2 · Cuerda a cuerda: un dedo por traste',
    goal: 'En primera posición cada dedo cuida su traste: dedo 1 → traste 1, dedo 2 → traste 2, dedo 3 → traste 3, dedo 4 → traste 4. El código te dice el dedo: 13 = dedo 3.',
    exercises: [
      { id: 'dedos_1a', title: '1ª cuerda: Mi · Fa · Sol (10-11-13)', meter: 4, bpm: 70,
        tip: 'Deja el dedo 1 apoyado en el traste 1 mientras pisas el 3: ahorras movimiento.',
        bars: ['10 11 13:2', '13 11 10:2', '10 11 13 11', '10:4'] },
      { id: 'dedos_2a', title: '2ª cuerda: Si · Do · Re (20-21-23)', meter: 4, bpm: 70,
        tip: 'Do (21) es la nota de casa de la escala de Do: memorízala con el dedo 1.',
        bars: ['20 21 23:2', '23 21 20:2', '20 21 23 21', '20:4'] },
      { id: 'dedos_3a', title: '3ª cuerda: Sol · La (30-32)', meter: 4, bpm: 72,
        tip: 'Solo dos notas: al aire y dedo 2. Mantén el pulgar detrás del mástil.',
        bars: ['30 32 30:2', '32 30 32:2', '30 32 30 32', '30:4'] },
      { id: 'dedos_bajos', title: 'Bajos: 6ª Mi-Fa-Sol · 5ª La-Si-Do · 4ª Re-Mi-Fa', meter: 4, bpm: 66,
        tip: 'Son los bajos de los acordes: 63 = Sol (bajo de G), 53 = Do (bajo de C), 40 = Re (bajo de D).',
        bars: ['60 61 63:2', '50 52 53:2', '40 42 43:2', '43 42 40:2'] },
      { id: 'dedos_arana', title: 'La araña 1-2-3-4 (calentamiento)', meter: 4, bpm: 60,
        tip: 'Dedos 1-2-3-4 en cada cuerda, de la 6ª a la 1ª y de regreso. Despacio y parejo: la velocidad llega sola.',
        bars: ['61 62 63 64', '51 52 53 54', '41 42 43 44', '31 32 33 34', '21 22 23 24', '11 12 13 14',
          '14 13 12 11', '24 23 22 21', '34 33 32 31', '44 43 42 41', '54 53 52 51', '64 63 62 61'] }
    ]
  },
  {
    id: 'brincos',
    icon: '🦘',
    title: 'Nivel 3 · Brincos entre cuerdas: escala y arpegios',
    goal: 'Ahora los dedos brincan de cuerda en cuerda. La escala de Do une las notas naturales; los arpegios son los acordes tocados nota por nota.',
    exercises: [
      { id: 'brinco_escala_do', title: 'Escala de Do Mayor (subir y bajar)', meter: 4, bpm: 66,
        tip: 'Do (53) · Re (40) · Mi (42) · Fa (43) · Sol (30) · La (32) · Si (20) · Do (21). ¡Dí el nombre mientras tocas!',
        bars: ['53 40 42 43', '30 32 20 21', '21 20 32 30', '43 42 40 53', '53:4'] },
      { id: 'brinco_arp_c', title: 'Arpegio de Do (C)', meter: 4, bpm: 72,
        tip: 'Pisa el acorde de Do completo y toca cuerda por cuerda desde el bajo 53.',
        bars: ['53 42 30 21', '10 21 30 42', '53 42 30 21', '10:4'] },
      { id: 'brinco_arp_am', title: 'Arpegio de La menor (Am)', meter: 4, bpm: 72,
        tip: 'Bajo en la 5ª al aire (50). Mismo dibujo de mano que Do, una cuerda más abajo.',
        bars: ['50 42 32 21', '10 21 32 42', '50 42 32 21', '10:4'] },
      { id: 'brinco_arp_g', title: 'Arpegio de Sol (G)', meter: 4, bpm: 70,
        tip: 'El bajo 63 (Sol) es el dedo 3 en la 6ª cuerda. Termina en 13 (Sol agudo): dos octavas.',
        bars: ['63 52 40 30', '23 13 23 30', '40 52 63 52', '63:4'] },
      { id: 'brinco_c_g7', title: 'Do y su 5ª (C → G7 → C)', meter: 4, bpm: 70,
        tip: 'G7 es la "5ª de Do" del libro: 63 · 52 · 40 · 31. Escucha cómo pide volver a Do.',
        bars: ['53 42 30 21', '63 52 40 31', '53 42 30 21', '53:4'] }
    ]
  },
  {
    id: 'puntos',
    icon: '⚪',
    title: 'Nivel 4 · Los puntos del mástil (trastes 3, 5, 7, 9 y 12)',
    goal: 'Los puntos de nácar son tu mapa: con ellos sales de la primera posición. En el traste 12 (doble punto) la cuerda repite su nota una octava arriba.',
    exercises: [
      { id: 'puntos_1a', title: 'Los puntos en la 1ª cuerda', meter: 4, bpm: 63,
        tip: 'Mi (10) · Sol (13) · La (15) · Si (17) · Do# (19) · Mi (112). Desliza la mano mirando los puntos.',
        bars: ['10 13 15 17', '19 112:3', '112 19 17 15', '13 10:3'] },
      { id: 'puntos_6a', title: 'Los puntos en la 6ª cuerda', meter: 4, bpm: 63,
        tip: 'Mismas notas que la 1ª cuerda, dos octavas más graves: las dos cuerdas Mi se leen igual.',
        bars: ['60 63 65 67', '69 612:3', '612 69 67 65', '63 60:3'] },
      { id: 'puntos_octavas', title: 'El 12 es la octava de la cuerda al aire', meter: 4, bpm: 66,
        tip: 'Toca la cuerda al aire y luego el traste 12 de la misma cuerda: misma nota, más aguda.',
        bars: ['60 612 50 512', '40 412 30 312', '20 212 10 112', '10:4'] },
      { id: 'puntos_unisono', title: 'La misma nota en dos lugares (traste 5 = cuerda siguiente)', meter: 4, bpm: 60,
        tip: 'Traste 5 de una cuerda = cuerda siguiente al aire (65 = 50). Excepción: de 3ª a 2ª es el traste 4 (34 = 20). Así se afina la guitarra de oído.',
        bars: ['65 50 55 40', '45 30 34 20', '25 10:3'] },
      { id: 'puntos_sol', title: 'Sol en todo el mástil', meter: 4, bpm: 60,
        tip: 'Sol vive en 63, 510, 45, 30, 28 y 13. Encontrar una nota en varios lugares es dominar el mástil.',
        bars: ['63 510:3', '45 30:3', '28 13:3', '13:4'] }
    ]
  },
  {
    id: 'canciones',
    icon: '🎂',
    title: 'Nivel 5 · Canciones fáciles para puntear',
    goal: 'Melodías que todos conocen, en primera posición. Primero escúchala, luego tócala con el metrónomo y por último cántala mientras tocas.',
    exercises: [
      { id: 'cancion_cumple', title: 'Cumpleaños Feliz', tabId: 'tab_cumpleanos_feliz', meter: 3, pickup: 1, bpm: 90 },
      { id: 'cancion_estrellita', title: 'Estrellita, ¿dónde estás?', tabId: 'tab_estrellita', meter: 4, bpm: 84 },
      { id: 'cancion_himno', title: 'Himno a la Alegría', tabId: 'tab_himno_alegria', meter: 4, bpm: 84 },
      { id: 'cancion_jingle', title: 'Navidad, Navidad (Jingle Bells)', tabId: 'tab_jingle_bells', meter: 4, bpm: 96 },
      { id: 'cancion_noche_paz', title: 'Noche de Paz', tabId: 'tab_noche_de_paz', meter: 3, bpm: 72 }
    ]
  },
  {
    id: 'libro',
    icon: '📕',
    title: 'Nivel 6 · Melodías del libro con el método numérico',
    goal: 'Las introducciones del libro «Haga Música con la Guitarra», tal como vienen escritas en código numérico. De menor a mayor dificultad.',
    exercises: [
      { id: 'libro_ano_viejo', title: 'El Año Viejo (intro)', tabId: 'tab_keyner_el_ano_viejo', meter: 4, bpm: 96 },
      { id: 'libro_campanas', title: 'Campanas de Navidad (intro en los bajos)', tabId: 'tab_keyner_campanas_navidad', meter: 4, bpm: 100 },
      { id: 'libro_escala_do', title: 'Escala de Do en 2 octavas', tabId: 'tab_keyner_escala_do', meter: 4, bpm: 76 },
      { id: 'libro_pueblito', title: 'Pueblito Viejo (intro)', tabId: 'tab_keyner_pueblito_viejo', meter: 3, bpm: 96 },
      { id: 'libro_nanita', title: 'A la Nanita Nana (intro)', tabId: 'tab_keyner_nanita_nana', meter: 3, bpm: 84 },
      { id: 'libro_oropel', title: 'Oropel (intro)', tabId: 'tab_keyner_oropel', meter: 3, bpm: 96 },
      { id: 'libro_espumas', title: 'Espumas (intro)', tabId: 'tab_keyner_espumas', meter: 3, bpm: 100 },
      { id: 'libro_pescador', title: 'Pescador, Lucero y Río (intro)', tabId: 'tab_keyner_pescador_lucero', meter: 3, bpm: 100 },
      { id: 'libro_carmen', title: 'Carmen de Bolívar (intro)', tabId: 'tab_keyner_carmen_bolivar', meter: 4, bpm: 100 },
      { id: 'libro_gozos', title: 'Gozos: Ven a Nuestras Almas', tabId: 'tab_keyner_gozos', meter: 4, bpm: 76 },
      { id: 'libro_cantad', title: 'Cantad, Cantad, Cantad (intro)', tabId: 'tab_keyner_cantad_cantad', meter: 4, bpm: 96 },
      { id: 'libro_anton', title: 'Antón Tiruliruliru (intro)', tabId: 'tab_keyner_anton_tiruliruliru', meter: 3, bpm: 100 },
      { id: 'libro_pastorcitos', title: 'Vamos, Vamos Pastorcitos (intro)', tabId: 'tab_keyner_vamos_pastorcitos', meter: 3, bpm: 104 },
      { id: 'libro_zagales', title: 'Los Zagales (intro, sube al traste 10)', tabId: 'tab_keyner_los_zagales', meter: 4, bpm: 80 },
      { id: 'libro_zagalillo', title: 'Zagalillo (intro, 7ª posición)', tabId: 'tab_keyner_zagalillo', meter: 3, bpm: 80 }
    ]
  }
];

/** "13" → { s: 1, f: 3 }  ·  "612" → { s: 6, f: 12 } */
export function parseRouteCode(code) {
  const m = /^([1-6])(\d{1,2})$/.exec(code);
  return m ? { s: Number(m[1]), f: Number(m[2]) } : null;
}

/** Dedo sugerido: primera posición (traste = dedo) o posición de la mano para trastes altos. */
export function suggestedFinger(f) {
  if (f === 0) return 0;
  if (f <= 4) return f;
  if (f <= 6) return f - 4;
  return Math.min(4, Math.max(1, f - 6));
}

/**
 * Convierte un ejercicio en notas con tiempo: [{ code, s, f, midi, beat, beats, bar, lyric, rest }]
 * y su total de tiempos. Lanza error si un compás escrito no suma el compás.
 */
export function buildRouteNotes(ex) {
  const notes = [];
  if (ex.bars) {
    let beat = 0;
    ex.bars.forEach((bar, barIdx) => {
      const tokens = bar.trim().split(/\s+/);
      const explicit = tokens.map(t => (t.includes(':') ? Number(t.split(':')[1]) : null));
      const fixed = explicit.reduce((a, b) => a + (b || 0), 0);
      const free = explicit.filter(b => b === null).length;
      const each = free ? (ex.meter - fixed) / free : 0;
      tokens.forEach((tok, i) => {
        const beats = explicit[i] ?? each;
        const code = tok.split(':')[0];
        if (code === '-') {
          notes.push({ rest: true, code: '-', beat, beats, bar: barIdx });
        } else {
          const pos = parseRouteCode(code);
          if (!pos) throw new Error(`Código inválido "${tok}" en ${ex.id}`);
          notes.push({ code, ...pos, midi: getFretMidi(pos.s, pos.f), beat, beats, bar: barIdx });
        }
        beat += beats;
      });
    });
    return { notes, totalBeats: beat };
  }

  const tab = TABS_DB.find(t => t.id === ex.tabId);
  if (!tab) throw new Error(`TAB no encontrada: ${ex.tabId}`);
  const pickup = ex.pickup || 0;
  let beat = 0;
  for (const st of tab.steps) {
    const bar = beat < pickup ? 0 : Math.floor((beat - pickup) / ex.meter) + (pickup ? 1 : 0);
    notes.push({
      code: `${st.s}${st.f}`, s: st.s, f: st.f, midi: getFretMidi(st.s, st.f),
      beat, beats: st.dur, bar, lyric: /^\d+$/.test(st.lyric || '') ? '' : (st.lyric || ''), chord: st.chord || ''
    });
    beat += st.dur;
  }
  return { notes, totalBeats: beat };
}

export function routeExerciseById(id) {
  for (const lvl of ROUTE_LEVELS) {
    const ex = lvl.exercises.find(e => e.id === id);
    if (ex) return { level: lvl, ex };
  }
  return null;
}

// ==================== PROGRESO (estrellas por ejercicio) ====================
export function loadRouteProgress() {
  try { return JSON.parse(localStorage.getItem(ROUTE_STORAGE_KEY) || '{}') || {}; } catch (_) { return {}; }
}

export function saveRouteResult(exId, stars, accuracy) {
  const prog = loadRouteProgress();
  const prev = prog[exId] || { stars: 0, best: 0, plays: 0 };
  prog[exId] = {
    stars: Math.max(prev.stars, stars),
    best: Math.max(prev.best, accuracy ?? 0),
    plays: prev.plays + 1
  };
  try { localStorage.setItem(ROUTE_STORAGE_KEY, JSON.stringify(prog)); } catch (_) { /* sin almacenamiento */ }
  return prog;
}

/** Un nivel se abre cuando se completó al menos la mitad de los ejercicios del anterior. */
export function isLevelUnlocked(levelIdx, progress) {
  if (levelIdx === 0) return true;
  const prev = ROUTE_LEVELS[levelIdx - 1];
  const done = prev.exercises.filter(e => (progress[e.id]?.stars || 0) > 0).length;
  return done >= Math.ceil(prev.exercises.length / 2);
}

/** Estrellas: sin micrófono, 1 por completar en modo guiado; con micrófono, según la precisión. */
export function starsForAccuracy(accuracy, withMic) {
  if (!withMic) return 1;
  if (accuracy >= 0.9) return 3;
  if (accuracy >= 0.75) return 2;
  if (accuracy >= 0.5) return 1;
  return 0;
}

/** Nombre de la nota de un código, p. ej. "13" → "G" (para mostrar con la notación elegida). */
export function routeNoteName(code) {
  const pos = parseRouteCode(code);
  return pos ? midiToNoteInfo(getFretMidi(pos.s, pos.f)).note : '';
}
