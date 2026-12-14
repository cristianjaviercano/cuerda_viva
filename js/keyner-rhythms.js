// ============================================================================
// js/keyner-rhythms.js
// "De los Ritmos" — Keyner Ramírez Mojica, Haga Música con la Guitarra (pp. 16-19).
// Signos de mano derecha del libro y los 18 ritmos tal como se escriben en él.
// Cada signo se traduce a un golpe del laboratorio de ritmos para poder escucharlo.
// ============================================================================

/** Signos del libro (p. 16-17) → golpe del laboratorio. */
export const KEYNER_SIGNS = {
  acorde:   { glyph: '↑', name: 'Acorde', book: 'Flecha hacia arriba', how: 'Los dedos índice, medio y anular pulsan juntos las cuerdas agudas hacia la palma (pellizco).', step: 'ima' },
  rasgueado:{ glyph: '↓', name: 'Rasgueado', book: 'Flecha hacia abajo', how: 'Rasguea todas las cuerdas de grave a aguda.', step: 'D' },
  bajo:     { glyph: '☀', name: 'Bajo', book: 'Sol (figura de estrella)', how: 'El pulgar pulsa el bajo del acorde; si hay otro bajo en el compás, alterna al bajo secundario.', step: 'B1' },
  apagado:  { glyph: '⇣', name: 'Apagado', book: 'Flecha segmentada hacia abajo', how: 'Golpe apagado: la palma o el pulgar frenan las cuerdas al tocarlas (sonido seco).', step: 'X' },
  rasgApagando: { glyph: '⇣⇡', name: 'Rasgueado apagando', book: 'Dos flechas segmentadas', how: 'Rasgueas y apagas al mismo tiempo con la palma.', step: 'XA' },
  pausa:    { glyph: 'S', name: 'Pausa', book: 'Letra S', how: 'Silencio: la mano no toca pero sigue el pulso.', step: '-' },
  imami:    { glyph: 'I.M.A.M.I.', name: 'Arpegio I-M-A-M-I', book: 'Letras I.M.A.M.I.', how: '3ª con índice, 2ª con medio, 1ª con anular, 2ª con medio y 3ª con índice.', step: null }
};

/**
 * Los 18 ritmos de las páginas 17-19. `signs` reproduce el orden del libro;
 * `bookText` es la descripción del libro; `meter` y `subdivision` son la
 * interpretación para el metrónomo (cuántos signos caben en cada pulso).
 */
