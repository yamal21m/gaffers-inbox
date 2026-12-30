// 《감독실 인박스》 — 상태·시드·하루 흐름·지표·결재·엔딩 엔진
import { PERSONAS, PERSONA_ORDER } from './data/personas.js';
import { SCENARIOS, SCENARIO_ORDER } from './data/registry.js';

export const SAVE_KEY = 'gaffers-inbox-v1';

// ── 시드 RNG ────────────────────────────────────────────────
export function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function newSeedDate() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
}
export function makeSeed(scenarioId) {
  const base = hashSeed(newSeedDate() + Math.random().toString(36));
  const tag = (base % 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  return `${newSeedDate()}-${scenarioId || pickScenarioBySeed(base)}-${tag}`;
}
export function pickScenarioBySeed(num) {
  return SCENARIO_ORDER[Math.abs(num) % SCENARIO_ORDER.length];
}
export function parseSeedScenario(seed) {
  const m = /^\d{8}-([ABC])-/.exec(seed || '');
  return m ? m[1] : null;
}

// ── 지표·표기 ───────────────────────────────────────────────
export const METER_META = [
  { id: 'board', label: '보드 신뢰', icon: '🏛', color: '#8c3b32' },
  { id: 'locker', label: '라커룸 사기', icon: '🛡', color: '#2f5d50' },
  { id: 'fans', label: '팬 열기', icon: '🔥', color: '#b07a2a' },
  { id: 'budget', label: '이적 예산', icon: '💰', color: '#3d4a55' }
];
export const START_METERS = { board: 55, locker: 58, fans: 52, budget: 120000 };

export function formatBudget(manwon) {
  if (manwon >= 10000) {
    const eok = manwon / 10000;
    return (Math.round(eok * 10) / 10).toString().replace(/\.0$/, '') + '억';
  }
  if (manwon <= 0) return '0';
  return Math.round(manwon / 100).toLocaleString('ko-KR') + '백만';
}
export function formatDelta(id, delta) {
  if (!delta) return '변동 없음';
  const sign = delta > 0 ? '+' : '−';
  if (id === 'budget') return sign + formatBudget(Math.abs(delta));
  return sign + Math.abs(delta);
}

// ── 게임 생성 ───────────────────────────────────────────────
export function createGame({ scenarioId, seed, mode }) {
  let sid = scenarioId;
  if (!SCENARIO_ORDER.includes(sid)) {
    sid = parseSeedScenario(seed) || SCENARIO_ORDER[Math.floor(Math.random() * SCENARIO_ORDER.length)];
  }
  const sd = seed || makeSeed(sid);
  const rngSeed = hashSeed(sd);
  const sc = SCENARIOS[sid];
  const activeDays = mode === 'trial' ? [0, 3, 6] : [0, 1, 2, 3, 4, 5, 6];
  const state = {
    v: 1, seed: sd, scenarioId: sid, mode: mode === 'trial' ? 'trial' : 'full',
    activeDays, dayIndex: 0, phase: 'morning',
    meters: { ...START_METERS },
    docsByDay: {}, readDocs: {}, flagged: {},
    clues: {}, clueOrder: [],
    npcs: {}, turns: {},
    decisions: {}, log: [], flags: {},
    pendingNews: null, dialogueCount: 0, rngCalls: 0,
    ending: null, startedAt: Date.now(), updatedAt: Date.now()
  };
  for (const id of PERSONA_ORDER) {
    const jitter = (mulberry32(rngSeed ^ hashSeed(id))() - 0.5) * 8;
    state.npcs[id] = {
      id, trust: Math.round(48 + jitter), suspicion: Math.round(22 + (mulberry32(rngSeed ^ hashSeed(id + 's'))() - 0.5) * 6),
      exposed: false, memory: [], mood: 0
    };
  }
  enterDay(state);
  return state;
}

export function scenarioOf(state) { return SCENARIOS[state.scenarioId]; }
export function todayScenarioIdx(state) { return state.activeDays[state.dayIndex]; }
export function todayTemplate(state) { return scenarioOf(state).days[todayScenarioIdx(state)]; }
export function todayDocs(state) { return state.docsByDay[state.dayIndex] || []; }
export function totalDays(state) { return state.activeDays.length; }
export function isLastDay(state) { return state.dayIndex >= state.activeDays.length - 1; }
export function npcState(state, id) {
  if (!state.npcs[id]) state.npcs[id] = { id, trust: 48, suspicion: 22, exposed: false, memory: [], mood: 0 };
  return state.npcs[id];
}
export function hasClue(state, id) { return !!state.clues[id]; }
export function hasFlag(state, id) { return !!state.flags[id]; }

// ── 문서·단서 ───────────────────────────────────────────────
export function enterDay(state) {
  const tpl = todayTemplate(state);
  const docs = tpl.docs.map((d) => ({ ...d, day: tpl.day }));
  if (state.pendingNews) {
    docs.unshift({
      id: `NEWS-${state.dayIndex + 1}`, sender: state.pendingNews.sender || 'reporter',
      kind: state.pendingNews.kind || 'article', priority: state.pendingNews.priority || 'high',
      title: state.pendingNews.title, body: state.pendingNews.body || [], attachments: [],
      truth: 'fact', consequence: true, day: tpl.day, topic: 'media'
    });
    state.pendingNews = null;
  }
  state.docsByDay[state.dayIndex] = docs;
  state.turns = {};
  state.phase = 'morning';
}

export function markRead(state, docId) {
  state.readDocs[docId] = true;
  const doc = findDoc(state, docId);
  if (doc && doc.clue) return addClue(state, doc.clue, '문서 확인');
  return false;
}
export function findDoc(state, docId) {
  for (const arr of Object.values(state.docsByDay)) {
    const f = arr.find((d) => d.id === docId);
    if (f) return f;
  }
  return null;
}
export function toggleFlag(state, docId) {
  if (state.flagged[docId]) { delete state.flagged[docId]; return { on: false }; }
  state.flagged[docId] = true;
  const doc = findDoc(state, docId);
  let contraHit = null;
  const candidates = [];
  if (doc && doc.contra) candidates.push({ with: doc.contra.with, clue: doc.contra.clue, label: doc.contra.label });
  // 상대 문서가 나를 지목한 경우도 검사(모순은 양방향)
  for (const arr of Object.values(state.docsByDay)) {
    for (const d of arr) {
      if (d.contra && d.contra.with === docId) candidates.push({ with: d.id, clue: d.contra.clue, label: d.contra.label });
    }
  }
  for (const c of candidates) {
    if (state.flagged[c.with] && !state.flags['contra_' + c.clue]) {
      state.flags['contra_' + c.clue] = true;
      const added = addClue(state, c.clue, '모순 대조');
      contraHit = { label: c.label, clue: c.clue, added };
      break;
    }
  }
  return { on: true, contraHit };
}
export function addClue(state, clueId, source) {
  const sc = scenarioOf(state);
  const meta = sc.clues[clueId];
  if (!meta) return false;
  if (state.clues[clueId]) return false;
  state.clues[clueId] = { id: clueId, label: meta.label, full: meta.full, topic: meta.topic, npc: meta.npc, source: source || '확인', day: todayTemplate(state)?.day || 1 };
  state.clueOrder.push(clueId);
  pushLog(state, { type: 'clue', text: meta.label, day: todayTemplate(state)?.day || 1 });
  return true;
}
export function pushLog(state, entry) {
  state.log.push({ ...entry, at: Date.now() });
  if (state.log.length > 120) state.log.shift();
}

// ── 결재(처분) ──────────────────────────────────────────────
export function optionConditionMet(state, cond) {
  if (!cond) return false;
  let ok = false;
  if (cond.clue && hasClue(state, cond.clue)) ok = true;
  if (cond.flag && hasFlag(state, cond.flag)) ok = true;
  if (cond.anyClue && cond.anyClue.some((c) => hasClue(state, c))) ok = true;
  if (cond.anyFlag && cond.anyFlag.some((f) => hasFlag(state, f))) ok = true;
  return ok;
}

export function previewDecision(state, option) {
  // 미리보기: 강화 조건을 충족하면 강화 효과 방향을, 아니면 기본 효과 방향을 보여 준다(숫자는 숨김)
  const strong = !!option.strongIf && optionConditionMet(state, option.strongIf);
  const eff = strong && option.effectsStrong ? option.effectsStrong : option.effects;
  const dir = (v) => (v > 0 ? '▲' : v < 0 ? '▼' : '─');
  const size = (id, v) => {
    if (!v) return '─';
    const a = Math.abs(v);
    const big = id === 'budget' ? a >= 50000 : a >= 5;
    return dir(v) + (big ? (dir(v) === '▲' ? '▲' : '▼') : '');
  };
  return {
    strong,
    arrows: { board: size('board', eff.board), locker: size('locker', eff.locker), fans: size('fans', eff.fans), budget: size('budget', eff.budget) }
  };
}

export function applyDecision(state, optionKey) {
  const tpl = todayTemplate(state);
  const agenda = tpl.agenda;
  const option = agenda.options.find((o) => o.key === optionKey);
  if (!option) return null;
  const strong = !!option.strongIf && optionConditionMet(state, option.strongIf);
  const eff = strong && option.effectsStrong ? option.effectsStrong : option.effects;
  const outcome = strong && option.outcomeStrong ? option.outcomeStrong : option.outcome;
  const flagToSet = strong && option.flagStrong ? option.flagStrong : option.flag;
  const clueToAdd = strong && option.clueStrong ? option.clueStrong : option.clue;
  const deltas = {};
  for (const k of ['board', 'locker', 'fans', 'budget']) {
    const d = eff[k] || 0;
    const before = state.meters[k];
    if (k === 'budget') state.meters[k] = Math.max(0, before + d);
    else state.meters[k] = Math.min(100, Math.max(0, before + d));
    deltas[k] = state.meters[k] - before;
  }
  if (flagToSet) state.flags[flagToSet] = true;
  let clueAdded = false;
  if (clueToAdd) clueAdded = addClue(state, clueToAdd, '결재');
  if (option.news) state.pendingNews = { ...option.news };
  const record = {
    dayIndex: state.dayIndex, day: tpl.day, d: tpl.d, agendaId: agenda.id, agendaTitle: agenda.title,
    optionKey, label: option.label, tone: option.tone, strong, outcome, deltas, flags: flagToSet ? [flagToSet] : []
  };
  state.decisions[state.dayIndex] = record;
  state.phase = 'decided';
  pushLog(state, { type: 'decision', day: tpl.day, text: option.label, outcome });
  return { option, strong, outcome, deltas, clueAdded, record };
}

export function advanceDay(state) {
  if (isLastDay(state)) {
    state.ending = computeEnding(state);
    state.phase = 'ending';
    return { ended: true, ending: state.ending };
  }
  state.dayIndex += 1;
  enterDay(state);
  return { ended: false };
}

// ── 엔딩 ────────────────────────────────────────────────────
export function computeEnding(state) {
  const sc = scenarioOf(state);
  const m = state.meters;
  const ctx = { flags: state.flags, meters: m, clues: state.clues, decisions: state.decisions, state };
  let ending = sc.endings.find((e) => {
    try { return e.when(ctx); } catch (err) { return false; }
  });
  if (!ending) ending = sc.endings[sc.endings.length - 1];
  return { ...ending, scenarioId: sc.id, scenarioTitle: sc.title, doneAt: Date.now() };
}

export function endingSpeech(state, ending) {
  // 엔딩 연설에 실제 수치·결재 요약을 덧붙인다
  const m = state.meters;
  const decs = Object.values(state.decisions);
  const tail = `\n\n— 최종 지표: 보드 신뢰 ${m.board} · 라커룸 사기 ${m.locker} · 팬 열기 ${m.fans} · 잔여 예산 ${formatBudget(m.budget)} · 결재 ${decs.length}건`;
  return (ending.speech || '') + tail;
}

// ── 저장 ────────────────────────────────────────────────────
export function save(state) {
  try {
    state.updatedAt = Date.now();
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    return true;
  } catch (e) { return false; }
}
export function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!s || s.v !== 1 || !SCENARIOS[s.scenarioId]) return null;
    return s;
  } catch (e) { return null; }
}
export function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }

// ── 기타 ────────────────────────────────────────────────────
export function dayLabel(state) {
  const tpl = todayTemplate(state);
  return tpl ? `${tpl.d} · ${tpl.date}` : '';
}
export function meterDirection(id, before, after) {
  return { id, before, after, delta: after - before };
}
export { PERSONAS, PERSONA_ORDER };
