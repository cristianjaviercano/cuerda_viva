// ============================================================================
// js/composer-db.js
// Base de Datos Pedagógica y Musical para el Estudio Compositor de CuerdaViva!:
// - Beats de ritmos con percusión multicapa (Cumbia, Porro, Vallenato, Pop, Alabanza, Pasillo)
// - Teoría de composición con guitarra (Versos, Rimas, Coros, Métrica, Círculo Armónico)
// - Generador de Círculo Armónico y Sugerencias Inteligentes de Cambios de Acordes
// - Analizador de Sílabas Métricas en Español y Detector de Esquemas de Rima
// ============================================================================

import {
  NOTES,
  NOTES_ES,
  parseChord,
  normalizeChordToAmerican,
  transposeChord,
  getNoteColor,
  formatKeynerChordSymbol
} from './music-theory.js';

// ============================================================================
// 1. BEATS DE RITMOS Y MÉTRICAS PARA COMPONER Y PROBAR MELODÍAS
// ============================================================================
export const COMPOSER_BEATS = {
  beat_cumbia: {
    id: 'beat_cumbia',
    name: 'Beat de Cumbia Colombiana',
    shortName: 'Cumbia',
    emoji: '🪘',
    style: 'cumbia',
    meter: '4/4',
    beatsPerBar: 4,
    subdivision: 2,
    bpm: 94,
    steps: ['B1', 'U', 'X', 'U', 'B2', 'U', 'X', 'U'],
    percussion: [
      ['alegre', 'maracon'],
      ['llamador', 'cowbell'],
      ['maracon', 'caja_slap'],
      ['llamador'],
      ['alegre', 'maracon'],
      ['llamador', 'cowbell'],
      ['maracon', 'caja_slap'],
      ['llamador']
    ],
    counts: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'],
    meterTip: 'Ideal para versos octosílabos (8 sílabas) con acento bailable en los contratiempos del llamador.',
    description: 'Tambor alegre + llamador en contratiempo + maracón + cencerro sabanero.'
  },
  beat_porro: {
    id: 'beat_porro',
    name: 'Beat de Porro Sabanero / Pelayero',
    shortName: 'Porro',
    emoji: '🎺',
    style: 'porro',
    meter: '4/4',
    beatsPerBar: 4,
    subdivision: 2,
    bpm: 108,
    steps: ['B1', '-', 'D', 'U', 'X', 'U', 'B2', 'D'],
    percussion: [
      ['bombo', 'platillo_porro'],
      ['maracon'],
      ['alegre', 'cowbell'],
      ['llamador'],
      ['caja_slap', 'platillo_porro'],
      ['maracon'],
      ['bombo', 'cowbell'],
      ['alegre']
    ],
    counts: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'],
    meterTip: 'Frases alegres de 8 a 10 sílabas con cierres contundentes en el tiempo 1 (bombo y platillo).',
    description: 'Bombo pelayero + platillo brillante + cencerro + tambor alegre.'
  },
  beat_paseo_vallenato: {
    id: 'beat_paseo_vallenato',
    name: 'Beat de Paseo Vallenato',
    shortName: 'Paseo Vallenato',
    emoji: '🪗',
    style: 'vallenato',
    meter: '4/4',
    beatsPerBar: 4,
    subdivision: 2,
    bpm: 92,
    steps: ['B1', 'U', 'X', 'D', 'B2', '-', 'D', 'U'],
    percussion: [
      ['caja_bajo', 'guacharaca'],
      ['guacharaca'],
      ['caja_slap', 'guacharaca'],
      ['guacharaca_long'],
      ['caja_bajo', 'guacharaca'],
      ['guacharaca'],
      ['caja_slap', 'guacharaca'],
      ['guacharaca']
    ],
    counts: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'],
    meterTip: 'Excelente para cuartetas y décimas narrativas de 8 sílabas (rima ABAB o ABCB).',
    description: 'Caja vallenata (fondeo y canto) + guacharaca continua + bajo alterno.'
  },
  beat_merengue_vallenato: {
    id: 'beat_merengue_vallenato',
    name: 'Beat de Merengue Vallenato (6/8)',
    shortName: 'Merengue 6/8',
    emoji: '🔥',
    style: 'vallenato',
    meter: '6/8',
    beatsPerBar: 2,
    subdivision: 3,
    bpm: 112,
    steps: ['B1', 'D', 'U', 'X', 'U', 'B2'],
    percussion: [
      ['caja_bajo', 'guacharaca'],
      ['guacharaca'],
      ['guacharaca'],
      ['caja_slap', 'guacharaca_long'],
      ['guacharaca'],
      ['caja_bajo']
    ],
    counts: ['1', '2', '3', '4', '5', '6'],
    meterTip: 'Compás ternario ágil (acento en 1 y 4): usa versos cortos y rítmicos de 6 a 8 sílabas.',
    description: 'Aire parrandero en 6/8 con caja rápida y guacharaca picada.'
  },
  beat_son_vallenato: {
    id: 'beat_son_vallenato',
    name: 'Beat de Son Vallenato',
    shortName: 'Son Vallenato',
    emoji: '🌙',
    style: 'vallenato',
    meter: '4/4',
    beatsPerBar: 4,
    subdivision: 2,
    bpm: 78,
    steps: ['B1', '-', 'X', 'D', 'B2', '-', 'B1', 'D'],
    percussion: [
      ['caja_bajo', 'guacharaca'],
      null,
      ['caja_slap'],
      ['guacharaca_long'],
      ['caja_bajo', 'guacharaca'],
      null,
      ['caja_bajo'],
      ['guacharaca']
    ],
    counts: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'],
    meterTip: 'Aire pausado y profundo: deja respirar las frases poéticas sobre el bajo marcado.',
    description: 'Cadencia nostálgica donde domina el bajo profundo y la caja pausada.'
  },
  beat_pop_moderno: {
    id: 'beat_pop_moderno',
    name: 'Beat de Pop Acústico / Moderno',
    shortName: 'Pop',
    emoji: '🎧',
    style: 'pop',
    meter: '4/4',
    beatsPerBar: 4,
    subdivision: 2,
    bpm: 102,
    steps: ['D', '-', 'D', 'U', '-', 'U', 'D', 'U'],
    percussion: [
      ['kick_pop', 'hihat_closed'],
      ['hihat_closed'],
      ['snare_pop', 'clap', 'hihat_closed'],
      ['hihat_closed'],
      ['kick_pop', 'hihat_closed'],
      ['kick_pop', 'hihat_closed'],
      ['snare_pop', 'clap', 'hihat_closed'],
      ['hihat_open']
    ],
    counts: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'],
    meterTip: 'Estructura moderna Verso (8-10 sílabas) → Pre-Coro creciente → Coro pegadizo con rima AABB o ABAB.',
    description: 'Bombo pop + redoblante con clap en 2 y 4 + hi-hat en corcheas.'
  },
  beat_pop_balada: {
    id: 'beat_pop_balada',
    name: 'Beat de Balada Pop / Alabanza',
    shortName: 'Balada / Alabanza',
    emoji: '🕊️',
    style: 'catolica',
    meter: '4/4',
    beatsPerBar: 4,
    subdivision: 2,
    bpm: 76,
    steps: ['B1', '-', 'D', 'U', '-', 'U', 'D', 'U'],
    percussion: [
      ['kick_pop', 'shaker'],
      ['hihat_closed'],
      ['rimshot', 'shaker'],
      ['hihat_closed'],
      ['kick_pop', 'shaker'],
      ['hihat_closed'],
      ['snare_pop', 'shaker'],
      ['hihat_closed']
    ],
    counts: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'],
    meterTip: 'Perfecto para letras contemplativas de 9 a 12 sílabas (endecasílabos o versos amplios de adoración).',
    description: 'Bombo suave + rimshot íntimo + shaker fluido para alabanza y balada.'
  },
  beat_alabanza_alegre: {
    id: 'beat_alabanza_alegre',
    name: 'Beat de Alabanza Alegre / Juvenil',
    shortName: 'Alabanza Alegre',
    emoji: '🙌',
    style: 'catolica',
    meter: '4/4',
    beatsPerBar: 4,
    subdivision: 2,
    bpm: 112,
    steps: ['D', '-', 'X', 'U', '-', 'U', 'X', 'U'],
    percussion: [
      ['kick_pop', 'hihat_closed'],
      ['shaker'],
      ['snare_pop', 'clap'],
      ['hihat_closed'],
      ['kick_pop', 'shaker'],
      ['kick_pop'],
      ['snare_pop', 'clap'],
      ['hihat_open']
    ],
    counts: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'],
    meterTip: 'Coros cortos, repetitivos y fáciles de cantar en comunidad; acentúa el tiempo 1 y 3.',
    description: 'Pulso festivo con bombo, palmas (clap) y chasquido en 2 y 4.'
  },
  beat_pasillo_vals: {
    id: 'beat_pasillo_vals',
    name: 'Beat de Pasillo / Vals (3/4)',
    shortName: 'Pasillo / Vals 3/4',
    emoji: '🎻',
    style: 'pasillo',
    meter: '3/4',
    beatsPerBar: 3,
    subdivision: 2,
    bpm: 116,
    steps: ['B1', 'U', 'X', 'U', 'B2', 'D'],
    percussion: [
      ['bombo', 'shaker'],
      ['shaker'],
      ['caja_slap', 'shaker'],
      ['shaker'],
      ['caja_bajo', 'shaker'],
      ['guacharaca']
    ],
    counts: ['1', 'y', '2', 'y', '3', 'y'],
    meterTip: 'Compás ternario UN-dos-tres: fluye de maravilla con versos de 7, 8 u 11 sílabas y rima consonante.',
    description: 'Acento en el 1 con bombo y respuesta elegante en 2 y 3.'
  },
  beat_adoracion_68: {
    id: 'beat_adoracion_68',
    name: 'Beat de Adoración / Balada 6/8',
    shortName: 'Adoración 6/8',
    emoji: '✨',
    style: 'catolica',
    meter: '6/8',
    beatsPerBar: 2,
    subdivision: 3,
    bpm: 62,
    steps: ['B1', 'D', 'U', 'D', 'D', 'U'],
    percussion: [
      ['kick_pop', 'hihat_closed'],
      ['hihat_closed'],
      ['shaker'],
      ['snare_pop', 'hihat_closed'],
      ['hihat_closed'],
      ['shaker']
    ],
    counts: ['1', '2', '3', '4', '5', '6'],
    meterTip: 'Mecido solemne (1-2-3, 4-5-6): las sílabas tónicas caen naturalmente en el 1 y el 4.',
    description: 'Cadencia balanceada de 6 corcheas ideal para comunión y baladas épicas.'
  }
};

