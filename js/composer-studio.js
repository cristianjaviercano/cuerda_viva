// ============================================================================
// js/composer-studio.js
// Estudio Interactivo "Compositor" de CuerdaViva!:
// - Escritura de letras con notación estilo Cancionero Católico ([DO], [RE], [MIm], [SOL7])
// - Botones interactivos del Círculo Armónico para insertar acordes en el cursor
// - Sugeridor inteligente de cambios armónicos y progresiones por estilo/sección
// - Beats de ritmos con métrica (Cumbia, Porro, Vallenato, Pop, Balada, Pasillo, 6/8)
// - Reproductor en vivo (Beat + Guitarra MIDI/WebAudio) para probar melodía y armonía
// - Contador de sílabas métricas y detector de esquemas de rima en tiempo real
// - Declaración de autoría original, guardado en la app y descarga directa en PDF
// - Guía teórica integrada (Versos, Rimas, Coros, Métrica, Círculo Armónico y de Quintas)
// ============================================================================

import { audioEngine } from './audio-engine.js';
import { renderChordSVG } from './chords-db.js';
import {
  NOTES,
  NOTES_ES,
  parseSongLines,
  extractSongChords,
  getNoteColor,
  normalizeChordToAmerican
} from './music-theory.js';
import {
  COMPOSER_BEATS,
  CIRCLE_OF_FIFTHS_DATA,
  SONGWRITING_THEORY,
  COMPOSER_TEMPLATES,
  formatChordForNotation,
  getHarmonicCircleForKey,
  getStyleProgressions,
  suggestNextChords,
  analyzeLyricsMeterAndRhyme
} from './composer-db.js';
import { downloadSongAsPdf, openPrintableSongSheet } from './pdf-exporter.js';

const COMPOSITIONS_STORAGE_KEY = 'cuerdaviva_compositions_v1';
const DRAFT_STORAGE_KEY = 'cuerdaviva_composer_draft_v1';

