// 《감독실 인박스》 — 자유 대화 엔진 (규칙 + 한국어 의도 분류 + 기억/교차 대질)
import { PERSONAS, PERSONA_ALIASES, TOPIC_LEXICON, INTENT_LEXICON } from './data/personas.js';
import { scenarioOf, npcState, hashSeed, addClue, pushLog, todayTemplate } from './core.js';

const REPEAT_PREFIX = [
  '또 그 얘기입니까. ',
  '아까도 같은 걸 물으셨는데… ',
  '같은 질문이 반복되네요. ',
  '감독님, 전에도 그 얘기를 하셨습니다. '
];

export function classifyIntent(text) {
  const t = (text || '').trim();
  if (!t) return 'interrogate';
  let score = { interrogate: 0, appease: 0, blame: 0 };
  for (const k of INTENT_LEXICON.blame) if (t.includes(k)) score.blame += 2;
  for (const k of INTENT_LEXICON.appease) if (t.includes(k)) score.appease += 2;
  for (const k of INTENT_LEXICON.interrogate) if (t.includes(k)) score.interrogate += 1;
  if (t.includes('?') || t.endsWith('요') || t.endsWith('까')) score.interrogate += 1;
  if (t.startsWith('왜') || t.includes('어떻게')) score.interrogate += 1;
  const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0];
  if (best[1] === 0) return 'interrogate';
  return best[0];
}

export function detectTopic(text) {
  const t = text || '';
  let best = null, bestScore = 0;
  for (const [topic, words] of Object.entries(TOPIC_LEXICON)) {
    let sc = 0;
    for (const w of words) if (t.includes(w)) sc += w.length >= 3 ? 2 : 1;
    if (sc > bestScore) { bestScore = sc; best = topic; }
  }
  return bestScore > 0 ? best : null;
}

export function detectMention(text, selfId) {
  const t = text || '';
  let best = null;
  for (const [id, names] of Object.entries(PERSONA_ALIASES)) {
    if (id === selfId) continue;
    for (const n of names) {
      if (t.includes(n)) {
        if (!best || n.length > best.len) best = { id, len: n.length };
      }
    }
  }
  return best ? best.id : null;
}

function pickVariant(arr, state, npcId) {
  if (!arr || !arr.length) return null;
  if (arr.length === 1) return arr[0];
  const idx = Math.floor(((state.dialogueCount || 0) * 7 + hashSeed(npcId)) % arr.length);
  return arr[idx];
}

function clampMood(susp) {
  if (susp < 30) return 0;
  if (susp < 50) return 1;
  if (susp < 72) return 2;
  return 3;
}

function exposeNpc(state, npcId, lines, n) {
  if (n.exposed) return;
  n.exposed = true;
  if (lines.exposeFlag) state.flags[lines.exposeFlag] = true;
}