// ============================================================================
// 2. CÍRCULO DE QUINTAS INTERACTIVO
// ============================================================================
export const CIRCLE_OF_FIFTHS_DATA = [
  { major: 'C',  majorEs: 'Do',  minor: 'Am',  minorEs: 'Lam', sharpsFlats: '0 alteraciones' },
  { major: 'G',  majorEs: 'Sol', minor: 'Em',  minorEs: 'Mim', sharpsFlats: '1♯ (Fa♯)' },
  { major: 'D',  majorEs: 'Re',  minor: 'Bm',  minorEs: 'Sim', sharpsFlats: '2♯ (Fa♯, Do♯)' },
  { major: 'A',  majorEs: 'La',  minor: 'F#m', minorEs: 'Fa♯m', sharpsFlats: '3♯ (Fa♯, Do♯, Sol♯)' },
  { major: 'E',  majorEs: 'Mi',  minor: 'C#m', minorEs: 'Do♯m', sharpsFlats: '4♯' },
  { major: 'B',  majorEs: 'Si',  minor: 'G#m', minorEs: 'Sol♯m', sharpsFlats: '5♯' },
  { major: 'F#', majorEs: 'Fa♯', minor: 'D#m', minorEs: 'Re♯m', sharpsFlats: '6♯ / 6♭' },
  { major: 'C#', majorEs: 'Re♭', minor: 'A#m', minorEs: 'Si♭m', sharpsFlats: '5♭' },
  { major: 'G#', majorEs: 'La♭', minor: 'Fm',  minorEs: 'Fam', sharpsFlats: '4♭' },
  { major: 'D#', majorEs: 'Mi♭', minor: 'Cm',  minorEs: 'Dom', sharpsFlats: '3♭' },
  { major: 'A#', majorEs: 'Si♭', minor: 'Gm',  minorEs: 'Solm', sharpsFlats: '2♭ (Si♭, Mi♭)' },
  { major: 'F',  majorEs: 'Fa',  minor: 'Dm',  minorEs: 'Rem', sharpsFlats: '1♭ (Si♭)' }
];

