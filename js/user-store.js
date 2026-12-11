// ============================================================================
// js/user-store.js
// Registro Multi-Usuario + Bitácora Persistente de Aciertos / No Aciertos
// y Seguimiento de Teoría Pendiente de Repaso (con respaldo LocalStorage + API).
// ============================================================================

const REGISTRY_LOCAL_KEY = 'cuerdaviva_users_registry_v3';
const LEGACY_PROFILE_KEY = 'cuerdaviva_profile_v2';

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultUserState() {
  return {
    xp: 0,
    dailyXp: 0,
    dailyGoal: 50,
    streak: 1,
    lastDate: todayStr(),
    hearts: 5,
    instrument: 'nylon',
    completedLessons: [],
    completedDays: []
  };
}

function normalizeStreakForToday(state) {
  const today = todayStr();
  const merged = { ...createDefaultUserState(), ...(state || {}) };
  if (merged.lastDate && merged.lastDate !== today) {
    const prev = new Date(merged.lastDate);
    const curr = new Date(today);
    const diffDays = Math.round((curr - prev) / 86400000);
    if (diffDays === 1) {
      merged.streak = (merged.streak || 1) + 1;
    } else if (diffDays > 1) {
      merged.streak = 1;
    }
    merged.dailyXp = 0;
    merged.hearts = 5;
    merged.lastDate = today;
  }
  return merged;
}

