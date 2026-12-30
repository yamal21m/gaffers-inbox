// 《감독실 인박스》 — UI (인박스 · 문서 · 결재 · 대화 · 저녁 리포트 · 엔딩)
import {
  createGame, save, load, clearSave, scenarioOf, todayTemplate, todayDocs, todayScenarioIdx,
  totalDays, isLastDay, npcState, hasClue, hasFlag, markRead, toggleFlag, addClue, findDoc,
  previewDecision, applyDecision, advanceDay, computeEnding, endingSpeech, formatBudget,
  formatDelta, dayLabel, METER_META, PERSONAS, PERSONA_ORDER, pushLog
} from './core.js';
import { respond, openingLine, moodLabel } from './dialogue.js';
import { SCENARIO_META } from './data/registry.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const KIND = {
  memo: { ico: '📝', label: '메모' }, email: { ico: '✉', label: '이메일' }, report: { ico: '📊', label: '보고서' },
  message: { ico: '💬', label: '메시지' }, article: { ico: '📰', label: '기사' }, letter: { ico: '✉', label: '서신' }
};
const TOPIC_KO = { budget: '예산', medical: '메디컬', transfer: '이적', locker: '라커룸', youth: '신인', media: '언론', fans: '팬', board: '보드', general: '일반' };
const INTENT_KO = { interrogate: '추궁', appease: '회유', blame: '문책', cross: '교차 대질' };
const SETTINGS_KEY = 'gaffers-inbox-settings';
const ARCHIVE_KEY = 'gaffers-inbox-endings';
const TURN_LIMIT = 5;

let S = null;
let ui = { tab: 'inbox', selectedDoc: null, landPick: 'random', chat: null, crossOpen: false };
let settings = { font: 'normal', sound: true };