// ============================================================================
// 3. TEORÍA INVESTIGADA PARA COMPONER MÚSICA CON LA GUITARRA
// ============================================================================
export const SONGWRITING_THEORY = [
  {
    id: 'circulo_armonico',
    icon: '🎡',
    title: '1. Círculo Armónico y Grados Diatónicos',
    subtitle: 'El mapa de acordes que suenan bien juntos sin adivinar',
    summary: 'Un círculo armónico reúne los 7 acordes nacidos de una misma escala. Cada grado cumple una función emocional: Reposo (Tónica: I, VIm, IIIm), Viaje/Apertura (Subdominante: IV, IIm) y Tensión que pide volver a casa (Dominante: V, V7, VII°).',
    keyPoints: [
      '<strong>Tonalidad Mayor:</strong> I (Mayor) · IIm (menor) · IIIm (menor) · IV (Mayor) · V / V7 (Mayor/7ª) · VIm (Relativo menor) · VII° (Disminuido).',
      '<strong>Círculo Pop / Alabanza Infalible (I – V – VIm – IV):</strong> Ej. [DO] – [SOL] – [LAm] – [FA]. Emotivo, luminoso y universal.',
      '<strong>Círculo Vallenato & Tradicional (I – IV – V7 – I):</strong> Ej. [DO] – [FA] – [SOL7] – [DO], o giro nostálgico I – VIm – IIm – V7.',
      '<strong>Círculo de Quintas:</strong> Los vecinos izquierdo (IV) y derecho (V) en el círculo son tus acordes principales; el anillo interior te da el relativo menor (VIm) ideal para puentes y versos íntimos.',
      '<strong>Dominantes Secundarios (Truco Pro):</strong> Antes de caer al IV (ej. FA), mete un I7 (DO7 = V7/IV); antes de ir al VIm (LAm), mete un III7 (MI7 = V7/VI).'
    ],
    demoChords: ['C', 'G', 'Am', 'F'],
    demoLabel: '🔊 Escuchar I – V – VIm – IV en Do'
  },
  {
    id: 'estructura',
    icon: '🏗️',
    title: '2. Arquitectura: Versos, Pre-Coro, Coro y Puente',
    subtitle: 'Cómo ordenar la historia y la energía de tu guitarra',
    summary: 'Una gran canción funciona como un arco narrativo: la guitarra cambia su intensidad (arpegio suave en versos → rasgueo abierto en el coro) para que el oyente sienta la evolución emocional.',
    keyPoints: [
      '<strong>INTRO (2–4 compases):</strong> Presenta el tono, el ritmo y el gancho instrumental antes de cantar.',
      '<strong>VERSO / ESTROFA:</strong> Cuenta la historia, detalles y contexto. Toca más suave (arpegio o rasgueo contenido) para dejar espacio a la voz.',
      '<strong>PRE-CORO (Opcional):</strong> 2 a 4 compases de tensión ascendente (suele empezar en IIm, IV o VIm y cerrar en V7) que "anuncia" la llegada del coro.',
      '<strong>CORO / ESTRIBILLO:</strong> El corazón y título de la canción. Melodía más aguda, mensaje memorable y rasgueo completo con máxima energía.',
      '<strong>PUENTE (BRIDGE):</strong> Rompe la rutina antes del último coro cambiando de progresión (por ejemplo, entrando por IV o VIm) y ofreciendo una nueva perspectiva lírica.',
      '<strong>OUTRO / FINAL:</strong> Retoma el motivo de la intro o resuelve suavemente en la tónica (I).'
    ],
    demoChords: ['Am', 'F', 'C', 'G'],
    demoLabel: '🔊 Escuchar giro emotivo VIm – IV – I – V'
  },
  {
    id: 'versos_rimas',
    icon: '✍️',
    title: '3. Versos y Esquemas de Rima en Español',
    subtitle: 'Cómo dar musicalidad, gancho y cohesión a tus letras',
    summary: 'La rima es la percusión del lenguaje. No todas las líneas deben rimar de forma rígida: alternar rimas consonantes y asonantes evita que la canción suene forzada.',
    keyPoints: [
      '<strong>Rima Consonante (Perfecta):</strong> Coinciden vocales y consonantes desde la última vocal acentuada (<em>canción / corazón</em>, <em>cielo / consuelo</em>). Muy usada en coros memorables, pasillos y vallenato clásico.',
      '<strong>Rima Asonante (Vocálica):</strong> Solo coinciden las vocales finales (<em>viento / tiempo</em>, <em>camino / destino</em>). Suena más natural y conversacional en pop y adoración contemporánea.',
      '<strong>Esquema AABB (Pareados):</strong> Directo, pegadizo y energético. Ideal para coros de alabanza, cumbia y pop.',
      '<strong>Esquema ABAB (Cruzada):</strong> Elegante y fluido; perfecto para estrofas narrativas de balada y paseo vallenato.',
      '<strong>Esquema ABCB (Romance / Copla):</strong> Solo riman los versos pares (2 y 4). ¡La fórmula reina del folclor colombiano y la narrativa natural!'
    ],
    demoChords: ['G', 'D', 'Em', 'C'],
    demoLabel: '🔊 Escuchar base de estrofa en Sol'
  },
  {
    id: 'metrica_prosodia',
    icon: '📏',
    title: '4. Métrica de Escritura y Prosodia Musical',
    subtitle: 'Que la letra "ruede" sin tropiezos sobre el compás de la guitarra',
    summary: 'La métrica mide la cantidad de sílabas y la posición de los acentos en cada verso. La prosodia busca que el acento natural de las palabras importantes caiga en los tiempos fuertes del compás (ej. tiempo 1 y 3 en 4/4).',
    keyPoints: [
      '<strong>Regularidad Silábica:</strong> Si el verso 1 tiene 8 sílabas (octosílabo), intenta que el verso 2 tenga entre 7 y 9 sílabas para mantener el equilibrio rítmico.',
      '<strong>Sinalefa (el secreto del canto en español):</strong> Cuando una palabra termina en vocal y la siguiente empieza en vocal (<em>"mi alma"</em>, <em>"tu amor"</em>), al cantar se funden en 1 sola sílaba métrica.',
      '<strong>Ley del Acento Final:</strong> Si el verso termina en palabra aguda (<em>"corazón"</em>), suma +1 sílaba métrica; si termina en esdrújula (<em>"música"</em>), resta -1.',
      '<strong>Métricas por Género:</strong> Vallenato, Cumbia y Porro brillan con <strong>octosílabos (8 sílabas)</strong>; Baladas y Alabanzas solemnes lucen con <strong>decasílabos/endecasílabos (10–11 sílabas)</strong>; Vals y 6/8 fluyen con versos de 6 a 9 sílabas.'
    ],
    demoChords: ['D', 'A', 'Bm', 'G'],
    demoLabel: '🔊 Escuchar cadencia de balada en Re'
  },
  {
    id: 'ritmos_arreglos',
    icon: '🥁',
    title: '5. Elegir Beat, Compás y Dinámica de Guitarra',
    subtitle: 'Cómo el ritmo define la personalidad de tu composición',
    summary: 'Los mismos 4 acordes cuentan historias completamente distintas según el beat y el compás que elijas: en 4/4 lento es una adoración íntima; en 4/4 con llamador es una cumbia; en 6/8 con caja es un merengue vallenato.',
    keyPoints: [
      '<strong>Compás 4/4 (Cuaternario):</strong> Pop, Balada, Alabanza, Paseo Vallenato, Cumbia y Porro. Acento principal en el tiempo 1 y respaldo rítmico en el 3 (o 2 y 4 en Pop).',
      '<strong>Compás 3/4 (Ternario):</strong> Pasillo colombiano y Vals mariano (UN-dos-tres). El bajo marca siempre el tiempo 1.',
      '<strong>Compás 6/8 (Compuesto):</strong> Merengue vallenato, Bambuco y Adoración solemne (1-2-3, 4-5-6). Dos pulsos largos subdivididos en tres.',
      '<strong>Truco de Dinámica:</strong> Prueba tu canción primero con <em>Solo Beat</em> tarareando la melodía vocal, y luego activa la guitarra para confirmar dónde deben caer los cambios de acorde.'
    ],
    demoChords: ['Am', 'G', 'F', 'E7'],
    demoLabel: '🔊 Escuchar cadencia menor Cumbia/Porro'
  }
];