function makeLocalId(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function escapeCsvCell(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  if (/[",;]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export class UserStore {
  constructor() {
    this.registry = {
      activeUserId: null,
      users: []
    };
    this.serverAvailable = false;
    this.listeners = new Set();
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _notify() {
    for (const fn of this.listeners) {
      try {
        fn(this);
      } catch (_) {}
    }
  }

  _loadLocalRegistry() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(REGISTRY_LOCAL_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.users) && parsed.users.length) {
          return parsed;
        }
      }
    } catch (_) {}

    // Migrar perfil legado si existía en localStorage
    let legacyState = createDefaultUserState();
    try {
      const legRaw = typeof localStorage !== 'undefined' ? localStorage.getItem(LEGACY_PROFILE_KEY) : null;
      if (legRaw) {
        legacyState = normalizeStreakForToday(JSON.parse(legRaw));
      }
    } catch (_) {}

    const now = new Date().toISOString();
    const firstId = makeLocalId('usr');
    return {
      activeUserId: firstId,
      users: [
        {
          id: firstId,
          name: 'Estudiante Principal',
          avatar: '🎸',
          levelLabel: 'Intermedio',
          createdAt: now,
          updatedAt: now,
          state: legacyState,
          reviewedTheories: {},
          logs: []
        }
      ]
    };
  }

  _saveLocalRegistry() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(REGISTRY_LOCAL_KEY, JSON.stringify(this.registry));
        const active = this.getActiveUser();
        if (active?.state) {
          localStorage.setItem(LEGACY_PROFILE_KEY, JSON.stringify(active.state));
        }
      }
    } catch (_) {}
  }

  async init() {
    this.registry = this._loadLocalRegistry();
    const active = this.getActiveUser();
    if (active) active.state = normalizeStreakForToday(active.state);

    if (typeof fetch === 'function' && typeof window !== 'undefined' && /^https?:/.test(window.location?.protocol || '')) {
      try {
        const res = await fetch('/api/health', { cache: 'no-store' });
        this.serverAvailable = res.ok;
      } catch (_) {
        this.serverAvailable = false;
      }
      if (this.serverAvailable && active) await this._ensureServerProfile(active);
    }

    this._saveLocalRegistry();
    this._notify();
    return this.getActiveUser();
  }

  // ==================== IDENTIDAD Y SINCRONIZACIÓN SEGURA ====================
  // Cada perfil tiene un token secreto que solo vive en este dispositivo (localStorage);
  // el servidor guarda únicamente su hash y exige el token para leer o escribir.

  /** Cabeceras de autenticación del perfil (o null si aún no está registrado en el servidor). */
  authHeaders(user = this.getActiveUser()) {
    if (!user?.syncToken) return null;
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${user.syncToken}`,
      'X-CuerdaViva-User': user.id
    };
  }

  async _registerOnServer(user, { keepId = true } = {}) {
    const res = await fetch('/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: keepId ? user.id : undefined,
        name: user.name,
        avatar: user.avatar,
        levelLabel: user.levelLabel,
        initialState: user.state,
        logs: user.logs || [],
        reviewedTheories: user.reviewedTheories || {}
      })
    });
    if (res.status === 409 && keepId) return this._registerOnServer(user, { keepId: false });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.token || !data?.user?.id) return null;
    const oldId = user.id;
    user.id = data.user.id;
    user.syncToken = data.token;
    if (this.registry.activeUserId === oldId) this.registry.activeUserId = user.id;
    return user;
  }

  /** Registra el perfil si no tiene token; si lo tiene, trae y fusiona la copia del servidor. */
  async _ensureServerProfile(user) {
    if (!this.serverAvailable || !user) return user;
    try {
      if (!user.syncToken) {
        await this._registerOnServer(user);
      } else {
        const res = await fetch(`/api/users/${encodeURIComponent(user.id)}`, {
          cache: 'no-store',
          headers: this.authHeaders(user)
        });
        if (res.ok) {
          const { user: remote } = await res.json();
          this._mergeRemote(user, remote);
        } else if (res.status === 401 || res.status === 404) {
          // El servidor no conoce este perfil (p. ej. datos efímeros perdidos): se vuelve a registrar con su progreso.
          user.syncToken = null;
          await this._registerOnServer(user);
        }
      }
    } catch (_) {}
    this._saveLocalRegistry();
    return user;
  }

  /** Fusiona la copia remota: estado más reciente y unión de la bitácora por id. */
  _mergeRemote(local, remote) {
    if (!remote) return;
    if (String(remote.updatedAt || '') > String(local.updatedAt || '')) {
      local.state = normalizeStreakForToday(remote.state);
      local.name = remote.name || local.name;
      local.avatar = remote.avatar || local.avatar;
      local.levelLabel = remote.levelLabel || local.levelLabel;
      local.updatedAt = remote.updatedAt;
    }
    const byId = new Map();
    for (const l of [...(remote.logs || []), ...(local.logs || [])]) if (l?.id) byId.set(l.id, l);
    local.logs = [...byId.values()].sort((a, b) => String(a.timestamp).localeCompare(String(b.timestamp))).slice(-2000);
    local.reviewedTheories = { ...(remote.reviewedTheories || {}), ...(local.reviewedTheories || {}) };
  }

  /** Código para abrir este mismo perfil en otro dispositivo (contiene el token: es como una contraseña). */
  getSyncCode(user = this.getActiveUser()) {
    if (!user?.syncToken) return null;
    const json = JSON.stringify({ i: user.id, t: user.syncToken });
    const b64 = typeof btoa === 'function' ? btoa(json) : Buffer.from(json).toString('base64');
    return `CV1.${b64.replace(/=+$/, '')}`;
  }

  /** Vincula este dispositivo a un perfil existente usando su código de sincronización. */
  async linkWithSyncCode(code) {
    const raw = String(code || '').trim();
    if (!raw.startsWith('CV1.')) throw new Error('El código no es válido.');
    let parsed;
    try {
      const b64 = raw.slice(4);
      const json = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('utf8');
      parsed = JSON.parse(json);
    } catch (_) {
      throw new Error('El código no es válido.');
    }
    if (!parsed?.i || !parsed?.t) throw new Error('El código no es válido.');
    const res = await fetch(`/api/users/${encodeURIComponent(parsed.i)}`, {
      cache: 'no-store',
      headers: { Authorization: `Bearer ${parsed.t}`, 'X-CuerdaViva-User': parsed.i }
    });
    if (!res.ok) throw new Error('No se encontró el perfil o el código ya no es válido.');
    const { user: remote } = await res.json();
    const linked = { ...remote, state: normalizeStreakForToday(remote.state), syncToken: parsed.t };
    const idx = this.registry.users.findIndex(u => u.id === linked.id);
    if (idx >= 0) this.registry.users[idx] = linked;
    else this.registry.users.push(linked);
    this.registry.activeUserId = linked.id;
    this._saveLocalRegistry();
    this._notify();
    return linked;
  }

  getActiveUser() {
    if (!this.registry.users.length) return null;
    const found = this.registry.users.find(u => u.id === this.registry.activeUserId);
    return found || this.registry.users[0];
  }

  getUsersSummary() {
    return this.registry.users.map(user => {
      const stats = this.computeStatsForUser(user);
      const weak = this.computeWeakTheoriesForUser(user);
      return {
        id: user.id,
        name: user.name,
        avatar: user.avatar || '🎸',
        levelLabel: user.levelLabel || 'Estudiante',
        xp: user.state?.xp || 0,
        streak: user.state?.streak || 1,
        completedLessonsCount: user.state?.completedLessons?.length || 0,
        totalAttempts: stats.totalAttempts,
        hits: stats.hits,
        misses: stats.misses,
        weakPendingCount: weak.filter(w => w.needsReview).length,
        updatedAt: user.updatedAt
      };
    });
  }

  async registerUser({ name, avatar = '🎸', levelLabel = 'Intermedio', inheritCurrentState = false } = {}) {
    const cleanName = String(name || '').trim().slice(0, 60);
    if (!cleanName) throw new Error('Ingresa un nombre para registrar al estudiante.');

    const existing = this.registry.users.find(
      u => u.name.trim().toLowerCase() === cleanName.toLowerCase()
    );
    if (existing) {
      return this.selectUser(existing.id, { avatar, levelLabel });
    }

    const current = this.getActiveUser();
    const initialState = inheritCurrentState && current?.state
      ? JSON.parse(JSON.stringify(current.state))
      : createDefaultUserState();

    const now = new Date().toISOString();
    let newUser = {
      id: makeLocalId('usr'),
      name: cleanName,
      avatar,
      levelLabel,
      createdAt: now,
      updatedAt: now,
      state: initialState,
      reviewedTheories: {},
      logs: []
    };

    this.registry.users.push(newUser);
    this.registry.activeUserId = newUser.id;
    this._saveLocalRegistry();
    await this._ensureServerProfile(newUser);
    this._notify();
    return newUser;
  }

  async selectUser(userId, metaUpdate = {}) {
    const target = this.registry.users.find(u => u.id === userId);
    if (!target) return null;
    if (metaUpdate.avatar) target.avatar = metaUpdate.avatar;
    if (metaUpdate.levelLabel) target.levelLabel = metaUpdate.levelLabel;
    target.state = normalizeStreakForToday(target.state);
    this.registry.activeUserId = target.id;
    this._saveLocalRegistry();
    await this._ensureServerProfile(target);
    this._notify();
    return target;
  }

  saveState(statePatch) {
    const active = this.getActiveUser();
    if (!active) return;
    active.state = {
      ...createDefaultUserState(),
      ...(active.state || {}),
      ...(statePatch || {})
    };
    active.updatedAt = new Date().toISOString();
    this._saveLocalRegistry();

    if (this.serverAvailable && this.authHeaders(active)) {
      fetch(`/api/users/${encodeURIComponent(active.id)}/state`, {
        method: 'PUT',
        headers: this.authHeaders(active),
        body: JSON.stringify({ state: active.state })
      }).catch(() => {});
    }
    this._notify();
  }

  recordAttempt(attempt) {
    const active = this.getActiveUser();
    if (!active) return null;

    const now = attempt.timestamp || new Date().toISOString();
    const entry = {
      id: makeLocalId('log'),
      timestamp: now,
      lessonId: String(attempt.lessonId || 'free_practice'),
      lessonTitle: String(attempt.lessonTitle || ''),
      unitId: String(attempt.unitId || ''),
      questionId: String(attempt.questionId || ''),
      questionText: String(attempt.questionText || ''),
      questionType: String(attempt.questionType || 'quiz'),
      theoryId: String(attempt.theoryId || 'general_music'),
      theoryTitle: String(attempt.theoryTitle || 'Teoría Musical'),
      outcome: attempt.outcome === 'no_acierto' ? 'no_acierto' : 'acierto',
      phase: attempt.phase === 'remediation' ? 'remediation' : 'initial',
      userAnswer: String(attempt.userAnswer || ''),
      expectedAnswer: String(attempt.expectedAnswer || ''),
      // Analítica de ítems: tiempo de respuesta, opción elegida y tipo de sesión.
      durationMs: Number.isFinite(Number(attempt.durationMs)) && attempt.durationMs !== null
        ? Math.max(0, Math.min(1800000, Math.round(Number(attempt.durationMs))))
        : null,
      optionIndex: Number.isInteger(attempt.optionIndex) ? attempt.optionIndex : null,
      sessionMode: ['lesson', 'review', 'standalone_remediation'].includes(attempt.sessionMode) ? attempt.sessionMode : 'lesson'
    };

    if (!Array.isArray(active.logs)) active.logs = [];
    active.logs.push(entry);
    if (active.logs.length > 2000) {
      active.logs = active.logs.slice(-2000);
    }

    if (entry.outcome === 'acierto' && entry.phase === 'remediation' && entry.theoryId) {
      if (!active.reviewedTheories) active.reviewedTheories = {};
      const prev = active.reviewedTheories[entry.theoryId] || {};
      active.reviewedTheories[entry.theoryId] = {
        ...prev,
        masteredAt: now,
        reviewCount: prev.reviewCount || 1
      };
    }

    active.updatedAt = now;
    this._saveLocalRegistry();

    if (this.serverAvailable && this.authHeaders(active)) {
      fetch(`/api/users/${encodeURIComponent(active.id)}/log`, {
        method: 'POST',
        headers: this.authHeaders(active),
        body: JSON.stringify(entry)
      }).catch(() => {});
    }

    this._notify();
    return entry;
  }

  markTheoryReviewed(theoryId, mastered = false) {
    const active = this.getActiveUser();
    if (!active || !theoryId) return;
    if (!active.reviewedTheories) active.reviewedTheories = {};
    const now = new Date().toISOString();
    const prev = active.reviewedTheories[theoryId] || { reviewCount: 0 };
    active.reviewedTheories[theoryId] = {
      ...prev,
      reviewedAt: now,
      masteredAt: mastered ? now : prev.masteredAt,
      reviewCount: (prev.reviewCount || 0) + 1
    };
    active.updatedAt = now;
    this._saveLocalRegistry();

    if (this.serverAvailable && this.authHeaders(active)) {
      fetch(`/api/users/${encodeURIComponent(active.id)}/remediation`, {
        method: 'POST',
        headers: this.authHeaders(active),
        body: JSON.stringify({ theoryId, reviewed: true, mastered })
      }).catch(() => {});
    }
    this._notify();
  }

  async clearActiveUserLogs() {
    const active = this.getActiveUser();
    if (!active) return;
    active.logs = [];
    active.reviewedTheories = {};
    active.updatedAt = new Date().toISOString();
    this._saveLocalRegistry();

    if (this.serverAvailable && this.authHeaders(active)) {
      try {
        await fetch(`/api/users/${encodeURIComponent(active.id)}/logs`, { method: 'DELETE', headers: this.authHeaders(active) });
      } catch (_) {}
    }
    this._notify();
  }

  computeStatsForUser(user = this.getActiveUser()) {
    const logs = Array.isArray(user?.logs) ? user.logs : [];
    let hits = 0;
    let misses = 0;
    let initialHits = 0;
    let initialMisses = 0;
    let remediationWins = 0;

    for (const log of logs) {
      if (log.outcome === 'acierto') {
        hits++;
        if (log.phase === 'remediation') remediationWins++;
        else initialHits++;
      } else {
        misses++;
        if (log.phase !== 'remediation') initialMisses++;
      }
    }

    const totalAttempts = logs.length;
    const accuracyPct = totalAttempts > 0 ? Math.round((hits / totalAttempts) * 100) : 100;
    const initialTotal = initialHits + initialMisses;
    const initialAccuracyPct = initialTotal > 0 ? Math.round((initialHits / initialTotal) * 100) : 100;

    return {
      totalAttempts,
      hits,
      misses,
      initialHits,
      initialMisses,
      remediationWins,
      accuracyPct,
      initialAccuracyPct
    };
  }

  computeWeakTheoriesForUser(user = this.getActiveUser()) {
    const logs = Array.isArray(user?.logs) ? user.logs : [];
    const byTheory = new Map();

    for (const log of logs) {
      const tid = log.theoryId || 'general_music';
      if (!byTheory.has(tid)) {
        byTheory.set(tid, {
          theoryId: tid,
          theoryTitle: log.theoryTitle || tid,
          hits: 0,
          misses: 0,
          remediatedHits: 0,
          lastMissedAt: '',
          lastHitAt: '',
          lastRemediationHitAt: '',
          lastOutcome: 'acierto'
        });
      }
      const rec = byTheory.get(tid);
      if (log.theoryTitle) rec.theoryTitle = log.theoryTitle;
      const ts = String(log.timestamp || '');

      if (log.outcome === 'no_acierto') {
        rec.misses++;
        rec.lastOutcome = 'no_acierto';
        if (!rec.lastMissedAt || ts > rec.lastMissedAt) rec.lastMissedAt = ts;
      } else {
        rec.hits++;
        rec.lastOutcome = 'acierto';
        if (!rec.lastHitAt || ts > rec.lastHitAt) rec.lastHitAt = ts;
        if (log.phase === 'remediation') {
          rec.remediatedHits++;
          if (!rec.lastRemediationHitAt || ts > rec.lastRemediationHitAt) {
            rec.lastRemediationHitAt = ts;
          }
        }
      }
    }

    const reviewed = user?.reviewedTheories || {};
    const result = [];
    for (const rec of byTheory.values()) {
      if (rec.misses === 0) continue;
      const revInfo = reviewed[rec.theoryId] || {};
      const latestMaster = [rec.lastRemediationHitAt, revInfo.masteredAt || '']
        .filter(Boolean)
        .sort()
        .pop() || '';
      const needsReview = !latestMaster || rec.lastMissedAt > latestMaster;
      const total = rec.hits + rec.misses;
      result.push({
        ...rec,
        reviewedAt: revInfo.reviewedAt || '',
        masteredAt: latestMaster,
        reviewCount: revInfo.reviewCount || 0,
        needsReview,
        accuracyPct: total > 0 ? Math.round((rec.hits / total) * 100) : 0
      });
    }

    result.sort((a, b) => {
      if (a.needsReview !== b.needsReview) return a.needsReview ? -1 : 1;
      return b.misses - a.misses;
    });
    return result;
  }

  getStats() {
    return this.computeStatsForUser(this.getActiveUser());
  }

  getWeakTheories() {
    return this.computeWeakTheoriesForUser(this.getActiveUser());
  }

  getRecentLogs(limit = 150, filterOutcome = 'all') {
    const active = this.getActiveUser();
    const logs = Array.isArray(active?.logs) ? active.logs : [];
    const filtered = logs.filter(l => {
      if (filterOutcome === 'acierto') return l.outcome === 'acierto';
      if (filterOutcome === 'no_acierto') return l.outcome === 'no_acierto';
      if (filterOutcome === 'remediation') return l.phase === 'remediation';
      return true;
    });
    return filtered.slice(-limit).reverse();
  }

  exportLogsCSV() {
    const active = this.getActiveUser();
    const logs = active?.logs || [];
    const headers = [
      'Fecha_ISO',
      'Estudiante',
      'Resultado',
      'Fase',
      'Unidad',
      'Leccion',
      'Tipo',
      'Pregunta_o_Reto',
      'Teoria_ID',
      'Teoria_Asociada',
      'Respuesta_Usuario',
      'Respuesta_Esperada'
    ];
    const rows = [headers.map(escapeCsvCell).join(',')];
    for (const l of logs) {
      rows.push([
        l.timestamp,
        active?.name || '',
        l.outcome === 'acierto' ? 'ACIERTO' : 'NO_ACIERTO',
        l.phase === 'remediation' ? 'REPASO_OBLIGATORIO' : 'INICIAL',
        l.unitId,
        l.lessonTitle || l.lessonId,
        l.questionType,
        l.questionText,
        l.theoryId,
        l.theoryTitle,
        l.userAnswer,
        l.expectedAnswer
      ].map(escapeCsvCell).join(','));
    }
    return '\uFEFF' + rows.join('\n');
  }

  exportLogsJSON() {
    const active = this.getActiveUser();
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      user: {
        id: active?.id,
        name: active?.name,
        levelLabel: active?.levelLabel,
        xp: active?.state?.xp || 0,
        streak: active?.state?.streak || 1,
        completedLessons: active?.state?.completedLessons || []
      },
      stats: this.getStats(),
      weakTheories: this.getWeakTheories(),
      logs: active?.logs || []
    }, null, 2);
  }
}

export const userStore = new UserStore();

