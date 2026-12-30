// 시나리오 데이터 정합성 검사 (Node ESM)
import { SCENARIOS, SCENARIO_ORDER } from '../js/data/registry.js';
import { PERSONAS, PERSONA_ORDER } from '../js/data/personas.js';

const issues = [];
const ok = (cond, msg) => { if (!cond) issues.push(msg); };

for (const sid of SCENARIO_ORDER) {
  const sc = SCENARIOS[sid];
  ok(sc.days.length === 7, `${sid}: days ${sc.days.length}`);
  const allDocIds = new Set();
  sc.days.forEach((day, di) => {
    ok(day.day === di + 1, `${sid} day${di + 1}: day number`);
    ok(day.docs.length >= 4 && day.docs.length <= 6, `${sid} day${di + 1}: docs ${day.docs.length}`);
    const ids = new Set(day.docs.map((d) => d.id));
    for (const d of day.docs) {
      ok(!allDocIds.has(d.id), `${sid}: dup doc id ${d.id}`);
      allDocIds.add(d.id);
      ok(PERSONAS[d.sender], `${sid} ${d.id}: bad sender ${d.sender}`);
      ok(d.title && d.body && d.body.length, `${sid} ${d.id}: missing title/body`);
      ok(['high', 'normal', 'low'].includes(d.priority), `${sid} ${d.id}: priority`);
      if (d.clue) ok(sc.clues[d.clue], `${sid} ${d.id}: clue ${d.clue} missing`);
      if (d.contra) {
        ok(sc.clues[d.contra.clue], `${sid} ${d.id}: contra clue ${d.contra.clue} missing`);
        ok(sc.days.some((dd) => dd.docs.some((x) => x.id === d.contra.with)), `${sid} ${d.id}: contra with ${d.contra.with} missing`);
      }
      for (const a of d.attachments || []) ok(a.type, `${sid} ${d.id}: attachment type`);
    }
    const ag = day.agenda;
    ok(ag && ag.options && ag.options.length === 5, `${sid} day${di + 1}: options ${ag?.options?.length}`);
    ok((ag.docIds || []).every((x) => ids.has(x) || x.startsWith('NEWS-')), `${sid} day${di + 1}: agenda docIds ${ag.docIds}`);
    const keys = new Set();
    for (const o of ag.options) {
      ok(!keys.has(o.key), `${sid} day${di + 1}: dup option key ${o.key}`); keys.add(o.key);
      ok(o.label && o.outcome && o.tone, `${sid} day${di + 1} ${o.key}: label/outcome/tone`);
      ok(o.effects && ['board', 'locker', 'fans', 'budget'].every((k) => typeof o.effects[k] === 'number'), `${sid} day${di + 1} ${o.key}: effects`);
      ok(o.preview && ['board', 'locker', 'fans', 'budget'].every((k) => typeof o.preview[k] === 'string'), `${sid} day${di + 1} ${o.key}: preview`);
      if (di < 6) ok(o.news && o.news.title && o.news.body && PERSONAS[o.news.sender], `${sid} day${di + 1} ${o.key}: news`);
      if (o.strongIf) {
        const c = o.strongIf;
        if (c.clue) ok(sc.clues[c.clue], `${sid} day${di + 1} ${o.key}: strongIf clue ${c.clue}`);
        if (c.anyClue) c.anyClue.forEach((x) => ok(sc.clues[x], `${sid} day${di + 1} ${o.key}: anyClue ${x}`));
        ok(o.outcomeStrong && o.effectsStrong, `${sid} day${di + 1} ${o.key}: strong fields missing`);
      }
      if (o.clue) ok(sc.clues[o.clue], `${sid} day${di + 1} ${o.key}: clue ${o.clue}`);
      if (o.clueStrong) ok(sc.clues[o.clueStrong], `${sid} day${di + 1} ${o.key}: clueStrong ${o.clueStrong}`);
    }
  });
  // npcLines
  for (const [npcId, lines] of Object.entries(sc.npcLines || {})) {
    ok(PERSONAS[npcId], `${sid}: npcLines bad npc ${npcId}`);
    ok(lines.opening, `${sid} ${npcId}: opening`);
    if (lines.weakTopic && lines.crack) ok(lines.exposeFlag, `${sid} ${npcId}: exposeFlag missing`);
    if (lines.crackClue) ok(sc.clues[lines.crackClue], `${sid} ${npcId}: crackClue ${lines.crackClue}`);
    for (const [cid, entry] of Object.entries(lines.cross || {})) {
      ok(sc.clues[cid], `${sid} ${npcId}: cross clue ${cid} not in clues`);
      ok(entry.text, `${sid} ${npcId}: cross ${cid} no text`);
      if (entry.clue) ok(sc.clues[entry.clue], `${sid} ${npcId}: cross clue gain ${entry.clue}`);
    }
    for (const topic of Object.keys(lines.crossTopic || {})) ok(topic, `${sid} ${npcId}: crossTopic`);
  }
  // endings
  ok(sc.endings.length >= 5, `${sid}: endings ${sc.endings.length}`);
  for (const e of sc.endings) ok(typeof e.when === 'function' && e.title && e.speech && e.badge, `${sid}: ending ${e.id}`);
  // clues all reachable? (referenced somewhere)
  const referenced = new Set();
  sc.days.forEach((day) => {
    day.docs.forEach((d) => { if (d.clue) referenced.add(d.clue); if (d.contra) referenced.add(d.contra.clue); });
    day.agenda.options.forEach((o) => { if (o.clue) referenced.add(o.clue); if (o.clueStrong) referenced.add(o.clueStrong); if (o.strongIf?.clue) referenced.add(o.strongIf.clue); (o.strongIf?.anyClue || []).forEach((x) => referenced.add(x)); });
  });
  Object.values(sc.npcLines || {}).forEach((l) => { if (l.crackClue) referenced.add(l.crackClue); Object.values(l.cross || {}).forEach((e) => { if (e.clue) referenced.add(e.clue); }); Object.values(l.crossTopic || {}).forEach((e) => { if (e.clue) referenced.add(e.clue); }); });
  for (const cid of Object.keys(sc.clues)) ok(referenced.has(cid), `${sid}: clue ${cid} never granted`);
}

console.log(issues.length ? ('ISSUES:\n' + issues.join('\n')) : 'DATA OK — 3 scenarios, all checks passed');
process.exit(issues.length ? 1 : 0);