// ============================================================================
// 4. FORMATO DE ACORDES ESTILO CANCIONERO CATÓLICO [DO] / AMERICANO [C] / KEYNER
// ============================================================================
export function formatChordForNotation(americanChord, notation = 'latin') {
  if (!americanChord) return '';
  const norm = normalizeChordToAmerican(americanChord);
  if (notation === 'american') return norm;
  if (notation === 'keyner') return formatKeynerChordSymbol(norm);

  // Notación estilo Cancionero Católico: [DO], [REm], [SOL7], [FA#m], [SIb]
  const [main, bass = ''] = norm.split('/');
  const { root, suffix } = parseChord(main);
  const rootEs = (NOTES_ES[root] || root).toUpperCase();
  const bassEs = bass ? `/${(NOTES_ES[bass] || bass).toUpperCase()}` : '';
  return `${rootEs}${suffix}${bassEs}`;
}

// ============================================================================
// 5. CÍRCULO ARMÓNICO COMPLETO PARA CUALQUIER TONALIDAD (MAYOR O MENOR)
// ============================================================================
export function getHarmonicCircleForKey(keyStr = 'C', notation = 'latin') {
  const normKey = normalizeChordToAmerican(keyStr || 'C');
  const { root, suffix } = parseChord(normKey);
  const isMinor = suffix.startsWith('m') && !suffix.startsWith('maj');
  const rootIdx = NOTES.indexOf(root);
  const baseIdx = rootIdx === -1 ? 0 : rootIdx;

  const noteAt = (semitones) => NOTES[(baseIdx + semitones + 12) % 12];

  const defs = !isMinor
    ? [
        { degree: 'I',     chord: `${noteAt(0)}`,     role: 'Tónica (Hogar)',       family: 'tonica',        primary: true },
        { degree: 'IIm',   chord: `${noteAt(2)}m`,    role: 'Subdominante suave',   family: 'subdominante',  primary: true },
        { degree: 'IIIm',  chord: `${noteAt(4)}m`,    role: 'Mediante / Tónica',    family: 'tonica',        primary: true },
        { degree: 'IV',    chord: `${noteAt(5)}`,     role: 'Subdominante (Viaje)', family: 'subdominante',  primary: true },
        { degree: 'V',     chord: `${noteAt(7)}`,     role: 'Dominante (Tensión)',  family: 'dominante',     primary: true },
        { degree: 'V7',    chord: `${noteAt(7)}7`,    role: 'Dominante 7ª (Giro)',  family: 'dominante',     primary: true },
        { degree: 'VIm',   chord: `${noteAt(9)}m`,    role: 'Relativo Menor',       family: 'tonica',        primary: true },
        // Acordes de color y dominantes secundarios clave en Alabanza y Vallenato
        { degree: 'V7/IV', chord: `${noteAt(0)}7`,    role: 'Empuja hacia el IV',   family: 'dominante_sec', primary: false },
        { degree: 'V7/V',  chord: `${noteAt(2)}7`,    role: 'Empuja hacia el V',    family: 'dominante_sec', primary: false },
        { degree: 'V7/VI', chord: `${noteAt(4)}7`,    role: 'Llama al VIm',         family: 'dominante_sec', primary: false },
        { degree: 'IVm',   chord: `${noteAt(5)}m`,    role: 'Giro nostálgico',      family: 'color',         primary: false },
        { degree: 'bVII',  chord: `${noteAt(10)}`,    role: 'Puente épico / Pop',   family: 'color',         primary: false }
      ]
    : [
        { degree: 'Im',    chord: `${noteAt(0)}m`,    role: 'Tónica Menor',         family: 'tonica',        primary: true },
        { degree: 'bIII',  chord: `${noteAt(3)}`,     role: 'Relativo Mayor (Luz)', family: 'tonica',        primary: true },
        { degree: 'IVm',   chord: `${noteAt(5)}m`,    role: 'Subdominante Menor',   family: 'subdominante',  primary: true },
        { degree: 'Vm',    chord: `${noteAt(7)}m`,    role: 'Dominante Suave',      family: 'dominante',     primary: true },
        { degree: 'V7',    chord: `${noteAt(7)}7`,    role: 'Dominante Armónica',   family: 'dominante',     primary: true },
        { degree: 'bVI',   chord: `${noteAt(8)}`,     role: 'Submediante (Épica)',  family: 'subdominante',  primary: true },
        { degree: 'bVII',  chord: `${noteAt(10)}`,    role: 'Cadencia Cumbia/And.', family: 'dominante',     primary: true },
        // Colores útiles en tonalidad menor
        { degree: 'I7',    chord: `${noteAt(0)}7`,    role: 'Prepara el IVm',       family: 'dominante_sec', primary: false },
        { degree: 'IV',    chord: `${noteAt(5)}`,     role: 'Color Dórico / Luz',   family: 'color',         primary: false },
        { degree: 'V7/bIII', chord: `${noteAt(10)}7`, role: 'Prepara Relat. Mayor', family: 'dominante_sec', primary: false }
      ];

  return defs.map(d => ({
    ...d,
    display: formatChordForNotation(d.chord, notation),
    american: d.chord,
    color: getNoteColor(d.chord)
  }));
}