function loadSettings() { try { settings = { ...settings, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') }; } catch (e) {} }
function saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {} }
function applySettings() { document.body.classList.toggle('large', settings.font === 'large'); }
function getArchive() { try { return JSON.parse(localStorage.getItem(ARCHIVE_KEY) || '[]'); } catch (e) { return []; } }
function addArchive(ending) {
  const a = getArchive();
  const key = ending.scenarioId + ':' + ending.id;
  if (!a.some((x) => x.key === key)) { a.push({ key, title: ending.title, scenario: ending.scenarioTitle, badge: ending.badge, at: Date.now() }); try { localStorage.setItem(ARCHIVE_KEY, JSON.stringify(a)); } catch (e) {} }
}

// ── 사운드(아주 작은 합성음, 설정으로 끔) ────────────────────
let ac = null;
function sfx(kind) {
  if (!settings.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.connect(g); g.connect(ac.destination);
    const t = ac.currentTime;
    if (kind === 'click') { o.frequency.value = 520; g.gain.setValueAtTime(.03, t); g.gain.exponentialRampToValueAtTime(.001, t + .07); o.start(t); o.stop(t + .08); }
    else if (kind === 'stamp') { o.type = 'triangle'; o.frequency.value = 140; g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.start(t); o.stop(t + .2); }
    else if (kind === 'clue') { o.type = 'sine'; o.frequency.setValueAtTime(660, t); o.frequency.setValueAtTime(880, t + .07); g.gain.setValueAtTime(.045, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.start(t); o.stop(t + .24); }
    else { o.frequency.value = 420; g.gain.setValueAtTime(.02, t); g.gain.exponentialRampToValueAtTime(.001, t + .05); o.start(t); o.stop(t + .06); }
  } catch (e) {}
}

// ── 토스트 ───────────────────────────────────────────────────
function toast(text, kind = '') {
  const root = $('#toast-root');
  const d = document.createElement('div');
  d.className = 'toast ' + kind;
  d.textContent = text;
  root.appendChild(d);
  setTimeout(() => { d.style.transition = 'opacity .3s'; d.style.opacity = '0'; setTimeout(() => d.remove(), 320); }, 3200);
}

// ── 상단 · 지표 ──────────────────────────────────────────────
function renderTop() {
  const day = $('#daychip');
  if (!S) { day.hidden = true; $('#header-stack').hidden = true; return; }
  day.hidden = false; $('#header-stack').hidden = false;
  const tplDay = todayTemplate(S);
  day.innerHTML = `<span class="dc-d">${esc(tplDay.d)}</span><span class="dc-date"> · ${esc(tplDay.date)}</span>${S.mode === 'trial' ? ' · 체험' : ''}`;
  day.title = `${tplDay.d} · ${tplDay.date}`;
  const bar = $('#meterbar');
  bar.innerHTML = METER_META.map((m) => {
    const v = S.meters[m.id];
    const low = m.id === 'budget' ? v <= 20000 : v <= 20;
    const pct = m.id === 'budget' ? Math.min(100, (v / 120000) * 100) : v;
    const val = m.id === 'budget' ? formatBudget(v) : `${v}<span class="unit">/100</span>`;
    return `<div class="meter ${low ? 'low' : ''}" data-meter="${m.id}">
      <div class="meter-top"><span class="meter-label">${m.icon} ${m.label}</span><span class="meter-val">${val}</span></div>
      <div class="meter-bar"><div class="meter-fill" style="width:${pct}%;background:${m.color}"></div></div>
    </div>`;
  }).join('');
  const unread = todayDocs(S).filter((d) => !S.readDocs[d.id]).length;
  const badge = $('#badge-inbox');
  if (unread > 0) { badge.hidden = false; badge.textContent = unread; } else badge.hidden = true;
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === ui.tab));
}

// ── 랜딩 ─────────────────────────────────────────────────────
function renderLanding() {
  const saved = load();
  const archive = getArchive();
  const picks = [{ id: 'random', title: '무작위 — 매 회차 다른 진상', tagline: '시드에 따라 세 가지 판 중 하나가 열립니다' }, ...SCENARIO_META.map((m) => ({ id: m.id, title: `${m.id} · ${m.title}`, tagline: m.tagline }))];
  $('#landing').innerHTML = `
  <div class="landing-wrap">
    <div class="landing-kicker">KOREA SECOND DIVISION · 2027 PRESEASON</div>
    <h1 class="landing-title">감독실 <em>인박스</em></h1>
    <div class="landing-en">GAFFER'S INBOX — AI NARRATIVE FOOTBALL SIM</div>
    <p class="landing-lead">이적시장 마감까지 <b>7일</b>. 매일 아침 서로 모순되는 문서가 쏟아지고,<br>구단주·단장·코치·주장·신인·에이전트·기자·팬이 당신의 말을 기억합니다.<br><b>문서를 읽고, 사람을 불러 추궁하고, 결재하세요.</b> 내일의 뉴스는 당신이 씁니다.</p>
    <div class="landing-envelope">
      <h3>한강 유나이티드 · 코리아 세컨드 디비전 (가상 리그)</h3>
      <p>창단 12년 차, 지난 시즌 8팀 중 6위. 이번 겨울 이적 예산은 12억 원.</p>
      <p>아침 8시, 서류함에 첫 문서가 도착했다. — “오늘의 인박스를 읽고, 사람을 불러 물어보고, 내일의 뉴스를 쓴다.”</p>
    </div>
    ${saved ? `<div class="landing-actions" style="grid-template-columns:1fr"><button class="btn btn-primary btn-block" id="btn-continue">이어하기 — ${esc(saved.mode === 'trial' ? '3일 체험' : '7일 회차')} · ${esc(scenarioOf(saved).title)} · ${esc(dayLabel(saved))}</button></div>` : ''}
    <div class="scenario-pick">
      <div class="scenario-pick-title">새 회차의 판 선택 (숨은 진상)</div>
      <div class="scenario-opts" id="scenario-opts">
        ${picks.map((p) => `<button class="scenario-opt ${ui.landPick === p.id ? 'sel' : ''}" data-pick="${p.id}"><span class="radio"></span><span><b>${esc(p.title)}</b><small>${esc(p.tagline)}</small></span></button>`).join('')}
      </div>
    </div>
    <div class="landing-actions">
      <button class="btn btn-primary" id="btn-start-full">▶ 새 회차 시작 — 7일 프리시즌</button>
      <button class="btn btn-ghost" id="btn-start-trial">3일 체험 모드 (15분)</button>
    </div>
    <p class="landing-foot">웹(HTML5) · 설치 없이 링크로 플레이 · 오프라인 번들 3종 내장 · BYOK LLM 어댑터(선택) · 모든 인물과 구단은 가상의 오리지널 IP입니다.<br>${archive.length ? `수집한 엔딩 ${archive.length} / 18 — ${archive.slice(-3).map((a) => esc(a.title)).join(' · ')}` : '엔딩 18종 수집 요소가 있습니다.'}</p>
  </div>`;

  $('#btn-continue')?.addEventListener('click', () => { S = saved; ui.tab = 'inbox'; ui.selectedDoc = null; if (S.phase === 'ending') { if (!S.ending) S.ending = computeEnding(S); renderAll(); showEnding(); return; } renderAll(); window.scrollTo({ top: 0 }); });
  $('#scenario-opts').addEventListener('click', (e) => {
    const b = e.target.closest('.scenario-opt'); if (!b) return;
    ui.landPick = b.dataset.pick; sfx('click'); renderLanding();
  });
  $('#btn-start-full').addEventListener('click', () => startGame('full'));
  $('#btn-start-trial').addEventListener('click', () => startGame('trial'));
}

function startGame(mode) {
  const pick = ui.landPick === 'random' ? null : ui.landPick;
  S = createGame({ scenarioId: pick, seed: null, mode });
  save(S);
  ui.tab = 'inbox'; ui.selectedDoc = null;
  document.body.classList.remove('doc-open');
  renderAll();
  window.scrollTo({ top: 0 });
  showIntro();
  sfx('stamp');
}

// ── 인트로 편지 ──────────────────────────────────────────────
function showIntro() {
  const sc = scenarioOf(S);
  const html = `
  <div class="modal-backdrop" data-modal="intro">
    <div class="modal">
      <div class="evening-head"><div class="d">${esc(todayTemplate(S).d)} · ${esc(todayTemplate(S).date)}</div><h2>${esc(sc.intro.title)}</h2></div>
      <div class="paper-inset">${sc.intro.body.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <p class="modal-lead" style="text-align:center">시드 <code>${esc(S.seed)}</code> · ${S.mode === 'trial' ? '3일 체험 모드' : '7일 프리시즌'}</p>
      <button class="btn btn-primary btn-block" id="btn-intro-go">인박스 열기</button>
    </div>
  </div>`;
  openModal(html, { onMount(root) { root.querySelector('#btn-intro-go').addEventListener('click', () => { closeModal(); ui.tab = 'inbox'; renderAll(); }); } });
}

// ── 모달 공통 ────────────────────────────────────────────────
function openModal(html, opts = {}) {
  const root = $('#modal-root');
  root.innerHTML = html;
  const bd = root.firstElementChild;
  if (bd && opts.onMount) opts.onMount(bd);
  if (bd && opts.dismissable !== false) {
    bd.addEventListener('click', (e) => { if (e.target === bd) closeModal(); });
  }
}
function closeModal() { $('#modal-root').innerHTML = ''; }

// ── 인박스 ───────────────────────────────────────────────────
function renderInbox() {
  const tpl = todayTemplate(S);
  const docs = todayDocs(S);
  const unread = docs.filter((d) => !S.readDocs[d.id]).length;
  const list = $('#inbox-list');
  list.innerHTML = `
    <div class="inbox-head"><h2>오늘의 인박스</h2><span class="sub">${docs.length}건 · 안 읽음 ${unread}</span></div>
    <div class="inbox-sub" style="font-size:.8rem;color:var(--cream-soft);margin:-4px 2px 10px">${esc(tpl.headline)}</div>
    ${docs.map((d) => {
      const p = PERSONAS[d.sender]; const k = KIND[d.kind] || KIND.memo;
      const flagged = !!S.flagged[d.id]; const unreadDoc = !S.readDocs[d.id];
      const preview = (d.body && d.body[0] ? d.body[0] : '').replace(/\s+/g, ' ');
      return `<button class="inbox-card ${unreadDoc ? 'unread' : ''} ${flagged ? 'flagged' : ''} ${ui.selectedDoc === d.id ? 'sel' : ''}" data-doc="${d.id}">
        <div class="card-top">
          <span class="avatar" style="background:${p.color}">${esc(p.initial)}</span>
          <span class="card-sender">${esc(p.name)} <small>${esc(p.role)}</small></span>
        </div>
        <div class="card-title">${esc(d.title)}</div>
        <div class="card-preview">${esc(preview)}</div>
        <div class="card-badges">
          <span class="badge badge-${d.priority}">${d.priority === 'high' ? '긴급' : d.priority === 'low' ? '참고' : '보통'}</span>
          <span class="badge badge-normal">${k.ico} ${k.label}</span>
          ${d.consequence ? '<span class="badge badge-conseq">어제의 여파</span>' : ''}
          ${flagged ? '<span class="badge badge-flag">확인 필요</span>' : ''}
          ${d.clue && S.clues[d.clue] ? '<span class="badge badge-clue">단서</span>' : ''}
        </div>
      </button>`;
    }).join('')}`;
  list.querySelectorAll('[data-doc]').forEach((b) => b.addEventListener('click', () => selectDoc(b.dataset.doc)));
  renderDocPane();
}

function selectDoc(docId) {
  ui.selectedDoc = docId;
  const doc = findDoc(S, docId);
  const isNew = !S.readDocs[docId];
  const added = markRead(S, docId);
  if (isNew) sfx('click');
  if (added && doc?.clue) { toast('단서 확보 — ' + scenarioOf(S).clues[doc.clue].label, 'clue'); sfx('clue'); }
  save(S);
  document.body.classList.add('doc-open');
  renderInbox();
  renderTop();
}

function renderDocPane() {
  const pane = $('#doc-pane');
  if (!ui.selectedDoc) {
    pane.className = 'doc-pane empty';
    pane.innerHTML = `<div class="doc-empty">왼쪽에서 문서를 선택하세요.<br>모순되는 문서에 <b>‘확인 필요’</b> 표시를 세우면 단서가 발견됩니다.<br>문서 발신인을 감독실로 불러 <b>추궁·회유·문책</b>하거나,<br>확보한 단서로 <b>교차 대질</b>할 수 있습니다.</div>`;
    return;
  }
  const doc = findDoc(S, ui.selectedDoc);
  if (!doc) { ui.selectedDoc = null; renderDocPane(); return; }
  pane.className = 'doc-pane';
  const p = PERSONAS[doc.sender]; const k = KIND[doc.kind] || KIND.memo;
  const tpl = todayTemplate(S);
  const flagged = !!S.flagged[doc.id];
  const agendaDocs = (tpl.agenda.docIds || []).filter((id) => id !== doc.id);
  const related = agendaDocs.map((id) => findDoc(S, id)).filter(Boolean);
  pane.innerHTML = `
    <button class="doc-back" id="doc-back">← 인박스로</button>
    <div class="doc-paper">
      ${flagged ? '<div class="stamp">확인 필요</div>' : ''}
      <div class="doc-header">
        <span class="avatar lg" style="background:${p.color}">${esc(p.initial)}</span>
        <div class="who"><b>${esc(p.name)}</b><small>${esc(p.role)} · ${esc(tpl.d)} ${esc(tpl.date)}</small></div>
        <span class="doc-kind">${k.ico} ${k.label}</span>
      </div>
      ${doc.consequence ? `<div class="doc-conseq">↳ 어제의 결재가 만든 새 문서</div>` : ''}
      <h2 class="doc-title">${esc(doc.title)}</h2>
      <div class="doc-body">${(doc.body || []).map((t, i) => `<p class="reveal" style="animation-delay:${i * 70}ms">${esc(t)}</p>`).join('')}</div>
      ${(doc.attachments || []).map(renderAttachment).join('')}
      <div class="doc-actions">
        <button class="btn ${flagged ? 'btn-flag-on' : 'btn-paper'}" id="btn-flag">${flagged ? '확인 필요 해제' : '확인 필요 표시'}</button>
        <button class="btn btn-ink" id="btn-talk">${esc(p.short)} 불러 대화</button>
      </div>
      ${related.length ? `<div class="doc-related"><span style="font-size:.76rem;color:var(--ink-soft);align-self:center">관련 문서</span>${related.map((r) => `<button class="chip" data-rel="${r.id}">${esc((PERSONAS[r.sender].short))} · ${esc(r.title.slice(0, 18))}${r.title.length > 18 ? '…' : ''}</button>`).join('')}</div>` : ''}
    </div>`;

  pane.querySelector('#doc-back')?.addEventListener('click', () => closeDocMobile());
  pane.querySelector('#btn-flag').addEventListener('click', () => {
    const res = toggleFlag(S, doc.id);
    save(S); sfx(res.on ? 'stamp' : 'click');
    if (res.on && res.contraHit) {
      toast('모순 발견 — ' + res.contraHit.label, 'expose'); sfx('clue');
      if (res.contraHit.added) toast('단서 확보 — ' + scenarioOf(S).clues[res.contraHit.clue].label, 'clue');
    } else if (res.contraHit) {
      toast('모순 발견 — ' + res.contraHit.label, 'expose');
    } else {
      toast(res.on ? '‘확인 필요’ 표시를 세웠습니다' : '‘확인 필요’ 표시를 해제했습니다');
    }
    renderInbox();
  });
  pane.querySelector('#btn-talk').addEventListener('click', () => openDialogue(doc.sender));
  pane.querySelectorAll('[data-rel]').forEach((b) => b.addEventListener('click', () => selectDoc(b.dataset.rel)));
}

function closeDocMobile() {
  document.body.classList.remove('doc-open');
  ui.selectedDoc = null;
  renderInbox();
}

function renderAttachment(a) {
  if (a.type === 'table') {
    return `<div class="attach"><div class="attach-title">${esc(a.title || '첨부')}</div><table>
      ${a.head ? `<thead><tr>${a.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}
      <tbody>${(a.rows || []).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  return `<div class="attach"><div class="attach-note">${a.title ? `<b>${esc(a.title)}</b><br>` : ''}${esc(a.text || '')}</div></div>`;
}

// ── 안건(결재) ───────────────────────────────────────────────
function renderAgenda() {
  const view = $('#view-agenda');
  const tpl = todayTemplate(S);
  const ag = tpl.agenda;
  const decided = S.decisions[S.dayIndex];
  const cluesHere = S.clueOrder.map((id) => S.clues[id]).filter((c) => ag.docIds.some((did) => { const d = findDoc(S, did); return d && d.clue === c.id; }) || true).slice(-6);

  let html = `<div class="agenda-wrap">
    <div class="agenda-card">
      <div class="agenda-kicker">오늘의 안건 · ${esc(tpl.d)} ${esc(tpl.date)}</div>
      <h2>${esc(ag.title)}</h2>
      <p class="agenda-brief">${esc(ag.brief)}</p>
      <div class="agenda-src">${ag.docIds.map((id) => { const d = findDoc(S, id); if (!d) return ''; return `<button class="src-doc" data-opendoc="${d.id}">${esc(PERSONAS[d.sender].short)} · ${esc(d.title.slice(0, 22))}${d.title.length > 22 ? '…' : ''}</button>`; }).join('')}</div>
    </div>`;

  if (!decided) {
    html += `<div class="agenda-options">${ag.options.map((o) => {
      const pv = previewDecision(S, o);
      const tone = { yes: '윤허', hold: '보류', call: '재조사', blame: '문책', public: '공개' }[o.tone] || '결재';
      return `<button class="opt-card" data-opt="${o.key}">
        <div class="opt-head"><span class="tone tone-${o.tone}">${tone}</span><span class="opt-label">${esc(o.label)}</span></div>
        <div class="opt-preview">
          ${METER_META.map((m) => { const a = pv.arrows[m.id]; const up = a.startsWith('▲'), down = a.startsWith('▼'); return `<span class="pv ${up ? 'up' : down ? 'down' : ''}">${m.label.split(' ')[0]}<b>${a}</b></span>`; }).join('')}
        </div>
        ${pv.strong ? '<div class="opt-note">✦ 확보한 단서와 맞물립니다 — 뜻밖의 결과가 나올 수 있습니다</div>' : ''}
      </button>`;
    }).join('')}</div>
    <p style="font-size:.76rem;color:var(--cream-soft);text-align:center;margin-top:12px">결재는 하루에 한 번. 화살표는 예상 방향일 뿐, 확정된 결과가 아닙니다.</p>`;
  } else {
    const rec = decided;
    html += `<div class="decided-box">
      <h3>오늘의 결재 — ${esc(rec.label)}</h3>
      <p class="decided-outcome">${esc(rec.outcome)}</p>
      <div class="deltas">${METER_META.map((m) => { const d = rec.deltas[m.id] || 0; return `<div class="delta ${d > 0 ? 'up' : d < 0 ? 'down' : 'flat'}"><span>${m.icon} ${m.label}</span><b>${formatDelta(m.id, d)}</b></div>`; }).join('')}</div>
      ${rec.strong ? '<p style="font-size:.76rem;color:#7a2e2a;margin-bottom:10px">✦ 단서가 뒷받침한 결재 — 평소와 다른 결과가 나왔습니다.</p>' : ''}
      <button class="btn btn-primary btn-block" id="btn-next-day">${isLastDay(S) ? '기자회견장으로 →' : '다음 날 아침으로 →'}</button>
    </div>`;
  }
  html += `</div>`;
  view.innerHTML = html;

  view.querySelectorAll('[data-opendoc]').forEach((b) => b.addEventListener('click', () => { ui.tab = 'inbox'; selectDoc(b.dataset.opendoc); renderAll(); }));
  view.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => confirmDecision(b.dataset.opt)));
  view.querySelector('#btn-next-day')?.addEventListener('click', () => goNextDay());
}

function confirmDecision(optKey) {
  const ag = todayTemplate(S).agenda;
  const o = ag.options.find((x) => x.key === optKey);
  if (!o) return;
  sfx('click');
  const html = `<div class="modal-backdrop" data-modal="confirm"><div class="modal">
    <h2>이 결재를 확정하시겠습니까?</h2>
    <div class="paper-inset"><p><b>${esc(o.label)}</b></p><p style="font-size:.82rem;color:#85765f">결재는 되돌릴 수 없으며, 결과는 오늘 저녁 리포트와 내일 아침 문서로 이어집니다.</p></div>
    <div class="modal-close-row"><button class="btn btn-ghost btn-sm" id="cf-cancel">취소</button><button class="btn btn-primary btn-sm" id="cf-ok">결재 확정</button></div>
  </div></div>`;
  openModal(html, { onMount(root) {
    root.querySelector('#cf-cancel').addEventListener('click', closeModal);
    root.querySelector('#cf-ok').addEventListener('click', () => {
      closeModal();
      const res = applyDecision(S, optKey);
      sfx('stamp');
      if (res.clueAdded) toast('단서 확보 — ' + scenarioOf(S).clues[res.clueAdded].label, 'clue');
      // 즉시 엔딩(지표 붕괴)
      if (S.meters.board <= 0 || S.meters.locker <= 0) {
        S.ending = computeEnding(S); S.phase = 'ending';
        save(S);
        renderAll();
        showEvening(res.option, res, true);
      } else {
        save(S);
        ui.tab = 'agenda';
        renderAll();
        showEvening(res.option, res, false);
      }
    });
  } });
}

function showEvening(option, res, immediateEnd) {
  const tpl = todayTemplate(S);
  const nextTpl = isLastDay(S) ? null : scenarioOf(S).days[S.activeDays[S.dayIndex + 1]];
  let teaser = '';
  if (immediateEnd) {
    teaser = `<div class="next-teaser"><span class="ico">⚖</span><span>지표가 무너졌습니다. 오늘의 결재로 회차가 끝납니다.</span></div>`;
  } else if (isLastDay(S)) {
    teaser = `<div class="next-teaser"><span class="ico">📣</span><span>내일 아침, <b>감독실 최종 기자회견</b>이 열립니다.</span></div>`;
  } else if (S.pendingNews) {
    const p = PERSONAS[S.pendingNews.sender] || PERSONAS.reporter;
    teaser = `<div class="next-teaser"><span class="ico">✉</span><span>내일 아침, <b>${esc(p.short)}</b>의 새 문서가 도착합니다 — “${esc(S.pendingNews.title)}”</span></div>`;
  } else if (nextTpl) {
    teaser = `<div class="next-teaser"><span class="ico">✉</span><span>내일 아침, <b>${esc(nextTpl.d)}</b> — ${esc(nextTpl.headline)}</span></div>`;
  }
  const html = `<div class="modal-backdrop" data-modal="evening"><div class="modal">
    <div class="evening-head"><div class="d">EVENING REPORT</div><h2>저녁 리포트 · ${esc(tpl.d)}</h2></div>
    <p class="evening-quote">“${esc(res.outcome)}”</p>
    <div class="deltas">${METER_META.map((m) => { const d = res.deltas[m.id] || 0; return `<div class="delta ${d > 0 ? 'up' : d < 0 ? 'down' : 'flat'}"><span>${m.icon} ${m.label}</span><b>${formatDelta(m.id, d)} → ${m.id === 'budget' ? formatBudget(S.meters[m.id]) : S.meters[m.id]}</b></div>`; }).join('')}</div>
    ${res.strong ? '<p style="font-size:.78rem;color:var(--gold-soft);margin-bottom:8px">✦ 확보한 단서가 결재를 뒷받침했습니다.</p>' : ''}
    ${teaser}
    <button class="btn btn-primary btn-block" id="ev-go" style="margin-top:14px">${immediateEnd || isLastDay(S) ? (immediateEnd ? '엔딩 보기 →' : '기자회견장으로 →') : '다음 날 아침으로 →'}</button>
  </div></div>`;
  openModal(html, { dismissable: false, onMount(root) {
    root.querySelector('#ev-go').addEventListener('click', () => { closeModal(); if (immediateEnd) { showEnding(); } else goNextDay(); });
  } });
}

function goNextDay() {
  const r = advanceDay(S);
  save(S);
  if (r.ended) { showEnding(); return; }
  ui.tab = 'inbox'; ui.selectedDoc = null;
  document.body.classList.remove('doc-open');
  if (ui.chat) closeDialogue(false);
  renderAll();
  const tpl = todayTemplate(S);
  toast(`${tpl.d} 아침 — ${tpl.headline}`);
  sfx('clue');
}

// ── 인물 ─────────────────────────────────────────────────────
function renderPeople() {
  const view = $('#view-people');
  view.innerHTML = `<div class="people-grid">${PERSONA_ORDER.map((id) => {
    const p = PERSONAS[id]; const n = npcState(S, id);
    const used = S.turns[id] || 0; const remain = Math.max(0, TURN_LIMIT - used);
    const mem = n.memory.length ? n.memory.map((m) => `${TOPIC_KO[m.topic] || '일반'}·${INTENT_KO[m.intent] || '질문'}`).join(' → ') : '아직 대화 없음';
    return `<div class="npc-card">
      <div class="npc-top">
        <span class="avatar lg" style="background:${p.color}">${esc(p.initial)}</span>
        <div class="npc-name"><b>${esc(p.name)}</b><small>${esc(p.role)} · ${esc(p.traits)}</small></div>
        <span class="npc-mood">${esc(moodLabel(id, n))}</span>
      </div>
      <div class="npc-want">바라는 것 — ${esc(p.want)}</div>
      <div class="gauges">
        <div class="gauge trust"><span class="g-label">신뢰</span><span class="g-bar"><span class="g-fill" style="width:${n.trust}%"></span></span><span class="g-num">${n.trust}</span></div>
        <div class="gauge susp"><span class="g-label">의심</span><span class="g-bar"><span class="g-fill" style="width:${n.suspicion}%"></span></span><span class="g-num">${n.suspicion}</span></div>
      </div>
      <div class="npc-memory">기억 요약 — ${esc(mem)}</div>
      ${n.exposed ? '<div class="npc-exposed">✦ 진상의 일부가 드러났습니다</div>' : ''}
      <button class="btn btn-ghost btn-sm" data-summon="${id}" ${remain <= 0 ? 'disabled' : ''}>${remain > 0 ? `감독실로 소환 · 오늘 ${remain}턴` : '오늘 면담 종료 — 내일 다시'}</button>
    </div>`;
  }).join('')}</div>`;
  view.querySelectorAll('[data-summon]').forEach((b) => b.addEventListener('click', () => openDialogue(b.dataset.summon)));
}

// ── 대화(감독실) ─────────────────────────────────────────────
function openDialogue(npcId) {
  if (ui.chat) return;
  const p = PERSONAS[npcId]; const n = npcState(S, npcId);
  const root = document.createElement('div');
  root.className = 'chat-backdrop'; root.id = 'chat-backdrop';
  document.body.appendChild(root);
  ui.chat = { npcId, messages: [], turn: 0, busy: false, topic: null };
  // 마지막으로 읽은 문서의 주제를 대화 맥락으로 잡는다
  const readToday = todayDocs(S).filter((d) => S.readDocs[d.id] && d.topic);
  ui.chat.topic = readToday.length ? readToday[readToday.length - 1].topic : null;
  ui.crossOpen = false;

  root.innerHTML = `
    <div class="chat-head">
      <span class="avatar lg" style="background:${p.color}">${esc(p.initial)}</span>
      <div class="who"><b>${esc(p.name)} <small>${esc(p.role)}</small></b><small>${esc(p.style)}</small></div>
      <span class="turn" id="chat-turn">턴 0/${TURN_LIMIT}</span>
      <button class="icon-btn" id="chat-close" aria-label="대화 닫기">✕</button>
    </div>
    <div class="chat-status">
      <div class="gauge trust"><span class="g-label">신뢰</span><span class="g-bar"><span class="g-fill" id="chat-trust" style="width:${n.trust}%"></span></span><span class="g-num" id="chat-trust-num">${n.trust}</span></div>
      <div class="gauge susp"><span class="g-label">의심</span><span class="g-bar"><span class="g-fill" id="chat-susp" style="width:${n.suspicion}%"></span></span><span class="g-num" id="chat-susp-num">${n.suspicion}</span></div>
      <span class="mood" id="chat-mood">${esc(moodLabel(npcId, n))}</span>
    </div>
    <div class="chat-log" id="chat-log"></div>
    <div class="chat-composer" id="chat-composer">
      <div class="choice-row">
        <button class="choice-btn" data-choice="interrogate">추궁<small>사실을 캐묻는다</small></button>
        <button class="choice-btn" data-choice="appease">회유<small>믿음·위로</small></button>
        <button class="choice-btn" data-choice="blame">문책<small>책임 추궁</small></button>
      </div>
      <div class="text-row">
        <input type="text" id="chat-input" placeholder="직접 입력 — 예: '재무 이사는 예산이 동결됐다던데요?'" maxlength="140" autocomplete="off">
        <button class="send-btn" id="chat-send">보내기</button>
      </div>
      <div class="cross-row">
        <button class="cross-btn" id="chat-cross">⤬ 교차 대질 (단서 ${S.clueOrder.length})</button>
        <span style="font-size:.7rem;color:var(--cream-soft)">확보한 단서나 다른 인물의 진술을 들이밀 수 있습니다</span>
      </div>
      <div class="cross-panel" id="cross-panel" hidden></div>
    </div>`;

  root.querySelector('#chat-close').addEventListener('click', () => closeDialogue(true));
  root.querySelectorAll('[data-choice]').forEach((b) => b.addEventListener('click', () => {
    if (ui.chat.busy || turnLeft() <= 0) return;
    const choice = b.dataset.choice;
    const tLabel = ui.chat.topic ? ` · ${TOPIC_KO[ui.chat.topic] || ''}` : '';
    const probe = { interrogate: '그게 사실입니까? 자세히 설명해 주세요.', appease: '저는 당신을 믿습니다. 함께 잘해 봅시다.', blame: '책임을 져야 합니다. 실망했습니다.' }[choice];
    sendMessage({ text: probe, choice, forceTopic: ui.chat.topic || null, display: { interrogate: '[추궁] 사실을 말씀해 보세요.', appease: '[회유] 우리 함께 잘해 봅시다.', blame: '[문책] 책임을 물어야겠습니다.' }[choice] + tLabel });
  }));
  root.querySelector('#chat-send').addEventListener('click', sendFreeText);
  root.querySelector('#chat-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendFreeText(); } });
  root.querySelector('#chat-cross').addEventListener('click', toggleCrossPanel);

  addBubble('npc', openingLine(S, npcId), p.name);
  renderCrossPanel();
  updateChatHeader();
}

function turnLeft() { return TURN_LIMIT - (ui.chat ? ui.chat.turn : 0); }
function updateChatHeader() {
  if (!ui.chat) return;
  const { npcId } = ui.chat; const n = npcState(S, npcId);
  $('#chat-turn').textContent = `턴 ${ui.chat.turn}/${TURN_LIMIT}`;
  $('#chat-trust').style.width = n.trust + '%'; $('#chat-trust-num').textContent = n.trust;
  $('#chat-susp').style.width = n.suspicion + '%'; $('#chat-susp-num').textContent = n.suspicion;
  $('#chat-mood').textContent = moodLabel(npcId, n);
  const over = turnLeft() <= 0;
  document.querySelectorAll('#chat-backdrop [data-choice]').forEach((b) => { b.disabled = over; });
  $('#chat-input').disabled = over; $('#chat-send').disabled = over; $('#chat-cross').disabled = over;
  if (over) {
    let overEl = $('#chat-over');
    if (!overEl) {
      overEl = document.createElement('div'); overEl.id = 'chat-over'; overEl.className = 'turn-over';
      overEl.textContent = '오늘의 면담은 여기까지입니다 — 다음 날 다시 부를 수 있습니다.';
      $('#chat-composer').appendChild(overEl);
    }
  }
}

function addBubble(who, text, mini) {
  const log = $('#chat-log');
  const d = document.createElement('div');
  d.className = 'bubble ' + who;
  if (mini) { const m = document.createElement('span'); m.className = 'mini'; m.textContent = mini; d.appendChild(m); }
  d.appendChild(document.createTextNode(text));
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
  return d;
}
function addSystem(text) { const d = addBubble('system', text); return d; }

function sendFreeText() {
  if (!ui.chat || ui.chat.busy || turnLeft() <= 0) return;
  const input = $('#chat-input');
  const text = (input.value || '').trim();
  if (!text) return;
  input.value = '';
  sendMessage({ text, display: text });
}

function sendMessage({ text, choice, crossClue, forceTopic, display }) {
  if (!ui.chat || ui.chat.busy) return;
  const { npcId } = ui.chat; const p = PERSONAS[npcId];
  ui.chat.busy = true;
  addBubble('player', display || text);
  const typing = addBubble('npc', '…', p.name); typing.classList.add('typing');

  const res = respond(S, npcId, { text, choice, crossClue, forceTopic });
  if (res.topic) ui.chat.topic = res.topic;
  ui.chat.turn += 1;
  S.turns[npcId] = (S.turns[npcId] || 0) + 1;
  save(S);

  setTimeout(() => {
    typing.remove();
    addBubble('npc', res.text, p.name);
    // 변화 수치(의심·신뢰) 표시
    const dl = document.createElement('div');
    dl.className = 'chat-deltas';
    if (res.deltas.dTrust) dl.innerHTML += `<span>신뢰 ${res.deltas.dTrust > 0 ? '+' : ''}${res.deltas.dTrust}</span>`;
    if (res.deltas.dSusp) dl.innerHTML += `<span>의심 ${res.deltas.dSusp > 0 ? '+' : ''}${res.deltas.dSusp}</span>`;
    if (dl.innerHTML) $('#chat-log').appendChild(dl);
    for (const t of res.toasts) { toast(t.text, t.kind); }
    if (res.toasts.some((t) => t.kind === 'clue')) sfx('clue');
    else if (res.exposed) sfx('stamp'); else sfx('tap');
    ui.chat.busy = false;
    updateChatHeader();
    renderCrossPanel();
    if (turnLeft() <= 0) addSystem('오늘의 면담은 여기까지입니다. 대화 내용은 이 인물의 기억에 남습니다.');
  }, 320);
}

function toggleCrossPanel() {
  ui.crossOpen = !ui.crossOpen;
  $('#cross-panel').hidden = !ui.crossOpen;
  if (ui.crossOpen) renderCrossPanel();
}
function renderCrossPanel() {
  const panel = $('#cross-panel'); if (!panel) return;
  if (!S.clueOrder.length) { panel.innerHTML = `<span style="font-size:.76rem;color:var(--cream-soft)">아직 확보한 단서가 없습니다. 문서를 읽고 ‘확인 필요’ 표시를 세우거나 대화로 추궁하세요.</span>`; return; }
  panel.innerHTML = S.clueOrder.map((id) => { const c = S.clues[id]; return `<button class="chip chip-clue" data-clue="${id}">${esc(c.label)}</button>`; }).join('');
  panel.querySelectorAll('[data-clue]').forEach((b) => b.addEventListener('click', () => {
    if (ui.chat.busy || turnLeft() <= 0) return;
    const c = S.clues[b.dataset.clue];
    ui.chat.busy = false;
    ui.crossOpen = false; panel.hidden = true;
    sendMessage({ text: c.full, crossClue: b.dataset.clue, display: `[교차 대질] ${c.full}` });
  }));
}

function closeDialogue(rerender) {
  const el = $('#chat-backdrop');
  if (el) el.remove();
  ui.chat = null;
  if (rerender !== false) { renderPeople(); renderInbox(); }
}

// ── 기록 ─────────────────────────────────────────────────────
function renderLog() {
  const view = $('#view-log');
  const sc = scenarioOf(S);
  const decs = Object.values(S.decisions);
  view.innerHTML = `<div class="log-wrap">
    <div class="panel">
      <h3>이번 회차</h3>
      <div class="meta-line">
        판 — <b>${esc(sc.title)}</b> (${esc(sc.tagline)})<br>
        시드 — <code>${esc(S.seed)}</code> · 모드 — ${S.mode === 'trial' ? '3일 체험' : '7일 프리시즌'} · 진행 — ${S.dayIndex + 1}/${totalDays(S)}일<br>
        확보 단서 ${S.clueOrder.length}개 · 결재 ${decs.length}건 · 대화 ${S.dialogueCount || 0}턴
      </div>
    </div>
    <div class="panel">
      <h3>결재 기록</h3>
      ${decs.length ? decs.map((r) => `<div class="log-item"><div class="d">${esc(r.d)} · ${esc(r.agendaTitle)}</div><div class="t">${esc(r.label)}</div><div class="o">${esc(r.outcome)}</div></div>`).join('') : '<p class="meta-line">아직 결재한 안건이 없습니다.</p>'}
    </div>
    <div class="panel">
      <h3>확보한 단서 (${S.clueOrder.length})</h3>
      <div class="log-clues">${S.clueOrder.length ? S.clueOrder.map((id) => `<div class="log-clue"><span>◆</span>${esc(S.clues[id].label)} <small style="color:var(--cream-soft)">— ${esc(S.clues[id].source)} · ${esc(S.clues[id].day)}일차</small></div>`).join('') : '<p class="meta-line">아직 단서가 없습니다.</p>'}</div>
    </div>
  </div>`;
}

// ── 엔딩 ─────────────────────────────────────────────────────
function showEnding() {
  if (!S.ending) { S.ending = computeEnding(S); S.phase = 'ending'; save(S); }
  const e = S.ending;
  addArchive(e);
  const sc = scenarioOf(S);
  const decs = Object.values(S.decisions);
  const existing = $('#ending-screen'); if (existing) existing.remove();
  const root = document.createElement('div');
  root.className = 'ending-screen'; root.id = 'ending-screen';
  root.innerHTML = `<div class="ending-inner">
    <span class="ending-badge">${esc(e.badge)}</span>
    <h1 class="ending-title">${esc(e.title)}</h1>
    <div class="ending-scenario">판 — ${esc(e.scenarioTitle)} · 시드 ${esc(S.seed)}</div>
    <div class="ending-speech">${esc(endingSpeech(S, e))}</div>
    <div class="ending-stats">
      ${METER_META.map((m) => `<div class="end-stat"><small>${m.icon} ${m.label}</small><b>${m.id === 'budget' ? formatBudget(S.meters[m.id]) : S.meters[m.id] + ' / 100'}</b></div>`).join('')}
      <div class="end-stat"><small>◆ 확보 단서</small><b>${S.clueOrder.length}개</b></div>
      <div class="end-stat"><small>⚖ 결재</small><b>${decs.length}건</b></div>
    </div>
    <div class="ending-decs">
      <h3>7일의 결재 기록</h3>
      ${decs.map((r) => `<div class="ending-dec"><div class="d">${esc(r.d)} · ${esc(r.agendaTitle)}</div><div class="t">${esc(r.label)}</div><div class="o">${esc(r.outcome)}</div></div>`).join('')}
    </div>
    <p class="meta-line" style="margin-bottom:14px">숨은 진상 — ${esc(sc.spoiler)}</p>
    <div class="ending-actions">
      <button class="btn btn-primary" id="end-new">새 회차 시작 — 다른 진상에 도전</button>
      <button class="btn btn-ghost" id="end-log">기록·진상 다시 보기</button>
    </div>
  </div>`;
  document.body.appendChild(root);
  root.querySelector('#end-new').addEventListener('click', () => {
    root.remove(); clearSave(); S = null; ui.tab = 'inbox'; ui.selectedDoc = null; ui.landPick = 'random';
    renderAll();
  });
  root.querySelector('#end-log').addEventListener('click', () => {
    root.remove(); ui.tab = 'log'; renderAll();
  });
  sfx('stamp');
}

// ── 설정 ─────────────────────────────────────────────────────
function openSettings() {
  const html = `<div class="modal-backdrop" data-modal="settings"><div class="modal">
    <h2>설정</h2>
    <div class="setting-row"><span>글자 크기</span><span class="seg"><button data-font="normal" class="${settings.font === 'normal' ? 'on' : ''}">기본</button><button data-font="large" class="${settings.font === 'large' ? 'on' : ''}">크게</button></span></div>
    <div class="setting-row"><span>효과음</span><span class="seg"><button data-sound="on" class="${settings.sound ? 'on' : ''}">켜짐</button><button data-sound="off" class="${!settings.sound ? 'on' : ''}">꺼짐</button></span></div>
    ${S ? `<div class="setting-row"><span>회차</span><span class="meta-line" style="text-align:right"><code>${esc(S.seed)}</code><br>${esc(scenarioOf(S).title)} · ${esc(dayLabel(S))}</span></div>` : ''}
    <div class="setting-row"><span>오프라인 안내</span><span class="meta-line" style="text-align:right">단일 HTML5 앱 · 번들 시나리오 3종 내장<br>BYOK LLM 어댑터는 키 설정 시에만 사용</span></div>
    <div class="setting-row"><span>저장 데이터</span><button class="btn btn-danger btn-sm" id="set-reset">현재 회차 지우기</button></div>
    <div class="modal-close-row"><button class="btn btn-ghost btn-sm" id="set-close">닫기</button></div>
  </div></div>`;
  openModal(html, { onMount(root) {
    root.querySelectorAll('[data-font]').forEach((b) => b.addEventListener('click', () => { settings.font = b.dataset.font; saveSettings(); applySettings(); closeModal(); openSettings(); }));
    root.querySelectorAll('[data-sound]').forEach((b) => b.addEventListener('click', () => { settings.sound = b.dataset.sound === 'on'; saveSettings(); closeModal(); openSettings(); }));
    root.querySelector('#set-close').addEventListener('click', closeModal);
    root.querySelector('#set-reset').addEventListener('click', () => {
      clearSave(); S = null; closeModal(); ui.tab = 'inbox'; ui.selectedDoc = null; document.body.classList.remove('doc-open'); renderAll();
    });
  } });
}

// ── 전체 렌더 ────────────────────────────────────────────────
function renderAll() {
  renderTop();
  const hasGame = !!S;
  $('#landing').hidden = hasGame;
  ['inbox', 'agenda', 'people', 'log'].forEach((v) => { $('#view-' + v).hidden = !hasGame || ui.tab !== v; });
  if (!hasGame) {
    $('#header-stack').hidden = true;
    document.body.classList.remove('doc-open');
    renderLanding();
    return;
  }
  $('#tab-inbox').classList.toggle('active', ui.tab === 'inbox');
  if (ui.tab === 'inbox') { renderInbox(); }
  else if (ui.tab === 'agenda') { renderAgenda(); }
  else if (ui.tab === 'people') { renderPeople(); }
  else if (ui.tab === 'log') { renderLog(); }
}

// ── 이벤트 바인딩 ─────────────────────────────────────────────
function bindEvents() {
  document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => {
    const t = b.dataset.tab;
    if (t === 'inbox') document.body.classList.remove('doc-open');
    ui.tab = t; sfx('click'); renderAll();
    window.scrollTo({ top: 0 });
  }));
  $('#btn-settings').addEventListener('click', openSettings);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ui.chat) closeDialogue(true); });
}

// ── 부트 ─────────────────────────────────────────────────────
function boot() {
  loadSettings(); applySettings(); bindEvents();
  // 저장된 회차가 있으면 랜딩의 ‘이어하기’ 버튼으로 이어서 진행한다.
  S = null;
  renderAll();
  if ('serviceWorker' in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloaded) return;
      reloaded = true; location.reload(); // 새 버전 배포 시 자동 새로고침
    });
    window.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('sw.js');
        if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              nw.postMessage({ type: 'SKIP_WAITING' });
            }
          });
        });
        setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
      } catch (e) {}
    });
  }
}
boot();