// 반환: { intent, topic, mention, text, deltas:{trust,susp}, clue, exposed, toasts[] }
export function respond(state, npcId, input) {
  const sc = scenarioOf(state);
  const persona = PERSONAS[npcId];
  const n = npcState(state, npcId);
  const lines = (sc.npcLines && sc.npcLines[npcId]) || {};
  const toasts = [];
  state.dialogueCount = (state.dialogueCount || 0) + 1;

  let intent, topic = null, mention = null, crossClue = null;
  if (input.crossClue) {
    crossClue = input.crossClue;
    intent = 'cross';
    const clueMeta = state.clues[crossClue];
    topic = clueMeta ? clueMeta.topic : null;
  } else if (input.choice) {
    intent = input.choice;
    topic = detectTopic(input.text || '');
    mention = detectMention(input.text || '', npcId);
  } else {
    intent = classifyIntent(input.text || '');
    topic = detectTopic(input.text || '');
    mention = detectMention(input.text || '', npcId);
  }
  if (!topic && input.forceTopic) topic = input.forceTopic;

  const baseReaction = intent === 'cross'
    ? { trust: -1, susp: 4 }
    : (persona.reaction[intent] || { trust: 0, susp: 0 });
  let dTrust = baseReaction.trust;
  let dSusp = baseReaction.susp;

  const dayNum = todayTemplate(state)?.day || 1;
  const weakTopic = lines.weakTopic || null;
  const repeated = topic && n.memory.some((m) => m.topic === topic && m.day === dayNum);

  let text = null;
  let clueGained = null;
  let exposedNow = false;

  if (crossClue) {
    // ── 교차 대질: 확보한 단서를 들이민다
    const entry = (lines.cross && lines.cross[crossClue]) || null;
    const clueMeta = state.clues[crossClue];
    if (entry) {
      text = entry.text;
      dTrust += entry.trust || 0;
      dSusp += entry.susp || 0;
      if (entry.clue) { if (addClue(state, entry.clue, '교차 대질')) { clueGained = entry.clue; toasts.push({ kind: 'clue', text: '단서 확보 — ' + sc.clues[entry.clue].label }); } }
      if (entry.expose && !n.exposed) {
        const effFlag = lines.exposeFlag || entry.expose;
        state.flags[effFlag] = true;
        n.exposed = true; exposedNow = true;
        toasts.push({ kind: 'expose', text: '진상의 일부가 드러났습니다 — ' + persona.short + '의 방어가 무너졌습니다' });
      }
    } else {
      const ct = lines.crossTopic && topic ? lines.crossTopic[topic] : null;
      text = ct ? ct.text : pickVariant(persona.crossDefault, state, npcId);
      if (ct) { dTrust += ct.trust || 0; dSusp += ct.susp || 0; if (ct.clue && addClue(state, ct.clue, '교차 대질')) { clueGained = ct.clue; toasts.push({ kind: 'clue', text: '단서 확보 — ' + sc.clues[ct.clue].label }); } }
      else dSusp += 2;
    }
  } else if (mention) {
    // ── 다른 인물의 진술을 언급
    const ct = lines.crossTopic && topic ? lines.crossTopic[topic] : null;
    text = ct ? ct.text : pickVariant(persona.crossDefault, state, npcId);
    if (ct) { dTrust += ct.trust || 0; dSusp += ct.susp || 0; if (ct.clue && addClue(state, ct.clue, '교차 대질')) { clueGained = ct.clue; toasts.push({ kind: 'clue', text: '단서 확보 — ' + sc.clues[ct.clue].label }); } }
    else { dSusp += 3; }
  } else {
    // ── 주제별·의도별 대사
    if (n.exposed && weakTopic && topic === weakTopic && intent === 'interrogate') {
      // 이미 진상이 드러난 뒤 같은 약점을 다시 캐묻는 경우
      text = lines.afterCrack || '…이미 말씀드렸습니다. 더 숨길 것은 없습니다. 감독님이 결정하시죠.';
    } else {
      const bank = (lines[intent] || {});
      const topicArr = topic ? bank[topic] : null;
      if (topicArr && topicArr.length) {
        text = pickVariant(topicArr, state, npcId);
      } else {
        text = pickVariant(bank.default, state, npcId) || pickVariant(persona.generic[intent], state, npcId);
      }
    }
  }

  // ── 압박으로 진상이 터지는 조건 (약점 주제 + 의심도)
  if (!crossClue && intent === 'interrogate' && weakTopic && topic === weakTopic && !n.exposed) {
    dSusp += 4;
  }
  const newSusp = Math.max(0, Math.min(100, n.suspicion + dSusp));
  if (!n.exposed && intent !== 'cross' && weakTopic && topic === weakTopic && newSusp >= 50 && lines.crack) {
    text = lines.crack;
    n.exposed = true;
    if (lines.exposeFlag) state.flags[lines.exposeFlag] = true;
    exposedNow = true;
    if (lines.crackClue && addClue(state, lines.crackClue, '대화 추궁')) {
      clueGained = lines.crackClue;
      toasts.push({ kind: 'clue', text: '단서 확보 — ' + sc.clues[lines.crackClue].label });
    }
    toasts.push({ kind: 'expose', text: persona.short + '의 말이 바뀌었습니다 — 진상의 일부가 드러났습니다' });
    dSusp = 0;
  }

  n.trust = Math.max(0, Math.min(100, n.trust + dTrust));
  n.suspicion = Math.max(0, Math.min(100, n.suspicion + (exposedNow ? 0 : dSusp)));
  n.mood = exposedNow ? 3 : clampMood(n.suspicion);

  // 반복 주제 처리
  if (repeated && text && intent !== 'cross') {
    text = REPEAT_PREFIX[Math.floor(state.dialogueCount % REPEAT_PREFIX.length)] + text;
  }
  // 기억 요약(최근 6개)
  n.memory.push({ day: dayNum, topic: topic || 'general', intent, at: Date.now() });
  if (n.memory.length > 6) n.memory.shift();

  pushLog(state, { type: 'dialogue', day: dayNum, npc: npcId, intent, topic, text: (input.text || input.choice || '교차 대질') });

  return {
    intent, topic, mention, crossClue,
    text: text || '…',
    deltas: { trust: n.trust, susp: n.suspicion, dTrust, dSusp: exposedNow ? 0 : dSusp },
    clue: clueGained,
    exposed: exposedNow,
    mood: n.mood,
    toasts
  };
}

// NPC의 현재 상태 라벨
export function moodLabel(npcId, n) {
  const p = PERSONAS[npcId];
  if (n.exposed) return p.statusLabels[3];
  return p.statusLabels[Math.min(p.statusLabels.length - 1, n.mood || 0)];
}

// 소환 시 첫 인사
export function openingLine(state, npcId) {
  const sc = scenarioOf(state);
  const lines = (sc.npcLines && sc.npcLines[npcId]) || {};
  const n = npcState(state, npcId);
  if (n.exposed && lines.afterCrack) return lines.afterCrack;
  if (n.exposed) return '…할 말은 이미 다 드렸습니다. 감독님이 결정하시죠.';
  return lines.opening || PERSONAS[npcId].generic.interrogate[0];
}
