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
  const m = String(chord).match(/^([A-G](?:#|b)?)(maj7|m7|m|dim|7)?$/);
  if (!m) return [];
  const root = 12 * (octave + 1) + pitchClass(m[1]);
  const q = m[2] || '';
  const third = q === 'm' || q === 'm7' || q === 'dim' ? 3 : 4;
  const fifth = q === 'dim' ? 6 : 7;
  const notes = [root, root + third, root + fifth];
  if (q === '7' || q === 'm7') notes.push(root + 10);
  else if (q === 'maj7') notes.push(root + 11);
  else notes.push(root + 12);
  return notes;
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
  { id: 'iii-vi-ii-V-I', name: 'iii – vi – ii – V – I', degrees: [2, 5, 1, 4, 0], why: 'Giro (turnaround) que recorre el círculo por quintas descendentes antes de volver a la tónica; típico al final de una estrofa.' },
  {
    id: 'ii-bII7-I',
    name: 'ii – ♭II7 – I (sustituto tritonal)',
    why: 'El ♭II7 está en el lado opuesto del círculo respecto al V7 y comparte sus notas guía: el bajo baja por semitonos (avanzado).',
    resolve: tonic => {
      const sc = majorScale(tonic);
      const flatII = flattenNote(sc[1]);
      return [`${sc[1]}m`, `${flatII}7`, sc[0]];
    }
  }
];

/** Baja medio tono una nota conservando su letra (D → Db, F# → F). */
export function flattenNote(note) {
  const { letter, acc } = parseNote(note);
  if (acc.startsWith('#')) return letter + acc.slice(1);
  return `${letter}${acc}b`;
}

export function progressionChords(tonic, progression) {
  if (typeof progression.resolve === 'function') return progression.resolve(tonic);
  const chords = diatonicChords(tonic);
  return progression.degrees.map(d => chords[d].chord);
}

// ---------------------------------------------------------------------------
// Según "Escalas, armaduras y tonalidades. El ciclo de quintas" (P. Fernández-Cid)
// ---------------------------------------------------------------------------

/** 15 armaduras: tónica mayor según tipo y número de alteraciones (0–7). */
export const SHARP_KEYS = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'];
export const FLAT_KEYS = ['C', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'];

export function keyFromSignature(type, count) {
  const n = Math.max(0, Math.min(7, Number(count) || 0));
  const major = type === 'flats' ? FLAT_KEYS[n] : SHARP_KEYS[n];
  return { major, minor: relativeMinor(major), signature: keySignature(major) };
}

/** Truco para reconocer la tonalidad desde la armadura. */
export function signatureTrick(type, count) {
  const n = Math.max(0, Math.min(7, Number(count) || 0));
  if (n === 0) return 'Sin alteraciones: Do Mayor (o La menor).';
  if (type === 'sharps') {
    const last = SHARP_ORDER[n - 1];
    return `El último sostenido es ${noteEs(last)}: medio tono arriba está la tónica, ${noteEs(SHARP_KEYS[n])} Mayor. En el reloj: ${n} sostenido(s) = las ${n} en punto.`;
  }
  if (n === 1) return 'Un solo bemol (Si♭) es Fa Mayor: se memoriza aparte.';
  return `El penúltimo bemol es ${noteEs(FLAT_ORDER[n - 2])}: esa es la tónica, ${noteEs(FLAT_KEYS[n])} Mayor. En el reloj: ${n} bemoles = las ${12 - n} en punto.`;
}

/** Relativa mayor de una tonalidad menor: una tercera menor arriba (misma armadura). */
export function relativeMajor(minorChord) {
  const root = String(minorChord).replace(/m$/, '');
  const { letter, pc } = parseNote(root);
  const L = LETTERS[(LETTERS.indexOf(letter) + 2) % 7];
  let diff = (((pc + 3) - LETTER_PC[L]) % 12 + 12) % 12;
  if (diff > 6) diff -= 12;
  return L + (diff > 0 ? '#'.repeat(diff) : 'b'.repeat(-diff));
}

/** Los 7 grados de una tonalidad ocupan posiciones contiguas: IV I V ii vi iii vii°. */
export function scaleArc(tonic) {
  const i = circleIndex(tonic);
  const labels = ['IV', 'I', 'V', 'II', 'VI', 'III', 'VII'];
  return labels.map((degree, k) => ({ degree, index: (i - 1 + k + 12) % 12 }));
}

/** La tonalidad opuesta (a un tritono) es la más alejada: comparte menos notas. */
export function tritoneKey(tonic) {
  return CIRCLE_MAJORS[(circleIndex(tonic) + 6) % 12];
}

/** Pasos del método "aprende a pintar el ciclo". */
export const DRAW_STEPS = [
  { title: '1. Las siete naturales', text: 'Escribe Fa, Do, Sol, Re, La, Mi, Si: Do arriba ("a las doce"), Fa a su izquierda y el resto hacia la derecha, como las horas del reloj.', reveal: ['F', 'C', 'G', 'D', 'A', 'E', 'B'], minors: false },
  { title: '2. Los bemoles, al revés', text: 'Rellena el hueco de la izquierda con la misma serie al revés y con bemol: Si♭, Mi♭, La♭, Re♭, Sol♭. (Do♭ y Fa♭ ya no caben).', reveal: ['F', 'C', 'G', 'D', 'A', 'E', 'B', 'Bb', 'Eb', 'Ab', 'Db', 'F#'], minors: false },
  { title: '3. Las enarmonías', text: 'Abajo coinciden dos nombres para el mismo sonido: Si = Do♭, Fa♯ = Sol♭ y Re♭ = Do♯. Por eso hay 15 armaduras pero solo 12 tonalidades.', reveal: 'all', minors: false },
  { title: '4. Las menores: tres horas', text: 'La relativa menor está "tres horas" más adelante: Do Mayor → La menor. Gira el anillo interior para que La quede bajo Do y escríbelas con minúscula.', reveal: 'all', minors: true }
];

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
  const kinds = ['signature', 'relative', 'dominant', 'subdominant', 'fromSignature', 'minorSignature'];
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
  if (kind === 'fromSignature') {
    const type = rng() < 0.5 ? 'sharps' : 'flats';
    const n = 1 + Math.floor(rng() * 6);
    const ans = keyFromSignature(type, n).major;
    const pool = [...SHARP_KEYS.slice(1, 7), ...FLAT_KEYS.slice(1, 7)];
    return { kind, key: ans, prompt: `¿Qué tonalidad mayor tiene ${n} ${type === 'sharps' ? 'sostenido(s)' : 'bemol(es)'}?`, answer: ans, options: distract(ans, pool) };
  }
  if (kind === 'minorSignature') {
    const minor = relativeMinor(key);
    const label = sig.count === 0 ? 'Ninguna alteración' : `${sig.count} ${sig.type === 'sharps' ? 'sostenido(s)' : 'bemol(es)'}`;
    const pool = ['Ninguna alteración', ...[1, 2, 3, 4, 5].flatMap(n => [`${n} sostenido(s)`, `${n} bemol(es)`])];
    return { kind, key, prompt: `¿Qué armadura tiene ${noteEs(minor.slice(0, -1))} menor? (pista: sube 3 semitonos)`, answer: label, options: distract(label, pool) };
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