// ============================================================================
// 6. PROGRESIONES SUGERIDAS POR ESTILO Y SECCIÓN
// ============================================================================
export function getStyleProgressions(keyStr = 'C', style = 'catolica', notation = 'latin') {
  const circle = getHarmonicCircleForKey(keyStr, notation);
  const byDeg = (deg) => circle.find(c => c.degree === deg)?.american || circle[0].american;
  const isMinor = normalizeChordToAmerican(keyStr).endsWith('m') && !normalizeChordToAmerican(keyStr).endsWith('maj');

  const rawList = isMinor
    ? [
        {
          section: 'Verso / Cumbia Clásica',
          label: 'Cadencia Andaluza / Cumbia (Im – bVII – bVI – V7)',
          degrees: ['Im', 'bVII', 'bVI', 'V7'],
          tip: 'Sonido clásico de cumbia colombiana, porro menor y alabanzas solemnes.'
        },
        {
          section: 'Coro Luminoso',
          label: 'Apertura al Relativo Mayor (bIII – bVII – IVm – V7)',
          degrees: ['bIII', 'bVII', 'IVm', 'V7'],
          tip: 'Ilumina el coro pasando por el relativo mayor antes de volver a la tónica menor.'
        },
        {
          section: 'Verso Vallenato / Pasillo Menor',
          label: 'Círculo Tradicional Menor (Im – IVm – V7 – Im)',
          degrees: ['Im', 'IVm', 'V7', 'Im'],
          tip: 'Sólido y expresivo para pasillos, porros y vallenatos en modo menor.'
        },
        {
          section: 'Puente Emotivo',
          label: 'Tensión Dramática (bVI – IVm – Im – V7)',
          degrees: ['bVI', 'IVm', 'Im', 'V7'],
          tip: 'Crea contraste emocional antes de regresar con fuerza al coro final.'
        }
      ]
    : style === 'vallenato'
      ? [
          {
            section: 'Verso Paseo Vallenato',
            label: 'Clásico Parrandero (I – IV – V7 – I)',
            degrees: ['I', 'IV', 'V7', 'I'],
            tip: 'La columna vertebral del paseo y el son vallenato tradicional.'
          },
          {
            section: 'Pre-Coro Romántico',
            label: 'Giro Sentimental (VIm – IIm – V7 – I)',
            degrees: ['VIm', 'IIm', 'V7', 'I'],
            tip: 'Añade dulzura romántica estilo vallenato moderno (Diomedes / Binomio).'
          },
          {
            section: 'Coro Vallenato con Empuje',
            label: 'Dominante Secundario al IV (I – V7/IV – IV – V7)',
            degrees: ['I', 'V7/IV', 'IV', 'V7'],
            tip: 'El acorde I7 (ej. DO7) empuja con fuerza irresistible hacia el cuarto grado (FA).'
          },
          {
            section: 'Puente Nostálgico',
            label: 'Círculo de Quintas (IIIm – VIm – IIm – V7)',
            degrees: ['IIIm', 'VIm', 'IIm', 'V7'],
            tip: 'Cadena elegante de quintas descendentes que resuelve directo al coro.'
          }
        ]
      : style === 'pop'
        ? [
            {
              section: 'Verso Pop',
              label: 'Círculo Pop Universal (I – V – VIm – IV)',
              degrees: ['I', 'V', 'VIm', 'IV'],
              tip: 'El círculo más efectivo y pegadizo del pop acústico moderno.'
            },
            {
              section: 'Pre-Coro Ascendente',
              label: 'Construcción de Tensión (IIm – IV – VIm – V)',
              degrees: ['IIm', 'IV', 'VIm', 'V'],
              tip: 'Sube la energía gradualmente y deja el acorde V suspendido antes del coro.'
            },
            {
              section: 'Coro Explosivo',
              label: 'Coro Emotivo (IV – I – V – VIm)',
              degrees: ['IV', 'I', 'V', 'VIm'],
              tip: 'Entrar al coro por el IV da una sensación inmediata de amplitud y elevación.'
            },
            {
              section: 'Puente / Bridge',
              label: 'Giro Moderno con bVII (VIm – IV – bVII – V)',
              degrees: ['VIm', 'IV', 'bVII', 'V'],
              tip: 'El acorde prestado bVII rompe la monotonía y hace épico el regreso al coro.'
            }
          ]
        : style === 'cumbia' || style === 'porro'
          ? [
              {
                section: 'Verso Sabanero',
                label: 'Base Bailable (I – V7 – V7 – I)',
                degrees: ['I', 'V7', 'V7', 'I'],
                tip: 'Simple y contagioso para dejar brillar el ritmo de cumbia o porro y la voz.'
              },
              {
                section: 'Coro Festivo',
                label: 'Apertura Tropical (I – IV – V7 – I)',
                degrees: ['I', 'IV', 'V7', 'I'],
                tip: 'Abre la armonía en el coro con energía de banda y fiesta popular.'
              },
              {
                section: 'Estribillo con Color',
                label: 'Giro Caribeño (I – VIm – IV – V7)',
                degrees: ['I', 'VIm', 'IV', 'V7'],
                tip: 'Combina alegría tropical con un toque melódico inolvidable.'
              },
              {
                section: 'Puente / Mambo',
                label: 'Preparación al IV (I – V7/IV – IV – V7)',
                degrees: ['I', 'V7/IV', 'IV', 'V7'],
                tip: 'Excelente para sección instrumental o solo de guitarra/acordeón.'
              }
            ]
          : [
              // Catolica / Alabanza / Balada / Pasillo
              {
                section: 'Verso de Alabanza',
                label: 'Círculo de Adoración (I – V – VIm – IV)',
                degrees: ['I', 'V', 'VIm', 'IV'],
                tip: 'Fácil de cantar en asamblea, cálido y muy fluido en la guitarra.'
              },
              {
                section: 'Pre-Coro Orante',
                label: 'Puente hacia el Coro (IIm – VIm – IV – V7)',
                degrees: ['IIm', 'VIm', 'IV', 'V7'],
                tip: 'Prepara emocionalmente la entrada del estribillo principal.'
              },
              {
                section: 'Coro Litúrgico',
                label: 'Canon con Empuje (I – V7/IV – IV – V – I)',
                degrees: ['I', 'V7/IV', 'IV', 'V'],
                tip: 'Muy usado en cantos del Cancionero Católico (como Dios Está Aquí).'
              },
              {
                section: 'Puente Contemplativo',
                label: 'Giro con Relativo y Nostalgia (VIm – IV – I – V)',
                degrees: ['VIm', 'IV', 'I', 'V'],
                tip: 'Genera intimidad espiritual y dinamismo antes del coro final.'
              }
            ];

  return rawList.map(item => ({
    ...item,
    chords: item.degrees.map(byDeg),
    displayChords: item.degrees.map(d => formatChordForNotation(byDeg(d), notation))
  }));
}