export const KEYNER_RHYTHMS = [
  { n: 1, id: 'keyner_vals', name: 'Vals', meter: '3/4', subdivision: 1, bpm: 96, signs: ['bajo', 'acorde', 'acorde'], bookText: 'Un bajo y dos acordes.' },
  { n: 2, id: 'keyner_corrido', name: 'Corrido o Pasodoble', meter: '2/4', subdivision: 2, bpm: 100, signs: ['bajo', 'acorde', 'bajo', 'acorde'], bookText: 'Un bajo un acorde, un bajo un acorde.' },
  { n: 3, id: 'keyner_pasillo', name: 'Pasillo', meter: '3/4', subdivision: 1, bpm: 126, signs: ['bajo', 'bajo', 'acorde'], bookText: 'Un bajo, un bajo, un acorde.' },
  { n: 4, id: 'keyner_guabina', name: 'Guabina', meter: '3/4', subdivision: 2, bpm: 98, signs: ['bajo', 'acorde', 'bajo', 'pausa', 'acorde', 'pausa'], bookText: 'Un bajo un acorde, un bajo una pausa un acorde.', note: 'La pausa final completa el compás de 3/4.' },
  { n: 5, id: 'keyner_cumbia_porro', name: 'Cumbia o Porro', meter: '2/4', subdivision: 2, bpm: 104, signs: ['rasgueado', 'acorde', 'apagado', 'pausa'], bookText: 'Rasgado, acorde, (pulgar) apagado.', note: 'La pausa final completa el compás de 2/4.' },
  { n: 6, id: 'keyner_balada', name: 'Balada', meter: '4/4', subdivision: 1, bpm: 76, signs: ['bajo', 'acorde', 'rasgueado', 'rasgueado'], bookText: 'Bajo, acorde, rasgueo, rasgueo.' },
  { n: 7, id: 'keyner_tango', name: 'Tango', meter: '4/4', subdivision: 1, bpm: 64, signs: ['apagado', 'apagado', 'apagado', 'pausa', 'apagado'], bookText: 'Tres rasgueados tapados, una pausa, un rasgueado tapado.', note: 'Los cuatro primeros signos ocupan el compás y el último anticipa el siguiente.' },
  { n: 8, id: 'keyner_bolero', name: 'Bolero', meter: '4/4', subdivision: 2, bpm: 76, signs: ['bajo', 'acorde', 'acorde', 'acorde', 'bajo', 'acorde', 'acorde', 'acorde'], bookText: 'Un bajo y tres acordes, y se repite.' },
  { n: 9, id: 'keyner_danza_criolla', name: 'Danza Criolla', meter: '6/8', subdivision: 3, bpm: 60, signs: ['bajo', 'acorde', 'bajo', 'pausa', 'acorde', 'acorde'], bookText: 'Bajo, acorde, bajo, pausa, acorde, acorde.' },
  { n: 10, id: 'keyner_balada_arpegiada', name: 'Balada Arpegiada', meter: '6/8', subdivision: 3, bpm: 60, signs: ['bajo', 'imami'], bookText: 'Un bajo, 3ª con índice, 2ª con medio, 1ª con anular, 2ª con medio y 3ª con índice.' },
  { n: 11, id: 'keyner_danza', name: 'Danza', meter: '6/8', subdivision: 3, bpm: 60, signs: ['bajo', 'acorde', 'pausa', 'acorde', 'rasgueado', 'rasgueado'], bookText: 'Bajo, acorde, pausa, acorde y dos rasgueados abajo.' },
  { n: 12, id: 'keyner_danza_clasica', name: 'Danza Clásica', meter: '6/8', subdivision: 3, bpm: 60, signs: ['bajo', 'bajo', 'rasgueado', 'bajo', 'pausa', 'rasgueado'], bookText: 'Un golpe a dos bajos al tiempo (resbalando), un rasgueado, un bajo, pausa, rasgueado.' },
  { n: 13, id: 'keyner_bambuco_fiestero', name: 'Bambuco Fiestero', meter: '6/8', subdivision: 3, bpm: 72, signs: ['acorde', 'bajo', 'acorde', 'bajo', 'acorde', 'rasgApagando'], bookText: 'Acorde, un bajo, un acorde, un bajo, un acorde y un rasgueado apagando.' },
  { n: 14, id: 'keyner_bambuco_clasico', name: 'Bambuco Clásico', meter: '6/8', subdivision: 3, bpm: 66, signs: ['acorde', 'bajo', 'acorde', 'bajo', 'acorde', 'pausa'], bookText: 'Acorde, un bajo, un acorde, un bajo y un acorde.', note: 'La pausa final completa el compás de 6/8.' },
  { n: 15, id: 'keyner_bolero_2', name: 'Bolero — variante', meter: '4/4', subdivision: 1, bpm: 76, signs: ['bajo', 'acorde', 'rasgueado', 'rasgueado'], bookText: 'Un bajo, acorde, un rasgueo, rasgueo.', note: 'El dibujo del libro muestra bajo, acorde y rasgueo; el texto indica dos rasgueos.' },
  { n: 16, id: 'keyner_ranchera', name: 'Ranchera', meter: '3/4', subdivision: 1, bpm: 120, signs: ['bajo', 'rasgueado', 'rasgueado'], bookText: 'Bajo, rasga hacia abajo, rasga abajo.' },
  { n: 17, id: 'keyner_vallenato', name: 'Vallenato', meter: '4/4', subdivision: 2, bpm: 92, signs: ['bajo', 'acorde', 'apagado', 'acorde', 'rasgueado', 'acorde', 'apagado', 'pausa'], bookText: 'Bajo, acorde, apagado, acorde (con el pulgar), rasgueado, acorde y apagado.', note: 'La pausa final completa el compás de 4/4.' },
  { n: 18, id: 'keyner_joropo', name: 'Joropo', meter: '3/4', subdivision: 2, bpm: 90, signs: ['rasgueado', 'acorde', 'apagado', 'rasgApagando', 'pausa', 'pausa'], bookText: 'Rasgueado, acorde, apagado y rasguear apagando.', note: 'Las pausas finales completan el compás de 3/4.' }
];

const SYLLABLE = { bajo: 'BAJO', acorde: 'ACOR', rasgueado: 'RAS', apagado: 'APA', rasgApagando: 'R+APA', pausa: 'S' };
const PERC = { bajo: 'bombo', apagado: 'caja_slap', rasgApagando: 'caja_slap' };

