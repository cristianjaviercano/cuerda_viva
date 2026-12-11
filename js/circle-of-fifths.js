// ============================================================================
// js/circle-of-fifths.js
// Teoría del círculo de quintas (funciones puras, sin DOM).
//  - 12 tonalidades mayores en orden de quintas y sus relativas menores.
//  - Armaduras (sostenidos / bemoles) con su orden y regla mnemotécnica.
//  - Escalas con ortografía correcta (F# mayor tiene E#, no F).
//  - Acordes diatónicos (I ii iii IV V vi vii°) y "familia" de vecinos.
//  - Generador de preguntas de práctica.
// ============================================================================

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const LETTER_ES = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
const MAJOR_STEPS = [2, 2, 1, 2, 2, 2, 1];

/** Orden en el círculo (sentido horario = una quinta justa arriba = +7 semitonos). */
export const CIRCLE_MAJORS = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'];
/** Enarmónicas que comparten posición (abajo del círculo). */
export const ENHARMONIC_MAJORS = { B: 'Cb', 'F#': 'Gb', Db: 'C#' };

export const SHARP_ORDER = ['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#'];
export const FLAT_ORDER = ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb'];
export const SHARP_MNEMONIC = 'Fa – Do – Sol – Re – La – Mi – Si';
export const FLAT_MNEMONIC = 'Si – Mi – La – Re – Sol – Do – Fa';