// ============================================================================
// 7. SUGERIDOR INTELIGENTE DEL SIGUIENTE ACORDE (MOTOR DE TRANSICIONES)
// ============================================================================
export function suggestNextChords(lastChordAmerican, keyStr = 'C', notation = 'latin') {
  const circle = getHarmonicCircleForKey(keyStr, notation);
  const byDeg = (deg) => circle.find(c => c.degree === deg);
  const isMinor = normalizeChordToAmerican(keyStr).endsWith('m') && !normalizeChordToAmerican(keyStr).endsWith('maj');

  const normLast = lastChordAmerican ? normalizeChordToAmerican(lastChordAmerican) : '';
  const currentEntry = circle.find(c => c.american === normLast);
  const currentDeg = currentEntry ? currentEntry.degree : (isMinor ? 'Im' : 'I');

  const transitionMapMajor = {
    'I':     [
      { deg: 'V',     reason: 'Movimiento clásico de Pop y Alabanza (abre energía)' },
      { deg: 'VIm',   reason: 'Giro emotivo hacia el relativo menor' },
      { deg: 'IV',    reason: 'Apertura luminosa ideal para entrar al coro' },
      { deg: 'V7/IV', reason: 'Dominante secundario: empuja con fuerza hacia el IV' }
    ],
    'IIm':   [
      { deg: 'V7',    reason: 'Cadencia II–V7–I (la más natural de la música)' },
      { deg: 'V',     reason: 'Prepara el regreso seguro a la tónica' },
      { deg: 'IV',    reason: 'Mantiene la sensación de viaje subdominante' },
      { deg: 'VIm',   reason: 'Prolonga el clima íntimo del verso' }
    ],
    'IIIm':  [
      { deg: 'VIm',   reason: 'Avanza por círculo de quintas (IIIm → VIm)' },
      { deg: 'IV',    reason: 'Subida suave de medio tono hacia el IV' },
      { deg: 'IIm',   reason: 'Descenso melódico elegante hacia IIm → V7' },
      { deg: 'V7/VI', reason: 'Aumenta la tensión antes de caer al VIm' }
    ],
    'IV':    [
      { deg: 'V',     reason: 'Sube la tensión para resolver en la tónica' },
      { deg: 'V7',    reason: 'Cadencia completa IV → V7 → I (Vallenato/Alabanza)' },
      { deg: 'I',     reason: 'Cadencia plagal ("Amén"), cierre cálido y dulce' },
      { deg: 'IVm',   reason: 'Intercambio modal: giro nostálgico antes de volver a I' }
    ],
    'V':     [
      { deg: 'I',     reason: 'Resolución perfecta al hogar (Tónica)' },
      { deg: 'VIm',   reason: 'Cadencia rota: sorprende y alarga la emoción' },
      { deg: 'IV',    reason: 'Mantiene el coro suspendido (estilo Pop)' },
      { deg: 'V7',    reason: 'Añade la 7ª para intensificar la resolución' }
    ],
    'V7':    [
      { deg: 'I',     reason: '¡Resolución magnética directa a la tónica!' },
      { deg: 'VIm',   reason: 'Cadencia engañosa muy emotiva en baladas' },
      { deg: 'IV',    reason: 'Rebote expresivo antes de cerrar la frase' },
      { deg: 'IIIm',  reason: 'Suaviza la caída antes de seguir la progresión' }
    ],
    'VIm':   [
      { deg: 'IV',    reason: 'Continuación estrella del círculo Pop/Alabanza' },
      { deg: 'IIm',   reason: 'Círculo de quintas (VIm → IIm → V7 → I)' },
      { deg: 'V',     reason: 'Impulso directo hacia la dominante' },
      { deg: 'bVII',  reason: 'Color épico para un puente diferente' }
    ],
    'V7/IV': [
      { deg: 'IV',    reason: 'Resolución obligada y natural hacia el cuarto grado' },
      { deg: 'IIm',   reason: 'Desvío suave hacia subdominante menor' }
    ],
    'V7/V':  [
      { deg: 'V',     reason: 'Resolución brillante hacia la dominante V' },
      { deg: 'V7',    reason: 'Encadena dominantes para máxima tensión' }
    ],
    'V7/VI': [
      { deg: 'VIm',   reason: 'Resolución emotiva directa al relativo menor' },
      { deg: 'IV',    reason: 'Resolución sorpresiva luminosa' }
    ],
    'IVm':   [
      { deg: 'I',     reason: 'Resolución cinematográfica y dulce hacia la tónica' },
      { deg: 'V7',    reason: 'Refuerza la cadencia final' }
    ],
    'bVII':  [
      { deg: 'IV',    reason: 'Progresión rock/pop moderna (bVII → IV → I)' },
      { deg: 'I',     reason: 'Resolución modal épica directa a la tónica' },
      { deg: 'V',     reason: 'Regresa a la dominante para lanzar el coro' }
    ]
  };

  const transitionMapMinor = {
    'Im':   [
      { deg: 'bVII', reason: 'Inicia la cadencia andaluza / cumbia clásica' },
      { deg: 'IVm',  reason: 'Viaje melancólico hacia la subdominante menor' },
      { deg: 'bVI',  reason: 'Apertura dramática y profunda' },
      { deg: 'V7',   reason: 'Tensión inmediata estilo vallenato/porro menor' }
    ],
    'bVII': [
      { deg: 'bVI',  reason: 'Descenso clásico de cumbia (Im → bVII → bVI → V7)' },
      { deg: 'bIII', reason: 'Resuelve al relativo mayor con mucha luz' },
      { deg: 'Im',   reason: 'Vuelve directo a la tónica menor' }
    ],
    'bVI':  [
      { deg: 'V7',   reason: 'Máxima tensión flamenca/cumbiera hacia Im' },
      { deg: 'bVII', reason: 'Sube con energía épica hacia el coro' },
      { deg: 'IVm',  reason: 'Profundiza la nostalgia del verso' }
    ],
    'IVm':  [
      { deg: 'V7',   reason: 'Cadencia tradicional menor (IVm → V7 → Im)' },
      { deg: 'bVII', reason: 'Prepara salto al relativo mayor' },
      { deg: 'Im',   reason: 'Regreso suave a la tónica' }
    ],
    'V7':   [
      { deg: 'Im',   reason: 'Resolución armónica perfecta a la tónica menor' },
      { deg: 'bVI',  reason: 'Cadencia rota sorpresiva' }
    ],
    'bIII': [
      { deg: 'bVII', reason: 'Progresión luminosa de coro' },
      { deg: 'bVI',  reason: 'Transición cálida hacia la submediante' },
      { deg: 'IVm',  reason: 'Devuelve el carácter menor con suavidad' }
    ]
  };

  const map = isMinor ? transitionMapMinor : transitionMapMajor;
  const picks = map[currentDeg] || map[isMinor ? 'Im' : 'I'];

  return {
    fromChord: currentEntry ? currentEntry.display : formatChordForNotation(keyStr, notation),
    fromDegree: currentDeg,
    suggestions: picks
      .map(p => {
        const entry = byDeg(p.deg);
        if (!entry) return null;
        return { ...entry, reason: p.reason };
      })
      .filter(Boolean)
  };
}