const AVAILABLE_KEYS = [
  { val: 'C',   label: 'Do Mayor (C)' },
  { val: 'G',   label: 'Sol Mayor (G)' },
  { val: 'D',   label: 'Re Mayor (D)' },
  { val: 'A',   label: 'La Mayor (A)' },
  { val: 'E',   label: 'Mi Mayor (E)' },
  { val: 'F',   label: 'Fa Mayor (F)' },
  { val: 'A#',  label: 'Sib Mayor (Bb)' },
  { val: 'Am',  label: 'La menor (Am)' },
  { val: 'Em',  label: 'Mi menor (Em)' },
  { val: 'Dm',  label: 'Re menor (Dm)' },
  { val: 'Bm',  label: 'Si menor (Bm)' },
  { val: 'Gm',  label: 'Sol menor (Gm)' }
];

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export class ComposerStudio {
  constructor(containerEl, callbacks = {}) {
    this.container = containerEl;
    this.onAwardXP = callbacks.onAwardXP || null;
    this.onOpenChordModal = callbacks.onOpenChordModal || null;
    this.onSendToSongStudio = callbacks.onSendToSongStudio || null;
    this.onCompositionsChanged = callbacks.onCompositionsChanged || null;
    this.getAuthorDefault = callbacks.getAuthorDefault || (() => 'Estudiante Principal');
    this.getAuthHeaders = callbacks.getAuthHeaders || (() => null);

    this.activeTab = 'editor'; // 'editor' | 'library' | 'theory'
    this.showSuggestions = false;
    this.showExtraChords = false;

    this.compositions = this._loadCompositions();
    this.draft = this._loadDraft() || this._createDefaultDraft();
    this.lastSaveMessage = '';

    // Estado del reproductor de prueba (Beat + Guitarra)
    this.isPlaying = false;
    this.playMode = 'full'; // 'full' (beat + guitarra) | 'beat_only'
    this.enableBeat = true;
    this.enableGuitar = true;
    this.barsPerChord = 1;
    this.playbackInstrument = 'nylon';
    this.activeStep = -1;
    this.activeChordIdx = 0;
    this.barsOnCurrentChord = 0;
    this.timerId = null;
    this.focusedChord = 'G';
    this.tapTimes = [];
    this.statusBanner = '';
  }

  _createDefaultDraft() {
    const tpl = COMPOSER_TEMPLATES[0];
    const beat = COMPOSER_BEATS[tpl.beatId];
    return {
      id: null,
      title: tpl.title,
      author: this.getAuthorDefault(),
      key: tpl.key,
      notation: 'latin', // 'latin' ([DO]) | 'american' ([C]) | 'keyner' ([DO+])
      beatId: tpl.beatId,
      bpm: beat.bpm,
      meter: beat.meter,
      declaredOriginal: true,
      content: tpl.content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  _loadCompositions() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(COMPOSITIONS_STORAGE_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  }

  _persistCompositions() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(COMPOSITIONS_STORAGE_KEY, JSON.stringify(this.compositions));
      }
    } catch (_) {}
  }

  _loadDraft() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(DRAFT_STORAGE_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && typeof parsed.content === 'string') {
          return { ...this._createDefaultDraft(), ...parsed };
        }
      }
    } catch (_) {}
    return null;
  }

  _persistDraft() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(this.draft));
      }
    } catch (_) {}
  }

  _syncDraftFromDOM() {
    if (!this.container) return;
    const titleEl = this.container.querySelector('#cmp-title-input');
    const authorEl = this.container.querySelector('#cmp-author-input');
    const keyEl = this.container.querySelector('#cmp-key-select');
    const notationEl = this.container.querySelector('#cmp-notation-select');
    const lyricsEl = this.container.querySelector('#cmp-lyrics-textarea');
    const declEl = this.container.querySelector('#cmp-declare-check');
    const bpmEl = this.container.querySelector('#cmp-bpm-range');

    if (titleEl) this.draft.title = titleEl.value;
    if (authorEl) this.draft.author = authorEl.value;
    if (keyEl) this.draft.key = keyEl.value;
    if (notationEl) this.draft.notation = notationEl.value;
    if (lyricsEl) this.draft.content = lyricsEl.value;
    if (declEl) this.draft.declaredOriginal = Boolean(declEl.checked);
    if (bpmEl) this.draft.bpm = Number(bpmEl.value) || this.draft.bpm;
    this._persistDraft();
  }

  _notifyCompositionsChanged() {
    if (this.onCompositionsChanged) {
      const payloads = this.compositions.map(c => this.toSongStudioPayload(c));
      this.onCompositionsChanged(payloads);
    }
  }

  async _syncWithServer() {
    if (typeof fetch !== 'function' || typeof window === 'undefined' || !/^https?:/.test(window.location?.protocol || '')) {
      return;
    }
    const headers = this.getAuthHeaders();
    if (!headers) return; // perfil aún sin registrar en el servidor: se guarda solo en el dispositivo
    try {
      const res = await fetch('/api/compositions', { cache: 'no-store', headers });
      if (!res.ok) return;
      const data = await res.json();
      const remoteList = Array.isArray(data.compositions) ? data.compositions : [];

      // Fusionar local + servidor conservando la versión más reciente por updatedAt
      const mergedMap = new Map();
      for (const item of remoteList) {
        if (item?.id) mergedMap.set(item.id, item);
      }
      const localOnly = [];
      for (const item of this.compositions) {
        if (!item?.id) continue;
        const existing = mergedMap.get(item.id);
        if (!existing || String(item.updatedAt || '') > String(existing.updatedAt || '')) {
          mergedMap.set(item.id, item);
          localOnly.push(item);
        }
      }

      const merged = Array.from(mergedMap.values()).sort((a, b) =>
        String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))
      );

      this.compositions = merged;
      this._persistCompositions();
      this._notifyCompositionsChanged();
      if (this.container) this.render();

      // Subir al servidor cualquier composición que solo existía localmente
      for (const item of localOnly) {
        fetch('/api/compositions', {
          method: 'POST',
          headers,
          body: JSON.stringify(item)
        }).catch(() => {});
      }
    } catch (_) {}
  }

  init() {
    if (!this.draft.author) {
      this.draft.author = this.getAuthorDefault() || 'Estudiante Principal';
    }
    this._notifyCompositionsChanged();
    this.render();
    this._syncWithServer();
  }

  getSavedCompositions() {
    return this.compositions;
  }

  // ==================== REPRODUCTOR DE BEAT Y PRUEBA DE MELODÍA ====================
  stop() {
    this.isPlaying = false;
    this.activeStep = -1;
    this.barsOnCurrentChord = 0;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this._refreshPlaybackUI();
  }

  startPlayback(mode = 'full') {
    if (this.isPlaying && this.playMode === mode) {
      this.stop();
      return;
    }
    this.stop();
    this.playMode = mode;
    this.isPlaying = true;
    this.activeStep = 0;
    this.activeChordIdx = 0;
    this.barsOnCurrentChord = 0;
    audioEngine.init();
    this._refreshPlaybackUI();
    this._tickPlayback();
  }

  _getSongChordSequence() {
    const seq = extractSongChords(this.draft.content || '', 0);
    if (seq.length > 0) return seq;
    // Fallback al círculo armónico si aún no hay acordes escritos
    const circle = getHarmonicCircleForKey(this.draft.key, 'american');
    return circle.slice(0, 4).map(c => c.american);
  }

  _tickPlayback() {
    if (!this.isPlaying) return;
    const beat = COMPOSER_BEATS[this.draft.beatId] || COMPOSER_BEATS.beat_pop_balada;
    const seq = this._getSongChordSequence();
    const currentChord = seq[this.activeChordIdx % seq.length] || this.draft.key || 'C';
    this.focusedChord = currentChord;

    const stepCode = beat.steps[this.activeStep % beat.steps.length];
    const percLayer = beat.percussion[this.activeStep % beat.percussion.length];

    const stepSec = (60 / Math.max(45, Math.min(180, this.draft.bpm))) / beat.subdivision;

    // 1. Percusión / Beat de métrica
    if (this.enableBeat || this.playMode === 'beat_only') {
      if (percLayer) {
        audioEngine.playPercussionLayer(percLayer);
      } else if (this.activeStep % beat.subdivision === 0) {
        audioEngine.playPercussion(this.activeStep === 0 ? 'click_hi' : 'click_lo');
      }
    }

    // 2. Guitarra / Acompañamiento armónico (en modo prueba completa)
    if (this.playMode === 'full' && this.enableGuitar && stepCode && stepCode !== '-') {
      const prevInst = audioEngine.instrument;
      audioEngine.setInstrument(this.playbackInstrument);
      audioEngine.playPatternStep(stepCode, currentChord, stepSec * 1.45);
      audioEngine.setInstrument(prevInst);
    }

    this._refreshPlaybackUI();

    this.activeStep++;
    if (this.activeStep >= beat.steps.length) {
      this.activeStep = 0;
      this.barsOnCurrentChord++;
      if (this.barsOnCurrentChord >= this.barsPerChord) {
        this.barsOnCurrentChord = 0;
        this.activeChordIdx = (this.activeChordIdx + 1) % seq.length;
      }
    }

    this.timerId = setTimeout(() => this._tickPlayback(), stepSec * 1000);
  }

  _refreshPlaybackUI() {
    if (!this.container) return;
    const btnFull = this.container.querySelector('#cmp-btn-play-full');
    const btnBeat = this.container.querySelector('#cmp-btn-play-beat');
    if (btnFull) {
      const active = this.isPlaying && this.playMode === 'full';
      btnFull.textContent = active ? '⏹ Detener Prueba' : '▶ Probar Canción (Beat + Guitarra)';
      btnFull.className = active ? 'duo-btn btn-red' : 'duo-btn btn-green';
    }
    if (btnBeat) {
      const active = this.isPlaying && this.playMode === 'beat_only';
      btnBeat.textContent = active ? '⏹ Detener Beat' : '🥁 Solo Beat (Métrica)';
      btnBeat.className = active ? 'duo-btn btn-red' : 'duo-btn btn-orange';
    }

    // Resaltar pulso del compás
    const beat = COMPOSER_BEATS[this.draft.beatId] || COMPOSER_BEATS.beat_pop_balada;
    this.container.querySelectorAll('.cmp-pulse-dot').forEach(dot => {
      const idx = Number(dot.dataset.step);
      dot.classList.toggle('is-active', this.isPlaying && idx === this.activeStep);
    });

    // Resaltar acorde actual en la línea de tiempo
    this.container.querySelectorAll('.cmp-seq-pill').forEach(pill => {
      const idx = Number(pill.dataset.seqidx);
      pill.classList.toggle('is-playing', this.isPlaying && this.playMode === 'full' && idx === this.activeChordIdx);
    });

    // Actualizar diagrama del acorde que suena
    const diagBox = this.container.querySelector('#cmp-live-chord-box');
    if (diagBox && this.focusedChord) {
      const lbl = formatChordForNotation(this.focusedChord, this.draft.notation);
      diagBox.innerHTML = `
        <div class="cmp-live-chord-head">
          <strong>${escapeHTML(lbl)}</strong>
          <small>${escapeHTML(this.focusedChord)}</small>
        </div>
        ${renderChordSVG(this.focusedChord, 0, { width: 118, height: 136 })}
      `;
    }
  }

  // ==================== INSERCIÓN EN CURSOR Y EDICIÓN ====================
  _insertAtCursor(textToInsert) {
    const ta = this.container?.querySelector('#cmp-lyrics-textarea');
    if (!ta) {
      this.draft.content = (this.draft.content || '') + textToInsert;
      this._refreshPreviewOnly();
      return;
    }
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    const before = ta.value.slice(0, start);
    const after = ta.value.slice(end);
    ta.value = before + textToInsert + after;
    this.draft.content = ta.value;
    this._persistDraft();
    const nextPos = start + textToInsert.length;
    ta.focus();
    ta.setSelectionRange(nextPos, nextPos);
    this._refreshPreviewOnly();
  }

  _getLastChordBeforeCursor() {
    const ta = this.container?.querySelector('#cmp-lyrics-textarea');
    const text = ta ? ta.value.slice(0, ta.selectionStart ?? ta.value.length) : (this.draft.content || '');
    const chords = extractSongChords(text, 0);
    return chords.length ? chords[chords.length - 1] : this.draft.key;
  }

  _handleTapTempo() {
    const now = performance.now();
    this.tapTimes = this.tapTimes.filter(t => now - t < 2500);
    this.tapTimes.push(now);
    if (this.tapTimes.length >= 2) {
      let sum = 0;
      for (let i = 1; i < this.tapTimes.length; i++) {
        sum += this.tapTimes[i] - this.tapTimes[i - 1];
      }
      const avgMs = sum / (this.tapTimes.length - 1);
      const bpm = Math.max(50, Math.min(175, Math.round(60000 / avgMs)));
      this.draft.bpm = bpm;
      const rangeEl = this.container?.querySelector('#cmp-bpm-range');
      const valEl = this.container?.querySelector('#cmp-bpm-val');
      if (rangeEl) rangeEl.value = String(bpm);
      if (valEl) valEl.textContent = `${bpm} BPM`;
    }
    audioEngine.playPercussion('click_hi');
  }

  // ==================== GUARDADO Y EXPORTACIÓN ====================
  toSongStudioPayload(target) {
    const beat = COMPOSER_BEATS[target.beatId] || COMPOSER_BEATS.beat_pop_balada;
    const rhythmMap = {
      beat_cumbia: 'cumbia',
      beat_porro: 'porro_colombiano',
      beat_paseo_vallenato: 'paseo_vallenato',
      beat_merengue_vallenato: 'merengue_vallenato',
      beat_son_vallenato: 'son_vallenato',
      beat_pop_moderno: 'pop_folk',
      beat_pop_balada: 'balada_pop',
      beat_alabanza_alegre: 'pop_apagado',
      beat_pasillo_vals: 'pasillo_colombiano',
      beat_adoracion_68: 'seis_ocho'
    };
    return {
      id: target.id || `cmp_custom_${Date.now()}`,
      title: `✍️ ${target.title}`,
      author: `${target.author} (Composición Propia ©)`,
      category: beat.style === 'vallenato' || beat.style === 'cumbia' || beat.style === 'porro' || beat.style === 'pasillo' ? 'vallenato' : 'catolica',
      liturgicalType: 'Composición Propia',
      key: target.key || 'C',
      rhythmId: rhythmMap[target.beatId] || 'pop_folk',
      bpm: target.bpm || beat.bpm,
      difficulty: 1,
      featured: true,
      isUserComposition: true,
      theoryNote: `Obra original declarada por ${target.author}. Compás ${beat.meter} · ${beat.name}.`,
      progressionLoop: extractSongChords(target.content || '', 0).slice(0, 8),
      content: target.content || ''
    };
  }

  saveCurrentComposition() {
    this._syncDraftFromDOM();
    const title = (this.draft.title || '').trim() || 'Mi Composición sin Título';
    const author = (this.draft.author || '').trim() || this.getAuthorDefault();
    if (!this.draft.declaredOriginal) {
      this.statusBanner = '⚠️ Marca la casilla de Declaración de Autoría Original para registrar esta canción como tuya.';
      this.lastSaveMessage = this.statusBanner;
      this.render();
      return null;
    }

    const beat = COMPOSER_BEATS[this.draft.beatId] || COMPOSER_BEATS.beat_pop_balada;
    const now = new Date().toISOString();
    const record = {
      ...this.draft,
      id: this.draft.id || `cmp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      title,
      author,
      beatName: beat.name,
      meter: beat.meter,
      updatedAt: now,
      createdAt: this.draft.createdAt || now
    };

    const existingIdx = this.compositions.findIndex(c => c.id === record.id);
    if (existingIdx !== -1) {
      this.compositions[existingIdx] = record;
    } else {
      this.compositions.unshift(record);
    }

    this.draft = { ...record };
    this._persistCompositions();
    this._persistDraft();
    this._notifyCompositionsChanged();

    // Sincronizar también con la nube / servidor (/api/compositions) para que aparezca en todos los dispositivos
    const authHeaders = this.getAuthHeaders();
    if (authHeaders && typeof fetch === 'function' && typeof window !== 'undefined' && /^https?:/.test(window.location?.protocol || '')) {
      fetch('/api/compositions', {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify(record)
      })
        .then(r => r.ok ? r.json() : null)
        .then(resData => {
          if (resData?.storage === 'cloud') {
            this.statusBanner = `☁️ ¡"${title}" guardada en la nube! Ya está en tu perfil: ábrelo en otro dispositivo con tu código de sincronización (Bitácora → Mis dispositivos).`;
            this.lastSaveMessage = `☁️ Sincronizada en la nube (${now.slice(11, 16)}) · Visible en todos los dispositivos.`;
            this._refreshStatusBanner();
            const inline = this.container?.querySelector('#cmp-inline-save-msg');
            if (inline) inline.textContent = this.lastSaveMessage;
          }
        })
        .catch(() => {});
    }

    audioEngine.playSuccess();
    if (this.onAwardXP) {
      this.onAwardXP(20, `Composición guardada: "${title}"`);
    }
    this.statusBanner = `✅ ¡Canción "${title}" guardada en Mis Composiciones (${this.compositions.length}) y sincronizando con todos tus dispositivos!`;
    this.lastSaveMessage = `✅ Guardada (${now.slice(11, 16)}) · Sincronizando con la nube...`;
    this.render();
    return record;
  }

  deleteComposition(id) {
    this.compositions = this.compositions.filter(c => c.id !== id);
    if (this.draft.id === id) {
      this.draft.id = null;
      this._persistDraft();
    }
    this._persistCompositions();
    this._notifyCompositionsChanged();
    const authHeaders = this.getAuthHeaders();
    if (authHeaders && typeof fetch === 'function' && typeof window !== 'undefined' && /^https?:/.test(window.location?.protocol || '')) {
      fetch(`/api/compositions/${encodeURIComponent(id)}`, { method: 'DELETE', headers: authHeaders }).catch(() => {});
    }
    this.render();
  }

  loadCompositionIntoEditor(id) {
    const found = this.compositions.find(c => c.id === id);
    if (!found) return;
    this.stop();
    this.draft = { ...found };
    this._persistDraft();
    this.activeTab = 'editor';
    this.statusBanner = `✏️ Editando tu composición "${found.title}".`;
    this.lastSaveMessage = '';
    this.render();
  }

  exportBackupJSON() {
    const payload = {
      app: 'CuerdaViva!',
      exportedAt: new Date().toISOString(),
      compositions: this.compositions
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cuerdaviva_composiciones_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    this.statusBanner = `⬇️ Respaldo descargado con ${this.compositions.length} composición(es).`;
    this._refreshStatusBanner();
  }

  importBackupJSON(jsonText) {
    try {
      const parsed = JSON.parse(jsonText);
      const list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.compositions) ? parsed.compositions : []);
      if (!list.length) {
        this.statusBanner = '⚠️ El archivo no contiene composiciones válidas.';
        this.render();
        return;
      }
      let added = 0;
      for (const item of list) {
        if (!item || typeof item !== 'object') continue;
        const id = item.id || `cmp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
        const idx = this.compositions.findIndex(c => c.id === id);
        const normalized = { ...this._createDefaultDraft(), ...item, id };
        if (idx === -1) {
          this.compositions.unshift(normalized);
          added++;
        } else {
          this.compositions[idx] = normalized;
        }
      }
      this._persistCompositions();
      this._notifyCompositionsChanged();
      this.statusBanner = `✅ Respaldo importado con éxito (${added} nueva(s), total ${this.compositions.length}).`;
      this.render();
    } catch (_) {
      this.statusBanner = '⚠️ No se pudo leer el archivo JSON. Verifica que sea un respaldo válido de CuerdaViva!';
      this.render();
    }
  }

  exportPdf(songObj = null) {
    if (!songObj) this._syncDraftFromDOM();
    const target = songObj || {
      ...this.draft,
      beatName: (COMPOSER_BEATS[this.draft.beatId] || COMPOSER_BEATS.beat_pop_balada).name
    };
    downloadSongAsPdf(target);
    audioEngine.playSuccess();
    if (this.onAwardXP) {
      this.onAwardXP(10, `PDF descargado: "${target.title}"`);
    }
    this.statusBanner = `📄 PDF generado y descargado para "${target.title}".`;
    this._refreshStatusBanner();
  }

  openPrintable(songObj = null) {
    if (!songObj) this._syncDraftFromDOM();
    const target = songObj || {
      ...this.draft,
      beatName: (COMPOSER_BEATS[this.draft.beatId] || COMPOSER_BEATS.beat_pop_balada).name
    };
    openPrintableSongSheet(target);
  }

  sendToSongStudio(songObj = null) {
    const target = songObj || this.saveCurrentComposition();
    if (!target || !this.onSendToSongStudio) return;
    const songPayload = this.toSongStudioPayload(target);
    this.stop();
    this.onSendToSongStudio(songPayload);
  }

  // ==================== RENDERIZADO PRINCIPAL ====================
  render() {
    if (!this.container) return;

    this.container.innerHTML = `
      <div class="composer-wrap">
        <!-- Encabezado del Estudio Compositor -->
        <div class="composer-hero-card">
          <div class="composer-hero-left">
            <span class="badge-vivid badge-purple">✍️ Estudio de Composición Musical</span>
            <h2>Compositor CuerdaViva!</h2>
            <p>Escribe tus letras con acordes <code>[DO]</code> estilo Cancionero Católico, arma progresiones con el círculo armónico, prueba tu melodía sobre beats reales y descarga tu obra en PDF con declaración de autoría.</p>
          </div>
          <div class="composer-subtabs">
            <button class="duo-btn ${this.activeTab === 'editor' ? 'btn-green' : 'btn-outline'}" data-cmptab="editor">
              ✍️ Estudio Compositor
            </button>
            <button class="duo-btn ${this.activeTab === 'library' ? 'btn-blue' : 'btn-outline'}" data-cmptab="library">
              📚 Mis Composiciones (${this.compositions.length})
            </button>
            <button class="duo-btn ${this.activeTab === 'theory' ? 'btn-purple' : 'btn-outline'}" data-cmptab="theory">
              📖 Teoría de Composición
            </button>
          </div>
        </div>

        <div id="cmp-status-banner" class="cmp-status-banner ${this.statusBanner ? '' : 'hidden'}">
          ${escapeHTML(this.statusBanner)}
        </div>

        ${this.activeTab === 'editor' ? this._renderEditorTab() : ''}
        ${this.activeTab === 'library' ? this._renderLibraryTab() : ''}
        ${this.activeTab === 'theory' ? this._renderTheoryTab() : ''}
      </div>
    `;

    this._bindEvents();
  }

  _refreshStatusBanner() {
    const el = this.container?.querySelector('#cmp-status-banner');
    if (!el) return;
    if (this.statusBanner) {
      el.textContent = this.statusBanner;
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  }

  _renderEditorTab() {
    const beat = COMPOSER_BEATS[this.draft.beatId] || COMPOSER_BEATS.beat_pop_balada;
    const circle = getHarmonicCircleForKey(this.draft.key, this.draft.notation);
    const primaryChords = circle.filter(c => c.primary);
    const extraChords = circle.filter(c => !c.primary);
    const seq = this._getSongChordSequence();
    const lastChord = this._getLastChordBeforeCursor();
    const smartNext = suggestNextChords(lastChord, this.draft.key, this.draft.notation);
    const styleProgs = getStyleProgressions(this.draft.key, beat.style, this.draft.notation);

    return `
      <!-- 1. METADATOS, BEAT DE RITMO Y DECLARACIÓN DE AUTORÍA -->
      <div class="duo-card composer-meta-card">
        <div class="cmp-meta-grid">
          <div class="cmp-field">
            <label for="cmp-title-input">🎵 Título de tu Canción</label>
            <input type="text" id="cmp-title-input" class="duo-input" value="${escapeHTML(this.draft.title)}" placeholder="Ej: Luz en Mi Camino" />
          </div>
          <div class="cmp-field">
            <label for="cmp-author-input">👤 Autor / Compositor</label>
            <input type="text" id="cmp-author-input" class="duo-input" value="${escapeHTML(this.draft.author)}" placeholder="Tu nombre artístico o personal" />
          </div>
          <div class="cmp-field">
            <label for="cmp-key-select">🎼 Tonalidad (Círculo Armónico)</label>
            <select id="cmp-key-select" class="duo-select full-w">
              ${AVAILABLE_KEYS.map(k => `<option value="${k.val}" ${this.draft.key === k.val ? 'selected' : ''}>${k.label}</option>`).join('')}
            </select>
          </div>
          <div class="cmp-field">
            <label for="cmp-notation-select">🏷️ Notación de Acordes</label>
            <select id="cmp-notation-select" class="duo-select full-w">
              <option value="latin" ${this.draft.notation === 'latin' ? 'selected' : ''}>[DO] · [RE] · [MIm] (Cancionero Católico)</option>
              <option value="american" ${this.draft.notation === 'american' ? 'selected' : ''}>[C] · [D] · [Em] (Cifrado Americano)</option>
              <option value="keyner" ${this.draft.notation === 'keyner' ? 'selected' : ''}>[DO+] · [LA-] · [5ª DO] (cifrado + / - / 5ª)</option>
            </select>
          </div>
        </div>

        <!-- Selector Visual de Beats de Ritmos -->
        <div class="cmp-beats-section">
          <div class="cmp-beats-head">
            <strong>🥁 Elige un Beat de Ritmo y Métrica (${escapeHTML(beat.meter)} · ${this.draft.bpm} BPM):</strong>
            <div class="cmp-quick-tpl-row">
              <select id="cmp-template-select" class="duo-select">
                <option value="">📋 Cargar Plantilla de Ejemplo...</option>
                ${COMPOSER_TEMPLATES.map(t => `<option value="${t.id}">${escapeHTML(t.name)}</option>`).join('')}
              </select>
              <button class="duo-btn btn-outline btn-sm" id="cmp-btn-new-blank">📄 En Blanco</button>
            </div>
          </div>
          <div class="cmp-beat-pills">
            ${Object.values(COMPOSER_BEATS).map(b => `
              <button class="cmp-beat-chip ${this.draft.beatId === b.id ? 'active' : ''}" data-beatid="${b.id}" title="${escapeHTML(b.description)}">
                <span>${b.emoji}</span>
                <span>${escapeHTML(b.shortName)}</span>
                <small>${b.meter}</small>
              </button>
            `).join('')}
          </div>
          <div class="cmp-beat-tip">
            💡 <strong>Guía de métrica (${escapeHTML(beat.shortName)}):</strong> ${escapeHTML(beat.meterTip)}
          </div>
        </div>

        <!-- Declaración de Autoría Original -->
        <label class="cmp-authorship-box">
          <input type="checkbox" id="cmp-declare-check" ${this.draft.declaredOriginal ? 'checked' : ''} />
          <div>
            <strong>© Declaración de Autoría Original:</strong>
            <span>Declaro que esta canción (letra, estructura y progresión armónica) es de mi autoría original como <strong>${escapeHTML(this.draft.author || 'Compositor')}</strong>. Este sello quedará registrado al guardar en la app y al exportar a PDF.</span>
          </div>
        </label>
      </div>

      <!-- 2. ESTUDIO DE PRUEBA EN VIVO (BEATS + GUITARRA + PULSO VISUAL) -->
      <div class="duo-card composer-player-card">
        <div class="cmp-player-controls">
          <button class="duo-btn ${this.isPlaying && this.playMode === 'full' ? 'btn-red' : 'btn-green'}" id="cmp-btn-play-full">
            ${this.isPlaying && this.playMode === 'full' ? '⏹ Detener Prueba' : '▶ Probar Canción (Beat + Guitarra)'}
          </button>
          <button class="duo-btn ${this.isPlaying && this.playMode === 'beat_only' ? 'btn-red' : 'btn-orange'}" id="cmp-btn-play-beat">
            ${this.isPlaying && this.playMode === 'beat_only' ? '⏹ Detener Beat' : '🥁 Solo Beat (Métrica)'}
          </button>

          <div class="cmp-bpm-box">
            <label for="cmp-bpm-range">Tempo: <strong id="cmp-bpm-val">${this.draft.bpm} BPM</strong></label>
            <input type="range" id="cmp-bpm-range" class="duo-range" min="50" max="165" value="${this.draft.bpm}" />
          </div>
          <button class="duo-btn btn-outline btn-sm" id="cmp-btn-tap" title="Marca el pulso con clics para detectar el BPM">👆 Tap Tempo</button>

          <div class="cmp-toggles-row">
            <label class="cmp-mini-toggle"><input type="checkbox" id="cmp-chk-beat" ${this.enableBeat ? 'checked' : ''} /> 🥁 Beat</label>
            <label class="cmp-mini-toggle"><input type="checkbox" id="cmp-chk-guitar" ${this.enableGuitar ? 'checked' : ''} /> 🎸 Guitarra</label>
            <select id="cmp-bars-select" class="duo-select cmp-sm-select" title="Compases por acorde">
              <option value="1" ${this.barsPerChord === 1 ? 'selected' : ''}>1 compás/acorde</option>
              <option value="2" ${this.barsPerChord === 2 ? 'selected' : ''}>2 compases/acorde</option>
            </select>
            <select id="cmp-inst-select" class="duo-select cmp-sm-select" title="Timbre de acompañamiento">
              <option value="nylon" ${this.playbackInstrument === 'nylon' ? 'selected' : ''}>🎸 Guitarra Nylon</option>
              <option value="requinto" ${this.playbackInstrument === 'requinto' ? 'selected' : ''}>✨ Requinto</option>
              <option value="accordion" ${this.playbackInstrument === 'accordion' ? 'selected' : ''}>🪗 Acordeón</option>
            </select>
          </div>
        </div>

        <!-- Metrónomo visual de tiempos + Secuencia de acordes extraída -->
        <div class="cmp-pulse-strip">
          <div class="cmp-pulse-dots">
            ${beat.counts.map((cnt, idx) => `
              <span class="cmp-pulse-dot ${idx % beat.subdivision === 0 ? 'is-downbeat' : ''}" data-step="${idx}">${escapeHTML(cnt)}</span>
            `).join('')}
          </div>
          <div class="cmp-seq-track" id="cmp-seq-track">
            ${this._renderSequencePillsHtml(seq)}
          </div>
        </div>
      </div>

      <!-- 3. BARRA DEL CÍRCULO ARMÓNICO + INSERCIÓN DE ACORDES Y SUGERIDOR -->
      <div class="duo-card composer-chords-toolbar">
        <div class="cmp-toolbar-head">
          <div>
            <strong>🎡 Círculo Armónico de ${escapeHTML(formatChordForNotation(this.draft.key, this.draft.notation))} — Haz clic para escuchar e insertar <code>[ACORDE]</code> en el cursor:</strong>
          </div>
          <div class="cmp-toolbar-actions">
            <button class="duo-btn btn-purple btn-sm" id="cmp-btn-toggle-suggest">
              ✨ ${this.showSuggestions ? 'Ocultar Sugerencias' : 'Sugerir Cambios Armónicos'}
            </button>
            <button class="duo-btn btn-outline btn-sm" id="cmp-btn-toggle-extra">
              ${this.showExtraChords ? 'Ocultar Dominantes Sec.' : '+ Dominantes Sec. / Color'}
            </button>
          </div>
        </div>

        <div class="cmp-chord-btn-row">
          ${primaryChords.map(c => `
            <button class="cmp-chord-insert-btn"
              data-insertchord="${escapeHTML(c.display)}"
              data-american="${escapeHTML(c.american)}"
              style="background:${c.color.bg};border-color:${c.color.border};color:${c.color.text};"
              title="${escapeHTML(c.degree)} — ${escapeHTML(c.role)}">
              <span class="cmp-ch-deg">${escapeHTML(c.degree)}</span>
              <strong>[${escapeHTML(c.display)}]</strong>
            </button>
          `).join('')}
        </div>

        ${this.showExtraChords ? `
          <div class="cmp-chord-btn-row cmp-extra-row">
            ${extraChords.map(c => `
              <button class="cmp-chord-insert-btn cmp-chord-sec"
                data-insertchord="${escapeHTML(c.display)}"
                data-american="${escapeHTML(c.american)}"
                title="${escapeHTML(c.degree)} — ${escapeHTML(c.role)}">
                <span class="cmp-ch-deg">${escapeHTML(c.degree)}</span>
                <strong>[${escapeHTML(c.display)}]</strong>
                <small>${escapeHTML(c.role)}</small>
              </button>
            `).join('')}
          </div>
        ` : ''}

        <!-- Botones rápidos de estructura de canción -->
        <div class="cmp-sections-row">
          <span class="cmp-sec-lbl">Estructura:</span>
          ${['INTRO', 'VERSO 1', 'PRE-CORO', 'CORO', 'VERSO 2', 'PUENTE', 'OUTRO'].map(sec => `
            <button class="cmp-sec-pill" data-insertsec="${sec}">+ ${sec}</button>
          `).join('')}
        </div>

        <!-- Panel Desplegable: Sugeridor Inteligente de Cambios y Progresiones -->
        ${this.showSuggestions ? `
          <div class="cmp-suggest-drawer">
            <div class="cmp-suggest-col">
              <h4>✨ Siguiente cambio recomendado desde <code>[${escapeHTML(smartNext.fromChord)}]</code> (${escapeHTML(smartNext.fromDegree)}):</h4>
              <div class="cmp-suggest-cards">
                ${smartNext.suggestions.map(s => `
                  <div class="cmp-suggest-item">
                    <div>
                      <span class="badge-vivid" style="background:${s.color.bg};color:${s.color.text};">[${escapeHTML(s.display)}] (${escapeHTML(s.degree)})</span>
                      <p>${escapeHTML(s.reason)}</p>
                    </div>
                    <div class="cmp-suggest-btns">
                      <button class="duo-btn btn-outline btn-sm" data-audition="${escapeHTML(s.american)}">🔊</button>
                      <button class="duo-btn btn-green btn-sm" data-insertchord="${escapeHTML(s.display)}" data-american="${escapeHTML(s.american)}">+ Insertar</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="cmp-suggest-col">
              <h4>🎼 Progresiones armónicas recomendadas para ${escapeHTML(beat.shortName)}:</h4>
              <div class="cmp-prog-list">
                ${styleProgs.map((p, idx) => `
                  <div class="cmp-prog-item">
                    <div>
                      <small class="cmp-prog-sec">${escapeHTML(p.section)}</small>
                      <strong>${escapeHTML(p.label)}</strong>
                      <div class="cmp-prog-chords">${p.displayChords.map(dc => `<code>[${escapeHTML(dc)}]</code>`).join(' → ')}</div>
                      <small class="muted-hint">${escapeHTML(p.tip)}</small>
                    </div>
                    <div class="cmp-suggest-btns">
                      <button class="duo-btn btn-outline btn-sm" data-auditionprog="${idx}">🔊 Oír</button>
                      <button class="duo-btn btn-blue btn-sm" data-insertprog="${idx}">+ Insertar</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </div>

      <!-- 4. ÁREA PRINCIPAL: EDITOR DE LETRA + VISTA PREVIA CON MÉTRICA Y RIMAS -->
      <div class="composer-workspace-grid">
        <div class="duo-card cmp-editor-pane">
          <div class="cmp-pane-head">
            <h3>📝 Letra y Acordes (Formato <code>[DO]palabra</code>)</h3>
            <small class="muted-hint">Coloca el cursor donde quieres el cambio y presiona un botón de acorde arriba.</small>
          </div>
          <textarea id="cmp-lyrics-textarea" class="cmp-textarea" rows="16" spellcheck="true" placeholder="VERSO 1&#10;[DO]Escribe aquí tu primer [SOL]verso...">${escapeHTML(this.draft.content)}</textarea>
          <div class="cmp-export-bar">
            <button class="duo-btn btn-green" id="cmp-btn-save">💾 Guardar en la App</button>
            <button class="duo-btn btn-purple" id="cmp-btn-pdf">📄 Descargar PDF</button>
            <button class="duo-btn btn-outline" id="cmp-btn-print">🖨️ PDF con Diagramas</button>
            <button class="duo-btn btn-blue" id="cmp-btn-send-studio">🎶 Probar en Canciones</button>
          </div>
          ${this.lastSaveMessage ? `
            <div class="cmp-status-banner" style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span id="cmp-inline-save-msg">${escapeHTML(this.lastSaveMessage)}</span>
              <button class="duo-btn btn-blue btn-sm" data-cmptab="library">📚 Ver Mis Composiciones (${this.compositions.length})</button>
            </div>
          ` : ''}
        </div>

        <div class="duo-card cmp-preview-pane">
          <div class="cmp-pane-head">
            <h3>👀 Vista Previa + Métrica de Sílabas &amp; Rimas</h3>
            <div id="cmp-metrics-summary" class="cmp-metrics-badges"></div>
          </div>
          <div class="cmp-preview-split">
            <div id="cmp-live-preview" class="cmp-live-preview"></div>
            <div class="cmp-live-chord-sidebar">
              <div id="cmp-live-chord-box" class="cmp-live-chord-box"></div>
              <small class="muted-hint">Toca cualquier acorde en la vista previa para escucharlo y ver su posición.</small>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  _renderSequencePillsHtml(seq) {
    if (!seq.length) return '<span class="muted-hint">Inserta acordes con [DO] para ver tu línea de tiempo.</span>';
    return seq.map((ch, idx) => {
      const col = getNoteColor(ch);
      const lbl = formatChordForNotation(ch, this.draft.notation);
      return `<button class="cmp-seq-pill" data-seqidx="${idx}" data-audition="${escapeHTML(ch)}" style="border-color:${col.bg};color:${col.border};">${escapeHTML(lbl)}</button>`;
    }).join('<span class="cmp-seq-arrow">→</span>');
  }

  _refreshPreviewOnly() {
    if (!this.container) return;
    const previewEl = this.container.querySelector('#cmp-live-preview');
    const summaryEl = this.container.querySelector('#cmp-metrics-summary');
    const seqTrack = this.container.querySelector('#cmp-seq-track');

    const parsed = parseSongLines(this.draft.content || '', 0);
    const analysis = analyzeLyricsMeterAndRhyme(this.draft.content || '');
    const seq = this._getSongChordSequence();

    if (seqTrack) {
      seqTrack.innerHTML = this._renderSequencePillsHtml(seq);
      seqTrack.querySelectorAll('[data-audition]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ch = btn.dataset.audition;
          this.focusedChord = ch;
          audioEngine.strumChord(ch, 'down', 0);
          this._refreshPlaybackUI();
        });
      });
    }

    if (summaryEl) {
      const uniqueCount = new Set(seq).size;
      summaryEl.innerHTML = `
        <span class="badge-vivid badge-blue">📏 Prom: ${analysis.avgSyllables || 0} síl/verso</span>
        <span class="badge-vivid badge-green">🎸 ${uniqueCount} acordes</span>
        <span class="badge-vivid badge-orange">📝 ${analysis.totalLyricLines} versos</span>
      `;
    }

    if (previewEl) {
      previewEl.innerHTML = parsed.map((line, idx) => {
        const meta = analysis.lines[idx] || {};
        if (line.type === 'empty') return '<div class="cmp-pv-gap"></div>';
        if (line.type === 'header') {
          return `<div class="cmp-pv-header">${escapeHTML(line.text)}</div>`;
        }
        const segsHtml = line.segments.map(seg => {
          const ch = seg.chord;
          const col = ch ? getNoteColor(ch) : null;
          const chLbl = ch ? formatChordForNotation(ch, this.draft.notation) : '';
          return `
            <span class="cmp-pv-seg">
              ${ch
                ? `<button class="cmp-pv-chord" data-audition="${escapeHTML(ch)}" style="background:${col.bg};color:${col.text};">${escapeHTML(chLbl)}</button>`
                : '<span class="cmp-pv-chord-empty">&nbsp;</span>'}
              <span class="cmp-pv-lyric">${escapeHTML(seg.lyric || ' ')}</span>
            </span>
          `;
        }).join('');

        const rhymeBadge = meta.rhymeLetter
          ? `<span class="cmp-rhyme-tag rhyme-${meta.rhymeType}" title="Rima ${meta.rhymeType}">${meta.rhymeLetter}</span>`
          : '';
        const sylBadge = meta.syllables
          ? `<span class="cmp-syl-tag" title="Sílabas métricas (${meta.stress})">${meta.syllables} síl.</span>`
          : '';

        return `
          <div class="cmp-pv-line">
            <div class="cmp-pv-segs">${segsHtml}</div>
            <div class="cmp-pv-meta">${sylBadge}${rhymeBadge}</div>
          </div>
        `;
      }).join('');

      previewEl.querySelectorAll('[data-audition]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ch = btn.dataset.audition;
          this.focusedChord = ch;
          audioEngine.strumChord(ch, 'down', 0);
          this._refreshPlaybackUI();
        });
      });
    }

    if (seq.length && !this.isPlaying) {
      this.focusedChord = seq[0];
      this._refreshPlaybackUI();
    }
  }

  _renderLibraryTab() {
    const backupBar = `
      <div class="duo-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
        <div>
          <strong>☁️ Respaldo de Mis Composiciones (${this.compositions.length})</strong>
          <small class="muted-hint" style="display:block;">Se guardan en este dispositivo y, de forma privada, en tu perfil del servidor (solo tú puedes verlas). También puedes exportar/importar tu respaldo .json para llevarlas a otro equipo o celular.</small>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="duo-btn btn-green btn-sm" id="cmp-btn-sync-cloud">🔄 Sincronizar Nube</button>
          ${this.compositions.length ? '<button class="duo-btn btn-outline btn-sm" id="cmp-btn-export-json">⬇️ Respaldar (.json)</button>' : ''}
          <label class="duo-btn btn-blue btn-sm" style="cursor:pointer;">
            ⬆️ Importar (.json)
            <input type="file" id="cmp-input-import-json" accept="application/json,.json" style="display:none;" />
          </label>
        </div>
      </div>
    `;

    if (!this.compositions.length) {
      return `
        ${backupBar}
        <div class="duo-card cmp-empty-lib">
          <div style="font-size:3rem;">✍️</div>
          <h3>Aún no has guardado composiciones propias</h3>
          <p>Ve al <strong>Estudio Compositor</strong>, escribe tus versos y coro, marca tu declaración de autoría y presiona <strong>Guardar en la App</strong>.</p>
          <button class="duo-btn btn-green" data-cmptab="editor">✍️ Empezar a Componer</button>
        </div>
      `;
    }

    return `
      ${backupBar}
      <div class="cmp-library-grid">
        ${this.compositions.map(song => {
          const beat = COMPOSER_BEATS[song.beatId] || COMPOSER_BEATS.beat_pop_balada;
          const chords = Array.from(new Set(extractSongChords(song.content || '', 0)));
          const dateStr = (song.updatedAt || song.createdAt || '').slice(0, 10);
          return `
            <div class="duo-card cmp-lib-card">
              <div class="cmp-lib-head">
                <div>
                  <span class="badge-vivid badge-purple">© Obra Original Declarada</span>
                  <h3>${escapeHTML(song.title)}</h3>
                  <small>Autor: <strong>${escapeHTML(song.author)}</strong> · Guardada: ${escapeHTML(dateStr)}</small>
                </div>
                <span class="badge-vivid badge-green">${escapeHTML(formatChordForNotation(song.key, song.notation || 'latin'))} · ${song.bpm} BPM</span>
              </div>
              <p class="cmp-lib-meta">${beat.emoji} ${escapeHTML(beat.name)} (${escapeHTML(beat.meter)}) · Acordes: ${chords.map(c => `<code>${escapeHTML(formatChordForNotation(c, song.notation || 'latin'))}</code>`).join(' ')}</p>
              <div class="cmp-lib-actions">
                <button class="duo-btn btn-green btn-sm" data-lib-edit="${escapeHTML(song.id)}">✏️ Editar</button>
                <button class="duo-btn btn-purple btn-sm" data-lib-pdf="${escapeHTML(song.id)}">📄 PDF</button>
                <button class="duo-btn btn-outline btn-sm" data-lib-print="${escapeHTML(song.id)}">🖨️ Diagramas</button>
                <button class="duo-btn btn-blue btn-sm" data-lib-studio="${escapeHTML(song.id)}">🎶 Canciones</button>
                <button class="duo-btn btn-red btn-sm" data-lib-del="${escapeHTML(song.id)}">🗑️</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  _renderTheoryTab() {
    return `
      <div class="cmp-theory-layout">
        <!-- Círculo de Quintas Interactivo -->
        <div class="duo-card cmp-cof-card">
          <div class="cmp-pane-head">
            <h3>🎡 Círculo de Quintas Interactivo (Tu Brújula para Componer)</h3>
            <p class="muted-hint">Toca cualquier tonalidad para escuchar su acorde tónica y cargarla directo al Estudio Compositor. Los vecinos izquierdo (IV) y derecho (V) son tus acordes principales.</p>
          </div>
          <div class="cmp-cof-grid">
            ${CIRCLE_OF_FIFTHS_DATA.map(item => {
              const col = getNoteColor(item.major);
              return `
                <div class="cmp-cof-tile" style="border-color:${col.bg};">
                  <button class="cmp-cof-major" data-cof-key="${item.major}" style="background:${col.bg};color:${col.text};">
                    <strong>${item.majorEs}</strong> <small>(${item.major})</small>
                  </button>
                  <button class="cmp-cof-minor" data-cof-key="${item.minor}">
                    Rel. menor: <strong>${item.minorEs}</strong> (${item.minor})
                  </button>
                  <small class="cmp-cof-acc">${item.sharpsFlats}</small>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Capítulos de Teoría de Composición -->
        <div class="cmp-theory-cards">
          ${SONGWRITING_THEORY.map((ch, idx) => `
            <article class="duo-card cmp-theory-card">
              <div class="cmp-theory-head">
                <span class="cmp-theory-ico">${ch.icon}</span>
                <div>
                  <h3>${escapeHTML(ch.title)}</h3>
                  <small class="muted-hint">${escapeHTML(ch.subtitle)}</small>
                </div>
              </div>
              <p class="cmp-theory-summary">${escapeHTML(ch.summary)}</p>
              <ul class="cmp-theory-list">
                ${ch.keyPoints.map(pt => `<li>${pt}</li>`).join('')}
              </ul>
              <button class="duo-btn btn-blue btn-sm" data-theory-demo="${idx}">
                ${escapeHTML(ch.demoLabel)}
              </button>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ==================== EVENTOS ====================
  _bindEvents() {
    if (!this.container) return;

    // Cambio de sub-pestañas
    this.container.querySelectorAll('[data-cmptab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.cmptab;
        this.render();
      });
    });

    if (this.activeTab === 'editor') {
      this._refreshPreviewOnly();
      this._bindEditorEvents();
    } else if (this.activeTab === 'library') {
      this._bindLibraryEvents();
    } else if (this.activeTab === 'theory') {
      this._bindTheoryEvents();
    }
  }

  _bindEditorEvents() {
    const c = this.container;
    const beat = COMPOSER_BEATS[this.draft.beatId] || COMPOSER_BEATS.beat_pop_balada;
    const styleProgs = getStyleProgressions(this.draft.key, beat.style, this.draft.notation);

    c.querySelector('#cmp-title-input')?.addEventListener('input', (e) => {
      this.draft.title = e.target.value;
      this._persistDraft();
    });
    c.querySelector('#cmp-author-input')?.addEventListener('input', (e) => {
      this.draft.author = e.target.value;
      this._persistDraft();
    });
    c.querySelector('#cmp-key-select')?.addEventListener('change', (e) => {
      this.draft.key = e.target.value;
      this.focusedChord = this.draft.key;
      this._persistDraft();
      audioEngine.strumChord(this.draft.key, 'down', 0);
      this.render();
    });
    c.querySelector('#cmp-notation-select')?.addEventListener('change', (e) => {
      this.draft.notation = e.target.value;
      this._persistDraft();
      this.render();
    });
    c.querySelector('#cmp-declare-check')?.addEventListener('change', (e) => {
      this.draft.declaredOriginal = e.target.checked;
      this._persistDraft();
    });

    // Selección de Beats
    c.querySelectorAll('[data-beatid]').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = COMPOSER_BEATS[btn.dataset.beatid];
        if (!b) return;
        this.draft.beatId = b.id;
        this.draft.bpm = b.bpm;
        this.draft.meter = b.meter;
        this._persistDraft();
        if (this.isPlaying) {
          this.activeStep = 0;
        }
        this.render();
      });
    });

    // Plantillas rápidas
    c.querySelector('#cmp-template-select')?.addEventListener('change', (e) => {
      const tpl = COMPOSER_TEMPLATES.find(t => t.id === e.target.value);
      if (!tpl) return;
      this.stop();
      const b = COMPOSER_BEATS[tpl.beatId] || COMPOSER_BEATS.beat_pop_balada;
      this.draft = {
        ...this.draft,
        id: null,
        title: tpl.title,
        key: tpl.key,
        beatId: tpl.beatId,
        bpm: tpl.bpm,
        meter: b.meter,
        content: tpl.content
      };
      this._persistDraft();
      this.lastSaveMessage = '';
      this.statusBanner = `📋 Plantilla "${tpl.name}" cargada. ¡Edítala a tu gusto y hazla tuya!`;
      this.render();
    });

    c.querySelector('#cmp-btn-new-blank')?.addEventListener('click', () => {
      this.stop();
      this.draft = {
        ...this.draft,
        id: null,
        title: 'Mi Nueva Canción',
        content: 'VERSO 1\n\n\nCORO\n'
      };
      this._persistDraft();
      this.lastSaveMessage = '';
      this.statusBanner = '📄 Lienzo en blanco listo para tu nueva composición.';
      this.render();
    });

    // Controles del reproductor
    c.querySelector('#cmp-btn-play-full')?.addEventListener('click', () => this.startPlayback('full'));
    c.querySelector('#cmp-btn-play-beat')?.addEventListener('click', () => this.startPlayback('beat_only'));
    c.querySelector('#cmp-btn-tap')?.addEventListener('click', () => this._handleTapTempo());

    c.querySelector('#cmp-bpm-range')?.addEventListener('input', (e) => {
      this.draft.bpm = Number(e.target.value);
      const lbl = c.querySelector('#cmp-bpm-val');
      if (lbl) lbl.textContent = `${this.draft.bpm} BPM`;
    });
    c.querySelector('#cmp-chk-beat')?.addEventListener('change', (e) => {
      this.enableBeat = e.target.checked;
    });
    c.querySelector('#cmp-chk-guitar')?.addEventListener('change', (e) => {
      this.enableGuitar = e.target.checked;
    });
    c.querySelector('#cmp-bars-select')?.addEventListener('change', (e) => {
      this.barsPerChord = Number(e.target.value) || 1;
    });
    c.querySelector('#cmp-inst-select')?.addEventListener('change', (e) => {
      this.playbackInstrument = e.target.value;
    });

    // Botones del círculo armónico (sonar + insertar [ACORDE])
    c.querySelectorAll('[data-insertchord]').forEach(btn => {
      btn.addEventListener('click', () => {
        const display = btn.dataset.insertchord;
        const american = btn.dataset.american || normalizeChordToAmerican(display);
        this.focusedChord = american;
        audioEngine.strumChord(american, 'down', 0);
        this._insertAtCursor(`[${display}]`);
        if (this.showSuggestions) this.render();
      });
    });

    // Botones de estructura
    c.querySelectorAll('[data-insertsec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sec = btn.dataset.insertsec;
        this._insertAtCursor(`\n${sec}\n`);
      });
    });

    // Sugerencias y acordes secundarios
    c.querySelector('#cmp-btn-toggle-suggest')?.addEventListener('click', () => {
      this.showSuggestions = !this.showSuggestions;
      this.render();
    });
    c.querySelector('#cmp-btn-toggle-extra')?.addEventListener('click', () => {
      this.showExtraChords = !this.showExtraChords;
      this.render();
    });

    // Audition individual y de progresión sugerida
    c.querySelectorAll('[data-audition]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = btn.dataset.audition;
        this.focusedChord = ch;
        audioEngine.strumChord(ch, 'down', 0);
        this._refreshPlaybackUI();
      });
    });

    c.querySelectorAll('[data-auditionprog]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = styleProgs[Number(btn.dataset.auditionprog)];
        if (!p) return;
        p.chords.forEach((ch, idx) => {
          setTimeout(() => audioEngine.strumChord(ch, 'down', 0), idx * 650);
        });
      });
    });

    c.querySelectorAll('[data-insertprog]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = styleProgs[Number(btn.dataset.insertprog)];
        if (!p) return;
        const line = p.displayChords.map(dc => `[${dc}]`).join('   ') + '\n';
        this._insertAtCursor(line);
        audioEngine.playSuccess();
      });
    });

    // Editor de letra en tiempo real
    c.querySelector('#cmp-lyrics-textarea')?.addEventListener('input', (e) => {
      this.draft.content = e.target.value;
      this._persistDraft();
      this._refreshPreviewOnly();
    });

    // Botones de guardar / exportar
    c.querySelector('#cmp-btn-save')?.addEventListener('click', () => this.saveCurrentComposition());
    c.querySelector('#cmp-btn-pdf')?.addEventListener('click', () => this.exportPdf());
    c.querySelector('#cmp-btn-print')?.addEventListener('click', () => this.openPrintable());
    c.querySelector('#cmp-btn-send-studio')?.addEventListener('click', () => this.sendToSongStudio());
  }

  _bindLibraryEvents() {
    const c = this.container;
    c.querySelector('#cmp-btn-sync-cloud')?.addEventListener('click', async () => {
      this.statusBanner = '🔄 Sincronizando composiciones desde la nube...';
      this._refreshStatusBanner();
      await this._syncWithServer();
      this.statusBanner = `☁️ ¡Sincronización completada! (${this.compositions.length} composición(es) disponibles en todos los dispositivos).`;
      this.render();
    });
    c.querySelector('#cmp-btn-export-json')?.addEventListener('click', () => this.exportBackupJSON());
    c.querySelector('#cmp-input-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => this.importBackupJSON(String(reader.result || ''));
      reader.readAsText(file, 'utf8');
    });
    c.querySelectorAll('[data-lib-edit]').forEach(btn => {
      btn.addEventListener('click', () => this.loadCompositionIntoEditor(btn.dataset.libEdit));
    });
    c.querySelectorAll('[data-lib-pdf]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = this.compositions.find(x => x.id === btn.dataset.libPdf);
        if (s) this.exportPdf(s);
      });
    });
    c.querySelectorAll('[data-lib-print]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = this.compositions.find(x => x.id === btn.dataset.libPrint);
        if (s) this.openPrintable(s);
      });
    });
    c.querySelectorAll('[data-lib-studio]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = this.compositions.find(x => x.id === btn.dataset.libStudio);
        if (s) this.sendToSongStudio(s);
      });
    });
    c.querySelectorAll('[data-lib-del]').forEach(btn => {
      btn.addEventListener('click', () => this.deleteComposition(btn.dataset.libDel));
    });
  }

  _bindTheoryEvents() {
    const c = this.container;
    c.querySelectorAll('[data-cof-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        const keyVal = btn.dataset.cofKey;
        audioEngine.strumChord(keyVal, 'down', 0);
        this.draft.key = keyVal;
        this.focusedChord = keyVal;
        this.statusBanner = `🎡 Tonalidad cambiada a ${formatChordForNotation(keyVal, this.draft.notation)} (${keyVal}). ¡Ve al Estudio Compositor para usar su círculo armónico!`;
        this._refreshStatusBanner();
      });
    });

    c.querySelectorAll('[data-theory-demo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = SONGWRITING_THEORY[Number(btn.dataset.theoryDemo)];
        if (!ch?.demoChords) return;
        ch.demoChords.forEach((chord, i) => {
          setTimeout(() => audioEngine.strumChord(chord, 'down', 0), i * 680);
        });
      });
    });
  }
}
