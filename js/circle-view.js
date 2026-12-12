// ============================================================================
// js/circle-view.js
// Sección "Círculo de Quintas": círculo interactivo (SVG), tonalidad
// seleccionada (armadura, escala, acordes diatónicos, vecinos, progresiones y
// capotraste), tarjetas teóricas de una idea y práctica con preguntas.
// ============================================================================

import { audioEngine } from './audio-engine.js';
import { renderChordSVG, getChordData } from './chords-db.js';
import {
  CIRCLE_MAJORS,
  ENHARMONIC_MAJORS,
  SHARP_MNEMONIC,
  FLAT_MNEMONIC,
  majorScale,
  keySignature,
  relativeMinor,
  diatonicChords,
  neighbors,
  noteEs,
  triadMidis,
  sharpEquivalent,
  PROGRESSIONS,
  progressionChords,
  GUITAR_FRIENDLY,
  bestCapoShape,
  makeCircleQuestion,
  keyFromSignature,
  signatureTrick,
  scaleArc,
  tritoneKey,
  circleIndex,
  DRAW_STEPS
} from './circle-of-fifths.js';

export const CIRCLE_SOURCE = {
  title: 'Escalas, armaduras y tonalidades. El ciclo de quintas',
  author: 'Pablo Fernández-Cid',
  year: 2011,
  url: 'https://cicloquintas.es'
};

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const accLabel = n => String(n).replace(/#/g, '♯').replace(/b$/, '♭').replace(/b(m|dim)/, '♭$1');
const chordLabel = ch => accLabel(ch).replace(/dim$/, '°');

/** Tarjetas teóricas (una idea cada una, ≤ 60 palabras). */
export const CIRCLE_THEORY_CARDS = [
  { title: '¿Qué es el círculo de quintas?', body: 'Es un mapa de las 12 tonalidades. Al avanzar en sentido horario cada tonalidad está una quinta justa (7 semitonos) más arriba: Do → Sol → Re → La… Después de 12 pasos vuelves a Do. Sirve para saber armaduras, acordes que combinan y hacia dónde modular.' },
  { title: 'Cómo se construye', body: 'Desde Do cuenta cinco notas hacia arriba: Do-Re-Mi-Fa-Sol. Sol es la siguiente tonalidad. Desde Sol: Sol-La-Si-Do-Re. Así sigues en sentido horario. En sentido antihorario bajas una quinta (o subes una cuarta): Do → Fa → Si♭ → Mi♭…' },
  { title: 'Armaduras: sostenidos', body: 'Cada paso horario agrega un sostenido, siempre en el mismo orden: Fa – Do – Sol – Re – La – Mi – Si. Truco: el último sostenido está medio tono debajo de la tónica. Si la armadura tiene Fa# y Do#, el último es Do#: la tonalidad es Re Mayor.' },
  { title: 'Armaduras: bemoles', body: 'Cada paso antihorario agrega un bemol en el orden inverso: Si – Mi – La – Re – Sol – Do – Fa. Truco: el penúltimo bemol es la tónica. Con Si♭, Mi♭ y La♭, el penúltimo es Mi♭: la tonalidad es Mi♭ Mayor. Fa Mayor (un bemol) se memoriza aparte.' },
  { title: 'Relativos menores', body: 'En el anillo interior está la relativa menor de cada tonalidad: comparte la misma armadura y las mismas notas. Se encuentra bajando tres semitonos desde la tónica mayor: Do → La menor, Sol → Mi menor, Re → Si menor.' },
  { title: 'La familia de acordes vecinos', body: 'La tonalidad elegida, su vecina de la derecha (dominante, V) y la de la izquierda (subdominante, IV), más sus tres relativas menores (vi, iii y ii), son los seis acordes principales de la tonalidad. Casi todas las canciones populares usan esa porción del círculo.' },
  { title: 'Progresiones que giran en el círculo', body: 'Moverse en sentido antihorario produce resoluciones fuertes: ii → V → I (Rem → Sol → Do). Las cadenas largas, como vi → ii → V → I, recorren el círculo paso a paso. Por eso los dominantes secundarios (Si7 antes de Mim) suenan tan naturales.' },
  { title: 'El reloj de las armaduras', body: 'Piensa el círculo como un reloj con Do a las doce. Tres sostenidos: ve a las tres en punto (La Mayor). Tres bemoles: retrocede tres horas, a las nueve (Mi♭ Mayor). Con práctica, la armadura te dice la tonalidad al instante.' },
  { title: 'Qué nota se altera en cada paso', body: 'Al avanzar en sentido horario, el nuevo sostenido cae sobre el grado IV de la tonalidad anterior (Do → Sol: Fa se vuelve Fa♯). Al avanzar en sentido antihorario, el nuevo bemol cae sobre el grado VII (Do → Fa: Si se vuelve Si♭). Por eso vecinas difieren en una sola nota.' },
  { title: 'Los 7 grados quedan juntos', body: 'Las siete notas de cualquier escala mayor ocupan siete posiciones seguidas del círculo: IV, I, V, II, VI, III y VII. Gira el círculo para poner la tónica arriba y lee sus notas en orden. Activa "Ver los 7 grados" para comprobarlo.' },
  { title: '15 armaduras, 12 tonalidades', body: 'Hay una armadura sin alteraciones, siete con sostenidos y siete con bemoles: 15 en total. Pero abajo del círculo tres pares suenan igual (Si = Do♭, Fa♯ = Sol♭, Do♯ = Re♭), así que solo existen 12 tonalidades mayores distintas.' },
  { title: 'Armaduras de las tonalidades menores', body: 'Una tonalidad menor usa la misma armadura que su relativa mayor, que está tres semitonos arriba. Do♯ menor: sube tres semitonos y llegas a Mi Mayor, así que tiene cuatro sostenidos (Fa, Do, Sol, Re).' },
  { title: 'El tritono: el opuesto del círculo', body: 'La tonalidad más alejada de cualquier otra está justo enfrente: de Do Mayor, Fa♯ Mayor. La distancia entre ambas es un tritono, la mitad exacta de la octava. Son las que menos notas comparten.' },
  { title: 'Sustituto tritonal (avanzado)', body: 'El acorde opuesto al V7 en el círculo, el ♭II7, comparte sus notas guía (la 3ª y la 7ª intercambiadas). Por eso ii – V – I puede tocarse como ii – ♭II7 – I: el bajo desciende por semitonos (Rem – Re♭7 – Do), muy usado en jazz y bolero.' },
  { title: 'Aplicación en guitarra', body: 'Las tonalidades más cómodas con acordes abiertos son Do, Sol, Re, La y Mi: están juntas en el círculo. Para otra tonalidad usa capotraste: toca las formas de una tonalidad cercana y sube el capo los trastes que falten. Ejemplo: Si♭ = formas de La con capo en el traste 1.' }
];

export class CircleOfFifthsView {
  constructor(container, { onAwardXP } = {}) {
    this.container = container;
    this.onAwardXP = onAwardXP || null;
    this.selected = 'C';
    this.showMinor = false;
    this.quiz = { question: null, answered: false, correct: 0, total: 0 };
    this.showArc = false;
    this.drawStep = null;
    this.sigTool = { type: 'sharps', count: 3 };
    this.timers = [];
  }

  stop() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }

  playChord(chord, atDelayMs = 0) {
    const run = () => {
      const ctx = audioEngine.init();
      triadMidis(chord, 3).forEach((m, k) => audioEngine.playMidi(m, 1.3, 0.34, 'nylon', ctx.currentTime + k * 0.03));
    };
    if (atDelayMs > 0) this.timers.push(setTimeout(run, atDelayMs));
    else run();
  }

  playSequence(chords, stepMs = 900) {
    this.stop();
    chords.forEach((ch, i) => this.playChord(ch, i * stepMs + 1));
  }

  // ---------------- SVG del círculo ----------------
  _wedgePath(cx, cy, r0, r1, a0, a1) {
    const p = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const [x0, y0] = p(r1, a0); const [x1, y1] = p(r1, a1);
    const [x2, y2] = p(r0, a1); const [x3, y3] = p(r0, a0);
    return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r1},${r1} 0 0 1 ${x1.toFixed(2)},${y1.toFixed(2)} L${x2.toFixed(2)},${y2.toFixed(2)} A${r0},${r0} 0 0 0 ${x3.toFixed(2)},${y3.toFixed(2)} Z`;
  }

  _renderCircleSVG() {
    const cx = 200; const cy = 200;
    const nb = neighbors(this.selected);
    const famIdx = new Set([nb.I, nb.IV, nb.V].map(n => CIRCLE_MAJORS.findIndex(k => majorScale(k).join() === majorScale(n).join())));
    const selIdx = CIRCLE_MAJORS.indexOf(this.selected);
    const step = this.drawStep !== null ? DRAW_STEPS[this.drawStep] : null;
    const revealed = step && step.reveal !== 'all' ? new Set(step.reveal) : null;
    const arc = this.showArc && !step ? new Map(scaleArc(this.selected).map(a => [a.index, a.degree])) : null;
    const tritoneIdx = this.showArc && !step ? circleIndex(tritoneKey(this.selected)) : -1;
    const parts = [];
    CIRCLE_MAJORS.forEach((key, i) => {
      const a0 = ((i * 30) - 105) * Math.PI / 180;
      const a1 = ((i * 30) - 75) * Math.PI / 180;
      const mid = (a0 + a1) / 2;
      const sig = keySignature(key);
      const minor = relativeMinor(key);
      const isSel = i === selIdx;
      const inFam = famIdx.has(i);
      const hiddenOuter = revealed && !revealed.has(key);
      const hiddenInner = step ? !step.minors : false;
      const outerCls = step
        ? (hiddenOuter ? 'cof-hidden' : 'cof-drawn')
        : arc ? (isSel ? 'cof-sel' : arc.has(i) ? 'cof-arc' : i === tritoneIdx ? 'cof-tritone' : '')
          : isSel ? 'cof-sel' : inFam ? 'cof-fam' : '';
      const innerCls = step
        ? (hiddenInner ? 'cof-hidden' : 'cof-drawn')
        : isSel ? (this.showMinor ? 'cof-sel' : 'cof-fam') : (!arc && inFam) ? 'cof-fam' : '';
      const subTxt = arc && arc.has(i) ? arc.get(i) : i === tritoneIdx ? '⇔' : noteEs(key).replace('#', '♯').replace(/b$/, '♭');
      const showEnh = step && this.drawStep >= 2 && ENHARMONIC_MAJORS[key];
      const lx = r => (cx + r * Math.cos(mid)).toFixed(1);
      const ly = r => (cy + r * Math.sin(mid)).toFixed(1);
      const enh = ENHARMONIC_MAJORS[key] ? ` / ${noteEs(ENHARMONIC_MAJORS[key])}` : '';
      const sigTxt = sig.count ? `${sig.count}${sig.type === 'sharps' ? '♯' : '♭'}` : '–';
      parts.push(`
        <g class="cof-wedge cof-major ${outerCls}" role="button" tabindex="0" data-cof-key="${esc(key)}" data-cof-minor="0"
           aria-label="${esc(`${noteEs(key)} Mayor${enh}, ${sig.count ? `${sig.count} ${sig.type === 'sharps' ? 'sostenidos' : 'bemoles'}` : 'sin alteraciones'}`)}">
          <path d="${this._wedgePath(cx, cy, 122, 188, a0, a1)}"></path>
          <text x="${lx(162)}" y="${ly(162)}" class="cof-txt-major">${esc(accLabel(key))}</text>
          <text x="${lx(141)}" y="${ly(141)}" class="cof-txt-sub ${arc && arc.has(i) ? 'cof-txt-degree' : ''}">${esc(showEnh ? `= ${accLabel(ENHARMONIC_MAJORS[key])}` : subTxt)}</text>
          <text x="${lx(198)}" y="${ly(198)}" class="cof-txt-sig">${esc(sigTxt)}</text>
        </g>
        <g class="cof-wedge cof-minor ${innerCls}" role="button" tabindex="0" data-cof-key="${esc(key)}" data-cof-minor="1"
           aria-label="${esc(`${noteEs(minor.slice(0, -1))} menor, relativa de ${noteEs(key)} Mayor`)}">
          <path d="${this._wedgePath(cx, cy, 72, 120, a0, a1)}"></path>
          <text x="${lx(96)}" y="${ly(96)}" class="cof-txt-minor">${esc(accLabel(minor))}</text>
        </g>`);
    });
    const sel = this.showMinor ? relativeMinor(this.selected) : this.selected;
    const sig = keySignature(this.selected);
    return `
      <svg viewBox="-12 -12 424 424" class="cof-svg" role="group" aria-label="Círculo de quintas interactivo">
        ${parts.join('')}
        <circle cx="${cx}" cy="${cy}" r="68" class="cof-center"></circle>
        <text x="${cx}" y="${cy - 8}" class="cof-center-key">${esc(chordLabel(sel))}</text>
        <text x="${cx}" y="${cy + 16}" class="cof-center-sub">${esc(sig.count ? `${sig.count} ${sig.type === 'sharps' ? '♯' : '♭'}` : 'sin alteraciones')}</text>
        <text x="${cx}" y="${cy + 34}" class="cof-center-sub">${this.showMinor ? 'menor' : 'Mayor'}</text>
      </svg>`;
  }

  // ---------------- Panel de la tonalidad ----------------
  _renderKeyPanel() {
    const key = this.selected;
    const sig = keySignature(key);
    const chords = diatonicChords(key);
    const nb = neighbors(key);
    const minor = relativeMinor(key);
    const capo = bestCapoShape(key);
    const sigText = sig.count
      ? `${sig.count} ${sig.type === 'sharps' ? 'sostenido(s)' : 'bemol(es)'}: ${sig.accidentals.map(n => noteEs(n)).join(', ')}`
      : 'Sin sostenidos ni bemoles';
    const famChords = [nb.I, nb.IV, nb.V, nb.vi, nb.ii, nb.iii];
    const diagram = ch => {
      const eq = sharpEquivalent(ch);
      return getChordData(eq) ? `<div class="cof-diagram">${renderChordSVG(eq, { width: 92, showBasses: false })}</div>` : '';
    };
    return `
      <div class="duo-card cof-panel">
        <div class="cof-panel-head">
          <div>
            <span class="badge-vivid badge-purple">Tonalidad seleccionada</span>
            <h2>${esc(noteEs(key))} Mayor <small>(${esc(accLabel(key))})</small> · relativa: ${esc(noteEs(minor.slice(0, -1)))} menor <small>(${esc(accLabel(minor))})</small></h2>
          </div>
          <label class="drill-toggle"><input type="checkbox" id="cof-minor-toggle" ${this.showMinor ? 'checked' : ''}> Ver como menor</label>
        </div>
        <p><strong>Armadura:</strong> ${esc(sigText)}.
          <small class="muted-hint">${sig.type === 'flats' ? `Orden de bemoles: ${FLAT_MNEMONIC}` : `Orden de sostenidos: ${SHARP_MNEMONIC}`}</small></p>
        <p><strong>Escala:</strong> ${majorScale(key).map(n => esc(noteEs(n))).join(' · ')}</p>
        <p><strong>Tonalidad más alejada (a un tritono):</strong> ${esc(noteEs(tritoneKey(key)))} Mayor.
          <label class="drill-toggle cof-inline-toggle"><input type="checkbox" id="cof-arc-toggle" ${this.showArc ? 'checked' : ''}> Ver los 7 grados en el círculo</label></p>

        <h3>Acordes de la tonalidad</h3>
        <div class="cof-chord-row">
          ${chords.map(c => `
            <button class="cof-chord-btn ${famChords.includes(c.chord) ? 'cof-chord-fam' : ''}" data-cof-chord="${esc(c.chord)}" title="${esc(c.fn)}">
              <span class="cof-degree">${esc(c.degree)}</span>
              <strong>${esc(chordLabel(c.chord))}</strong>
              <small>${esc(noteEs(c.root))}${c.quality === 'm' ? ' m' : c.quality === 'dim' ? ' dim' : ''}</small>
            </button>`).join('')}
        </div>
        <p class="muted-hint">Resaltados: la familia de vecinos del círculo (I, IV, V y sus relativas vi, ii, iii). Toca un acorde para escucharlo.</p>
        <div class="cof-diagrams">${[nb.I, nb.IV, nb.V, nb.vi].map(diagram).join('')}</div>

        <h3>Progresiones en esta tonalidad</h3>
        <div class="cof-prog-row">
          ${PROGRESSIONS.map(p => `
            <button class="duo-btn btn-outline btn-sm" data-cof-prog="${esc(p.id)}" title="${esc(p.why)}">
              🔊 ${esc(p.name)}: ${progressionChords(key, p).map(c => esc(chordLabel(c))).join(' → ')}
            </button>`).join('')}
        </div>

        <h3>En la guitarra</h3>
        <p>${GUITAR_FRIENDLY.includes(key)
          ? `✅ ${esc(noteEs(key))} Mayor se toca con acordes abiertos (sin cejilla en I, IV y V).`
          : capo
            ? `🎚️ Usa las formas de <strong>${esc(noteEs(capo.shape))} Mayor</strong> con el capotraste en el <strong>traste ${capo.fret}</strong> para sonar en ${esc(noteEs(key))} Mayor sin cejilla.`
            : 'Esta tonalidad requiere cejilla o capotraste alto.'}</p>
      </div>`;
  }

  // ---------------- Armadura → tonalidad ----------------
  _renderSignatureTool() {
    const { type, count } = this.sigTool;
    const res = keyFromSignature(type, count);
    return `
      <div class="duo-card cof-tool" id="cof-sig-tool">
        <h3>🔎 ¿Qué tonalidad tiene esta armadura?</h3>
        <div class="cof-tool-row" role="group" aria-label="Tipo de alteración">
          <button class="mini-pill ${type === 'sharps' ? 'active' : ''}" data-sig-type="sharps">♯ Sostenidos</button>
          <button class="mini-pill ${type === 'flats' ? 'active' : ''}" data-sig-type="flats">♭ Bemoles</button>
        </div>
        <div class="cof-tool-row" role="group" aria-label="Número de alteraciones">
          ${[0, 1, 2, 3, 4, 5, 6, 7].map(n => `<button class="mini-pill ${n === count ? 'active' : ''}" data-sig-count="${n}">${n}</button>`).join('')}
        </div>
        <p class="cof-tool-result"><strong>${esc(noteEs(res.major))} Mayor</strong> (${esc(accLabel(res.major))}) · relativa: <strong>${esc(noteEs(res.minor.slice(0, -1)))} menor</strong> (${esc(accLabel(res.minor))})</p>
        ${res.signature.count ? `<p class="muted-hint">Alteraciones: ${res.signature.accidentals.map(n => esc(noteEs(n))).join(', ')}</p>` : ''}
        <p>💡 ${esc(signatureTrick(type, count))}</p>
        <button class="duo-btn btn-blue btn-sm" id="cof-sig-show">⭕ Ver en el círculo</button>
      </div>`;
  }

  // ---------------- Aprende a pintar el ciclo ----------------
  _renderDrawTool() {
    const i = this.drawStep;
    return `
      <div class="duo-card cof-tool" id="cof-draw-tool">
        <h3>🖌️ Aprende a dibujar el círculo</h3>
        ${i === null ? `
          <p>Basta memorizar una serie: <strong>Fa, Do, Sol, Re, La, Mi, Si</strong>. Con ella dibujas todo el círculo en cuatro pasos.</p>
          <button class="duo-btn btn-green btn-sm" data-draw-go="0">▶ Empezar</button>
        ` : `
          <p class="cof-step-title"><strong>${esc(DRAW_STEPS[i].title)}</strong></p>
          <p>${esc(DRAW_STEPS[i].text)}</p>
          <div class="cof-tool-row">
            <button class="duo-btn btn-outline btn-sm" data-draw-go="${i - 1}" ${i === 0 ? 'disabled' : ''}>← Anterior</button>
            ${i < DRAW_STEPS.length - 1
              ? `<button class="duo-btn btn-green btn-sm" data-draw-go="${i + 1}">Siguiente →</button>`
              : '<button class="duo-btn btn-green btn-sm" data-draw-go="end">✅ Terminar</button>'}
          </div>
          <p class="muted-hint">Mira el círculo: se completa en cada paso.</p>
        `}
      </div>`;
  }

  // ---------------- Práctica ----------------
  _newQuestion() {
    const q = makeCircleQuestion();
    const opts = [...q.options];
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    this.quiz.question = { ...q, options: opts };
    this.quiz.answered = false;
  }

  _renderQuiz() {
    if (!this.quiz.question) this._newQuestion();
    const q = this.quiz.question;
    const label = o => (/^[A-G]/.test(o) ? `${noteEs(o.replace(/m$/, ''))}${/m$/.test(o) ? ' menor' : ' Mayor'} (${accLabel(o)})` : o);
    return `
      <div class="duo-card cof-quiz">
        <div class="cof-panel-head">
          <h3>🎯 Practica el círculo</h3>
          <span class="badge-vivid badge-green">${this.quiz.correct}/${this.quiz.total} correctas</span>
        </div>
        <p class="cof-quiz-q">${esc(q.prompt)}</p>
        <div class="quiz-options-grid">
          ${q.options.map(o => `<button class="quiz-3d-option" data-cof-answer="${esc(o)}"><span class="opt-label-txt">${esc(label(o))}</span></button>`).join('')}
        </div>
        <p class="drill-status" id="cof-quiz-feedback" role="status"></p>
        <button class="duo-btn btn-blue btn-sm hidden" id="cof-quiz-next">Siguiente pregunta →</button>
      </div>`;
  }

  // ---------------- Render principal ----------------
  render() {
    if (!this.container) return;
    this.container.innerHTML = `
      <div class="cof-page">
        <div class="duo-card cof-hero">
          <span class="badge-vivid badge-green">⭕ Teoría musical</span>
          <h1>El círculo de quintas</h1>
          <p>El mapa de las 12 tonalidades: armaduras, relativos menores, acordes que combinan, progresiones y capotraste. Toca una tonalidad del círculo para explorarla y escucharla.</p>
        </div>
        <div class="cof-layout">
          <div class="duo-card cof-circle-card">${this._renderCircleSVG()}
            <p class="muted-hint">Exterior: tonalidades mayores y su armadura. Interior: relativas menores. Sentido horario = una quinta arriba.</p>
          </div>
          ${this._renderKeyPanel()}
        </div>
        <div class="cof-tools">
          ${this._renderDrawTool()}
          ${this._renderSignatureTool()}
        </div>
        <div class="cof-cards">
          ${CIRCLE_THEORY_CARDS.map((c, i) => `
            <article class="duo-card cof-card">
              <span class="cof-card-num">${i + 1}</span>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.body)}</p>
            </article>`).join('')}
        </div>
        ${this._renderQuiz()}
        <p class="muted-hint cof-source">Fuente principal de esta sección: «${esc(CIRCLE_SOURCE.title)}», ${esc(CIRCLE_SOURCE.author)} (${CIRCLE_SOURCE.year}), <a href="${esc(CIRCLE_SOURCE.url)}" target="_blank" rel="noopener">cicloquintas.es</a>. Su autor autoriza la libre difusión de sus apuntes; aquí se resumen con nuestras palabras.</p>
      </div>`;
    this._bind();
  }

  _select(key, minor) {
    this.drawStep = null;
    this.selected = key;
    this.showMinor = Boolean(minor);
    this.render();
    this.playChord(this.showMinor ? relativeMinor(key) : key);
    this.container.querySelector(`[data-cof-key="${CSS.escape(key)}"][data-cof-minor="${minor ? 1 : 0}"]`)?.focus();
  }

  _bind() {
    const c = this.container;
    c.querySelectorAll('[data-cof-key]').forEach(el => {
      el.addEventListener('click', () => this._select(el.dataset.cofKey, el.dataset.cofMinor === '1'));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this._select(el.dataset.cofKey, el.dataset.cofMinor === '1'); }
      });
    });
    c.querySelector('#cof-minor-toggle')?.addEventListener('change', e => { this.showMinor = e.target.checked; this.render(); });
    c.querySelector('#cof-arc-toggle')?.addEventListener('change', e => { this.showArc = e.target.checked; this.drawStep = null; this.render(); });
    c.querySelectorAll('[data-sig-type]').forEach(b => b.addEventListener('click', () => { this.sigTool.type = b.dataset.sigType; this.render(); }));
    c.querySelectorAll('[data-sig-count]').forEach(b => b.addEventListener('click', () => { this.sigTool.count = Number(b.dataset.sigCount); this.render(); }));
    c.querySelector('#cof-sig-show')?.addEventListener('click', () => {
      const { major } = keyFromSignature(this.sigTool.type, this.sigTool.count);
      this.drawStep = null;
      this._select(CIRCLE_MAJORS[circleIndex(major)], false);
      c.querySelector('.cof-circle-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    c.querySelectorAll('[data-draw-go]').forEach(b => b.addEventListener('click', () => {
      const go = b.dataset.drawGo;
      this.drawStep = go === 'end' ? null : Math.max(0, Math.min(DRAW_STEPS.length - 1, Number(go)));
      this.showArc = false;
      this.render();
      if (this.drawStep !== null) c.querySelector('.cof-circle-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
    c.querySelectorAll('[data-cof-chord]').forEach(btn => btn.addEventListener('click', () => this.playChord(btn.dataset.cofChord)));
    c.querySelectorAll('[data-cof-prog]').forEach(btn => btn.addEventListener('click', () => {
      const p = PROGRESSIONS.find(x => x.id === btn.dataset.cofProg);
      if (p) this.playSequence(progressionChords(this.selected, p));
    }));
    this._bindQuiz();
  }

  _bindQuiz() {
    const c = this.container;
    c.querySelectorAll('[data-cof-answer]').forEach(btn => btn.addEventListener('click', () => {
      if (this.quiz.answered) return;
      this.quiz.answered = true;
      this.quiz.total++;
      const q = this.quiz.question;
      const ok = btn.dataset.cofAnswer === q.answer;
      if (ok) {
        this.quiz.correct++;
        audioEngine.playSuccess();
        this.onAwardXP?.(5, 'Círculo de quintas');
      } else {
        audioEngine.playError();
      }
      c.querySelectorAll('[data-cof-answer]').forEach(b => {
        b.disabled = true;
        if (b.dataset.cofAnswer === q.answer) b.classList.add('correct');
      });
      if (!ok) btn.classList.add('wrong');
      const fb = c.querySelector('#cof-quiz-feedback');
      if (fb) fb.textContent = ok ? '✅ ¡Correcto!' : `❌ La respuesta era: ${/^[A-G]/.test(q.answer) ? `${noteEs(q.answer.replace(/m$/, ''))}${/m$/.test(q.answer) ? ' menor' : ' Mayor'}` : q.answer}. Búscala en el círculo.`;
      c.querySelector('#cof-quiz-next')?.classList.remove('hidden');
      const badge = c.querySelector('.cof-quiz .badge-vivid');
      if (badge) badge.textContent = `${this.quiz.correct}/${this.quiz.total} correctas`;
    }));
    c.querySelector('#cof-quiz-next')?.addEventListener('click', () => {
      this._newQuestion();
      const card = c.querySelector('.cof-quiz');
      if (card) {
        card.outerHTML = this._renderQuiz();
        this._bindQuiz();
      }
    });
  }
}