// ============================================================================
// 8. PLANTILLAS DE COMPOSICIÓN RÁPIDA
// ============================================================================
export const COMPOSER_TEMPLATES = [
  {
    id: 'tpl_alabanza_sol',
    name: 'Alabanza en Sol (Balada 4/4)',
    style: 'catolica',
    key: 'G',
    beatId: 'beat_pop_balada',
    bpm: 76,
    title: 'Luz en Mi Camino',
    content: `VERSO 1
[SOL]Cuando el día comienza a des[RE]pertar,
[MIm]siento tu paz que me vuelve a [DO]llamar.
[SOL]En cada acorde te quiero en[RE]tregar,
[MIm]todo mi canto y mi fiel ca[DO]minar.

PRE-CORO
[LAm]No hay oscuridad que me [MIm]pueda vencer,
[DO]si tu palabra me hace [RE7]renacer.

CORO
[SOL]Eres la luz que ilu[RE]mina mi andar,
[MIm]fuerza y consuelo en me[DO]dio del mar.
[SOL]Hoy mi guitarra te [RE]quiere adorar,
[DO]por siempre [RE]te voy a can[SOL]tar.`
  },
  {
    id: 'tpl_vallenato_do',
    name: 'Paseo Vallenato en Do (4/4)',
    style: 'vallenato',
    key: 'C',
    beatId: 'beat_paseo_vallenato',
    bpm: 92,
    title: 'Brisa del Valle',
    content: `VERSO 1
[DO]Bajo la sombra de un palo de [FA]mango,
[SOL7]voy recordando tu dulce mi[DO]rada.
[DO]Suena la caja, la brisa can[FA]tando,
[SOL7]y mi guitarra despierta la al[DO]borada.

CORO
[DO]Ay, qué bonita es la [DO7]tierra que [FA]quiero,
[SOL7]donde florece el amor sin me[DO]dida.
[LAm]Llevo en el pecho un can[REm]tar sincero,
[SOL7]para alegrarte por toda la [DO]vida.`
  },
  {
    id: 'tpl_cumbia_lam',
    name: 'Cumbia Colombiana en Lam (4/4)',
    style: 'cumbia',
    key: 'Am',
    beatId: 'beat_cumbia',
    bpm: 94,
    title: 'Noche de Tambor y Luna',
    content: `VERSO 1
[LAm]Suena el tambor a la ori[SOL]lla del río,
[FA]prende la vela que llega el can[MI7]tar.
[LAm]Baila la luna con este son [SOL]mío,
[FA]que la alegría nos viene a abra[MI7]zar.

CORO
[LAm]Cumbia del alma, cumbia sa[SOL]brosa,
[FA]mueve la tierra con tu lla[MI7]mador.
[LAm]Canta mi pueblo en noche her[SOL]mosa,
[FA]con mi guitarra [MI7]llena de a[LAm]mor.`
  },
  {
    id: 'tpl_porro_rem',
    name: 'Porro Sabanero en Rem (4/4)',
    style: 'porro',
    key: 'Dm',
    beatId: 'beat_porro',
    bpm: 108,
    title: 'Fiesta en la Sabana',
    content: `VERSO 1
[REm]Ya suena el bombo y el brillo del [LA7]viento,
[LA7]toda la plaza comienza a go[REm]zar.
[REm]Con mi guitarra y el alma con[SOLm]tento,
[LA7]este buen porro te vengo a can[REm]tar.

CORO
[REm]¡Que viva el porro de [DO]mi saba[FA]na!
[SOLm]suena el platillo hasta [LA7]la maña[REm]na.
[REm]Baila conmigo sin [DO]pena ni [FA]afán,
[SOLm]que esta alegría [LA7]no se acabará [REm]jamás.`
  },
  {
    id: 'tpl_pop_re',
    name: 'Pop Acústico en Re (4/4)',
    style: 'pop',
    key: 'D',
    beatId: 'beat_pop_moderno',
    bpm: 102,
    title: 'Nuevos Horizontes',
    content: `VERSO 1
[RE]Abro la ventana y vuelvo a [LA]creer,
[SIm]que cada paso nos hace cre[SOL]cer.
[RE]Dejo las dudas atrás del [LA]ayer,
[SIm]hoy tengo ganas de volver a [SOL]correr.

CORO
[SOL]Sube el volumen, vamos a [RE]volar,
[LA]nada detiene este nuevo [SIm]soñar.
[SOL]Con seis cuerdas y un ritmo [RE]real,
[LA]esta es mi historia y la voy a can[RE]tar.`
  }
];

// ============================================================================
// 9. CONTADOR DE SÍLABAS MÉTRICAS EN ESPAÑOL Y DETECTOR DE RIMAS
// ============================================================================
const STRONG_VOWELS = 'aeoáéó';
const WEAK_VOWELS = 'iuü';
const ACCENTED_WEAK = 'íú';
const ALL_VOWELS = 'aeiouáéíóúü';