/** Convierte la secuencia de signos en pasos del laboratorio (bajos alternos B1/B2). */
export function keynerSignsToSteps(signs) {
  const steps = [];
  const syllables = [];
  const percussion = [];
  let bassCount = 0;
  for (const s of signs) {
    if (s === 'imami') {
      ['i', 'm', 'a', 'm', 'i'].forEach(f => { steps.push(f); syllables.push(f.toUpperCase()); percussion.push(null); });
      continue;
    }
    if (s === 'bajo') {
      steps.push(bassCount % 2 === 0 ? 'B1' : 'B2');
      bassCount++;
    } else {
      steps.push(KEYNER_SIGNS[s].step);
    }
    syllables.push(SYLLABLE[s]);
    percussion.push(PERC[s] || null);
  }
  return { steps, syllables, percussion };
}

/** Patrones listos para RHYTHM_PATTERNS (categoría 'keyner'). */
export function buildKeynerPatterns() {
  const out = {};
  for (const r of KEYNER_RHYTHMS) {
    const { steps, syllables, percussion } = keynerSignsToSteps(r.signs);
    out[r.id] = {
      id: r.id,
      name: `${r.n}. ${r.name} (libro)`,
      category: 'keyner',
      meter: r.meter,
      subdivision: r.subdivision,
      bpm: r.bpm,
      steps,
      counts: steps.map((_, i) => (i % r.subdivision === 0 ? String(i / r.subdivision + 1) : '·')),
      syllables,
      percussion,
      usage: `libro «Haga Música con la Guitarra», "De los Ritmos": ${r.bookText}${r.note ? ` (${r.note})` : ''}`,
      exampleChords: ['G', 'D7', 'G', 'C'],
      keynerSigns: r.signs,
      bookText: r.bookText
    };
  }
  return out;
}

/** Ritmo del libro que corresponde a cada ritmo general de las canciones. */
export const KEYNER_RHYTHM_FOR = {
  vals: 'keyner_vals',
  pasillo_colombiano: 'keyner_pasillo',
  guabina_andina: 'keyner_guabina',
  porro_colombiano: 'keyner_cumbia_porro',
  cumbia: 'keyner_cumbia_porro',
  paseo_vallenato: 'keyner_vallenato',
  bambuco_colombiano: 'keyner_bambuco_clasico',
  bolero_clasico: 'keyner_bolero',
  balada_pop: 'keyner_balada',
  marcha: 'keyner_corrido'
};

/** Texto con los signos del libro, p. ej. "☀ ↑ ↑". */
export function keynerSignsGlyphs(signs) {
  return (signs || []).map(s => KEYNER_SIGNS[s]?.glyph || s).join(' ');
}

/**
 * Tabla de acordes del libro (pp. 20-21): para cada tono, Mayor, Menor y su 5ª
 * (dominante). Los nombres usan la nomenclatura de Keyner.
 */
export const KEYNER_CHORD_TABLE = [
  { tone: 'DO', chords: [['C', 'DO MAYOR'], ['Cm', 'DO MENOR'], ['G7', '5ª DE DO']] },
  { tone: 'RE', chords: [['D', 'RE MAYOR'], ['Dm', 'RE MENOR'], ['A7', '5ª DE RE']] },
  { tone: 'MI', chords: [['E', 'MI MAYOR'], ['Em', 'MI MENOR'], ['B7', '5ª DE MI']] },
  { tone: 'FA', chords: [['F', 'FA MAYOR'], ['Fm', 'FA MENOR'], ['C7', '5ª DE FA']] },
  { tone: 'SOL', chords: [['G', 'SOL MAYOR'], ['Gm', 'SOL MENOR'], ['D7', '5ª DE SOL']] },
  { tone: 'LA', chords: [['A', 'LA MAYOR'], ['Am', 'LA MENOR'], ['E7', '5ª DE LA']] },
  { tone: 'SI', chords: [['B', 'SI MAYOR'], ['Bm', 'SI MENOR'], ['F#7', '5ª DE SI']] },
  { tone: 'FA#', chords: [['F#m', 'FA# MENOR'], ['C#7', '5ª DE FA#']] },
  { tone: 'SI♭', chords: [['A#', 'SI♭ MAYOR'], ['F7', '5ª DE SI♭']] }
];
