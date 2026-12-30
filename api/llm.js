// 《감독실 인박스》 — 선택적 LLM 어댑터 (서버리스 함수, Vercel Node)
// 키가 설정되지 않으면 clients 는 503 {ok:false, offline:true} 를 받고,
// 게임은 클라이언트 내장 오프라인 엔진(번들 시나리오 3종 + 규칙·NLP 대화 엔진)으로 그대로 동작한다.
//
// 환경 변수(선택):
//   LLM_API_KEY   (또는 OPENAI_API_KEY) — OpenAI 호환 API 키
//   LLM_BASE_URL  — 기본 https://api.openai.com/v1
//   LLM_MODEL     — 기본 gpt-4o-mini

const DEFAULT_BASE = 'https://api.openai.com/v1';
const DEFAULT_MODEL = 'gpt-4o-mini';

const SYSTEM_GUARD = [
  '너는 축구 구단 시뮬레이션 게임 《감독실 인박스》의 오프라인 보조 엔진이다.',
  '세계관은 완전 가상의 리그 "코리아 세컨드 디비전", 클럽 "한강 유나이티드"다.',
  '실존 구단·리그·선수·감독·기자·브랜드 이름을 절대 쓰지 않는다.',
  '욕설·비하·성적·정치·실존 인물 관련 내용을 쓰지 않는다.',
  '항상 한국어로, 짧고 자연스러운 구단 내부 문서/대사 톤으로 답한다.'
].join(' ');

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  const key = process.env.LLM_API_KEY || process.env.OPENAI_API_KEY || '';
  const base = (process.env.LLM_BASE_URL || DEFAULT_BASE).replace(/\/$/, '');
  const model = process.env.LLM_MODEL || DEFAULT_MODEL;

  if (req.method === 'GET') {
    return json(res, 200, {
      ok: true, available: !!key, engine: key ? 'llm' : 'bundled-offline',
      model: key ? model : null, scenarios: ['A', 'B', 'C']
    });
  }
  if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'method_not_allowed' });
  if (!key) {
    // 키 미설정 → 클라이언트는 오프라인 번들 엔진으로 매끄럽게 폴백
    return json(res, 503, { ok: false, offline: true, engine: 'bundled-offline', fallback: true });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const messages = Array.isArray(body?.messages) ? body.messages.slice(0, 12) : [];
  const userPrompt = messages.filter((m) => m && typeof m.content === 'string').map((m) => `${m.role || 'user'}: ${m.content}`).join('\n');
  if (!userPrompt) return json(res, 400, { ok: false, error: 'empty_prompt' });

  const payload = {
    model,
    temperature: typeof body.temperature === 'number' ? Math.max(0, Math.min(1.2, body.temperature)) : 0.8,
    max_tokens: Math.min(600, body.max_tokens || 350),
    messages: [
      { role: 'system', content: SYSTEM_GUARD },
      ...messages,
      { role: 'user', content: userPrompt.slice(-3000) }
    ]
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const r = await fetch(base + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!r.ok) return json(res, 502, { ok: false, offline: false, error: 'upstream_' + r.status });
    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content || '';
    return json(res, 200, { ok: true, text: String(text).slice(0, 2000), model });
  } catch (e) {
    return json(res, 504, { ok: false, offline: false, error: 'timeout_or_network' });
  }
}