function stripChordsFromLine(line) {
  return String(line || '').replace(/\[[^\]]+\]/g, '').trim();
}

function countWordSyllables(word) {
  const clean = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
  if (!clean) return 0;

  let count = 0;
  let i = 0;
  while (i < clean.length) {
    const ch = clean[i];
    if (ALL_VOWELS.includes(ch)) {
      count++;
      // Agrupar diptongos/triptongos simples (vocal fuerte + débil átona, o débil átona + fuerte, o dos débiles)
      while (i + 1 < clean.length && ALL_VOWELS.includes(clean[i + 1])) {
        const curr = clean[i];
        const next = clean[i + 1];
        const isHiatus =
          (STRONG_VOWELS.includes(curr) && STRONG_VOWELS.includes(next)) ||
          (STRONG_VOWELS.includes(curr) && ACCENTED_WEAK.includes(next)) ||
          (ACCENTED_WEAK.includes(curr) && STRONG_VOWELS.includes(next));
        if (isHiatus) break;
        i++;
      }
    }
    i++;
  }
  return Math.max(1, count);
}

function getWordStressType(word) {
  const clean = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
  if (!clean) return 'llana';
  const syls = countWordSyllables(clean);
  if (syls === 1) return 'aguda';
  const accentIdx = clean.search(/[áéíóú]/);
  if (accentIdx !== -1) {
    // Contar cuántas sílabas quedan después del acento
    const after = clean.slice(accentIdx + 1);
    const sylsAfter = after.match(/[aeiouáéíóúü]+/g)?.length || 0;
    if (sylsAfter === 0) return 'aguda';
    if (sylsAfter === 1) return 'llana';
    return 'esdrujula';
  }
  // Sin tilde: termina en n, s o vocal => llana; otra consonante => aguda
  return /[nsaeiou]$/.test(clean) ? 'llana' : 'aguda';
}

export function countSpanishSyllables(rawLine) {
  const text = stripChordsFromLine(rawLine);
  if (!text) return { metric: 0, grammatical: 0, stress: 'llana', sinalefas: 0 };

  const words = text.split(/\s+/).map(w => w.replace(/[^a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]/g, '')).filter(Boolean);
  if (words.length === 0) return { metric: 0, grammatical: 0, stress: 'llana', sinalefas: 0 };

  let grammatical = 0;
  let sinalefas = 0;
  for (let i = 0; i < words.length; i++) {
    grammatical += countWordSyllables(words[i]);
    if (i < words.length - 1) {
      const endCh = words[i].slice(-1).toLowerCase();
      const nextWord = words[i + 1].toLowerCase().replace(/^h/, '');
      const startCh = nextWord[0] || '';
      if (ALL_VOWELS.includes(endCh) && ALL_VOWELS.includes(startCh)) {
        sinalefas++;
      }
    }
  }

  const lastWord = words[words.length - 1];
  const stress = getWordStressType(lastWord);
  let metric = Math.max(1, grammatical - sinalefas);
  if (stress === 'aguda') metric += 1;
  else if (stress === 'esdrujula') metric = Math.max(1, metric - 1);

  return { metric, grammatical, stress, sinalefas };
}

function extractRhymeTail(rawLine) {
  const text = stripChordsFromLine(rawLine);
  const words = text.split(/\s+/).map(w => w.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')).filter(Boolean);
  if (!words.length) return { consonant: '', assonant: '' };
  const last = words[words.length - 1];
  const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Encontrar última vocal acentuada
  let pos = last.search(/[áéíóú]/);
  if (pos === -1) {
    const vowelPositions = [];
    for (let i = 0; i < last.length; i++) {
      if (ALL_VOWELS.includes(last[i])) vowelPositions.push(i);
    }
    if (vowelPositions.length === 0) return { consonant: '', assonant: '' };
    const stress = getWordStressType(last);
    if (stress === 'aguda' || vowelPositions.length === 1) {
      pos = vowelPositions[vowelPositions.length - 1];
    } else {
      pos = vowelPositions[vowelPositions.length - 2];
    }
  }

  const tail = norm(last.slice(pos));
  const assonant = tail.replace(/[^aeiou]/g, '');
  return { consonant: tail, assonant };
}

export function analyzeLyricsMeterAndRhyme(content) {
  const lines = String(content || '').split('\n');
  const results = [];
  let stanzaRhymeMap = new Map();
  let nextLetterCode = 65; // 'A'

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const isHeader = /^(INTRO|ESTROFA|VERSO|CORO|ESTRIBILLO|PUENTE|FINAL|CODA|PRE-CORO|OUTRO)/i.test(trimmed) && !trimmed.includes('[');
    if (!trimmed || isHeader) {
      stanzaRhymeMap = new Map();
      nextLetterCode = 65;
      results.push({ type: isHeader ? 'header' : 'empty', syllables: 0, rhymeLetter: '', rhymeType: '' });
      continue;
    }

    const syl = countSpanishSyllables(rawLine);
    const tail = extractRhymeTail(rawLine);
    let rhymeLetter = '';
    let rhymeType = '';

    if (tail.consonant) {
      // Buscar coincidencia consonante primero, luego asonante
      let matched = null;
      for (const [letter, info] of stanzaRhymeMap.entries()) {
        if (info.consonant === tail.consonant) {
          matched = { letter, type: 'consonante' };
          break;
        }
      }
      if (!matched && tail.assonant.length >= 2) {
        for (const [letter, info] of stanzaRhymeMap.entries()) {
          if (info.assonant === tail.assonant) {
            matched = { letter, type: 'asonante' };
            break;
          }
        }
      }
      if (matched) {
        rhymeLetter = matched.letter;
        rhymeType = matched.type;
      } else {
        rhymeLetter = String.fromCharCode(Math.min(90, nextLetterCode++));
        rhymeType = 'nueva';
        stanzaRhymeMap.set(rhymeLetter, tail);
      }
    }

    results.push({
      type: 'lyric',
      syllables: syl.metric,
      stress: syl.stress,
      sinalefas: syl.sinalefas,
      rhymeLetter,
      rhymeType
    });
  }

  const lyricLines = results.filter(r => r.type === 'lyric' && r.syllables > 0);
  const avgSyllables = lyricLines.length
    ? Math.round((lyricLines.reduce((acc, r) => acc + r.syllables, 0) / lyricLines.length) * 10) / 10
    : 0;

  return { lines: results, avgSyllables, totalLyricLines: lyricLines.length };
}