function parseNote(note) {
  const m = String(note).match(/^([A-G])(#{1,2}|b{1,2})?$/);
  if (!m) throw new Error(`Nota inválida: ${note}`);
  const acc = m[2] || '';
  const shift = acc.startsWith('#') ? acc.length : -acc.length;
  return { letter: m[1], acc, pc: (LETTER_PC[m[1]] + shift + 12) % 12 };
}

export function pitchClass(note) {
  return parseNote(note).pc;
}

/** Nombre en español: "F#" → "Fa#", "Bb" → "Sib", "Am" → "La m". */
export function noteEs(note) {
  const m = String(note).match(/^([A-G])(#{1,2}|b{1,2})?(.*)$/);
  if (!m) return String(note);
  return `${LETTER_ES[m[1]]}${m[2] || ''}${m[3] ? ` ${m[3]}` : ''}`;
}

/** Escala mayor con ortografía correcta (cada letra una sola vez). */
export function majorScale(tonic) {
  const { letter, pc } = parseNote(tonic);
  const start = LETTERS.indexOf(letter);
  const out = [];
  let target = pc;
  for (let i = 0; i < 7; i++) {
    const L = LETTERS[(start + i) % 7];
    let diff = ((target - LETTER_PC[L]) % 12 + 12) % 12;
    if (diff > 6) diff -= 12;
    out.push(L + (diff > 0 ? '#'.repeat(diff) : 'b'.repeat(-diff)));
    target = (target + MAJOR_STEPS[i]) % 12;
  }
  return out;
}

/** Armadura de una tonalidad mayor: { type: 'sharps'|'flats'|'none', count, accidentals }. */
export function keySignature(tonic) {
  const scale = majorScale(tonic);
  const sharps = scale.filter(n => n.includes('#'));
  const flats = scale.filter(n => n.includes('b'));
  if (sharps.length) return { type: 'sharps', count: sharps.length, accidentals: SHARP_ORDER.slice(0, sharps.length) };
  if (flats.length) return { type: 'flats', count: flats.length, accidentals: FLAT_ORDER.slice(0, flats.length) };
  return { type: 'none', count: 0, accidentals: [] };
}

/** Relativa menor: VI grado de la escala mayor (3 semitonos abajo). */
export function relativeMinor(tonic) {
  return `${majorScale(tonic)[5]}m`;
}

const DEGREES = [
  { roman: 'I', quality: '', fn: 'Tónica (reposo)' },
  { roman: 'ii', quality: 'm', fn: 'Subdominante menor (prepara)' },
  { roman: 'iii', quality: 'm', fn: 'Tónica débil (color)' },
  { roman: 'IV', quality: '', fn: 'Subdominante (se aleja)' },
  { roman: 'V', quality: '', fn: 'Dominante (tensión)' },
  { roman: 'vi', quality: 'm', fn: 'Relativo menor (tónica triste)' },
  { roman: 'vii°', quality: 'dim', fn: 'Sensible (tensión fuerte)' }
];

/** Acordes diatónicos de una tonalidad mayor. */
export function diatonicChords(tonic) {
  return majorScale(tonic).map((root, i) => ({
    degree: DEGREES[i].roman,
    chord: `${root}${DEGREES[i].quality}`,
    root,
    quality: DEGREES[i].quality || 'M',
    fn: DEGREES[i].fn
  }));
}

/** Posición en el círculo (0 = Do). */
export function circleIndex(tonic) {
  const pc = pitchClass(tonic);
  return CIRCLE_MAJORS.findIndex(k => pitchClass(k) === pc);
}

/**
 * Vecinos en el círculo: a la derecha la dominante (V), a la izquierda la
 * subdominante (IV), y en el anillo interior sus relativos menores (vi, iii, ii).
 * Juntos forman los 6 acordes principales de la tonalidad.
 */
export function neighbors(tonic) {
  // Se deletrean desde la escala de la tónica (en Fa# Mayor la dominante es Do#, no Reb).
  const scale = majorScale(tonic);
  const I = scale[0];
  const V = scale[4];
  const IV = scale[3];
  return {
    I, IV, V,
    vi: relativeMinor(I),
    iii: relativeMinor(V),
    ii: relativeMinor(IV)
  };
}

/** Distancia en el círculo (pasos de quinta, 0–6): cuanto menor, más notas en común. */
export function circleDistance(a, b) {
  const d = Math.abs(circleIndex(a) - circleIndex(b));
  return Math.min(d, 12 - d);
}

/** Notas comunes entre dos escalas mayores (7 − distancia, para distancias ≤ 6 … aproximado por pitch class). */
export function commonTones(a, b) {
  const pa = new Set(majorScale(a).map(pitchClass));
  return majorScale(b).map(pitchClass).filter(pc => pa.has(pc)).length;
}

/** Notas MIDI de una tríada (para escucharla aunque no esté en la biblioteca de diagramas). */
export function triadMidis(chord, octave = 3) {
  const m = String(chord).match(/^([A-G](?:#|b)?)(m|dim)?$/);
  if (!m) return [];
  const root = 12 * (octave + 1) + pitchClass(m[1]);
  const third = m[2] === 'm' || m[2] === 'dim' ? 3 : 4;
  const fifth = m[2] === 'dim' ? 6 : 7;
  return [root, root + third, root + fifth, root + 12];
}

/** Nombre equivalente con sostenidos (para buscar el diagrama en la biblioteca de acordes). */
export function sharpEquivalent(chord) {
  const map = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#', Cb: 'B', Fb: 'E' };
  const m = String(chord).match(/^([A-G](?:#|b)?)(.*)$/);
  if (!m) return chord;
  return `${map[m[1]] || m[1]}${m[2]}`;
}

/** Progresiones clásicas expresadas en grados, resueltas en una tonalidad. */
export const PROGRESSIONS = [
  { id: 'I-IV-V-I', name: 'I – IV – V – I', degrees: [0, 3, 4, 0], why: 'Los tres vecinos del círculo: reposo, alejamiento, tensión y regreso. Base de alabanzas, vallenatos y rancheras.' },
  { id: 'ii-V-I', name: 'ii – V – I', degrees: [1, 4, 0], why: 'Avanza en sentido antihorario: cada acorde está una quinta arriba del siguiente. Es la cadencia más fuerte.' },
  { id: 'I-vi-IV-V', name: 'I – vi – IV – V', degrees: [0, 5, 3, 4], why: 'El "círculo" de la balada y la canción popular: tónica, su relativo menor, subdominante y dominante.' },
  { id: 'vi-ii-V-I', name: 'vi – ii – V – I', degrees: [5, 1, 4, 0], why: 'Cadena de quintas descendentes (vuelta completa por el anillo interior hasta la tónica).' }
];

export function progressionChords(tonic, progression) {
  const chords = diatonicChords(tonic);
  return progression.degrees.map(d => chords[d].chord);
}

/** Tonalidades cómodas en guitarra con acordes abiertos (sin cejilla en I, IV y V). */
export const GUITAR_FRIENDLY = ['C', 'G', 'D', 'A', 'E'];

/**
 * Capotraste: para sonar en `target` usando las formas abiertas de `shape`,
 * se coloca en el traste (pc(target) − pc(shape)) mod 12.
 */
export function capoFret(target, shape) {
  return ((pitchClass(target) - pitchClass(shape)) % 12 + 12) % 12;
}

/** Sugiere la forma abierta con el capotraste más bajo (≤ 7) para una tonalidad. */
export function bestCapoShape(target) {
  return GUITAR_FRIENDLY
    .map(shape => ({ shape, fret: capoFret(target, shape) }))
    .filter(o => o.fret <= 7)
    .sort((a, b) => a.fret - b.fret)[0] || null;
}

/** Preguntas de práctica (opciones barajadas por quien las muestra). */
export function makeCircleQuestion(rng = Math.random) {
  const pick = arr => arr[Math.floor(rng() * arr.length)];
  const key = pick(CIRCLE_MAJORS);
  const sig = keySignature(key);
  const kinds = ['signature', 'relative', 'dominant', 'subdominant'];
  const kind = pick(kinds);
  const distract = (correct, pool) => {
    const opts = new Set([correct]);
    while (opts.size < 4) opts.add(pick(pool));
    return [...opts];
  };
  if (kind === 'signature') {
    const label = sig.count === 0 ? 'Ninguna alteración' : `${sig.count} ${sig.type === 'sharps' ? 'sostenido(s)' : 'bemol(es)'}`;
    const pool = ['Ninguna alteración', ...[1, 2, 3, 4, 5].flatMap(n => [`${n} sostenido(s)`, `${n} bemol(es)`])];
    return { kind, key, prompt: `¿Qué armadura tiene ${noteEs(key)} Mayor?`, answer: label, options: distract(label, pool) };
  }
  if (kind === 'relative') {
    const ans = relativeMinor(key);
    const pool = CIRCLE_MAJORS.map(k => relativeMinor(k));
    return { kind, key, prompt: `¿Cuál es la relativa menor de ${noteEs(key)} Mayor?`, answer: ans, options: distract(ans, pool) };
  }
  // En las preguntas se usan los nombres del círculo para no ofrecer dos enarmónicas como opciones distintas.
  const i = circleIndex(key);
  const ans = kind === 'dominant' ? CIRCLE_MAJORS[(i + 1) % 12] : CIRCLE_MAJORS[(i + 11) % 12];
  return {
    kind,
    key,
    prompt: kind === 'dominant'
      ? `¿Cuál es la dominante (V) de ${noteEs(key)} Mayor? (un paso en sentido horario)`
      : `¿Cuál es la subdominante (IV) de ${noteEs(key)} Mayor? (un paso en sentido antihorario)`,
    answer: ans,
    options: distract(ans, CIRCLE_MAJORS)
  };
}
