// 결과별 참여 통계 (Cloudflare Pages Function + D1)
// 필요: Pages 프로젝트 설정 > Bindings 에 D1 데이터베이스를 변수 이름 DB 로 연결
const ID = /^[a-z0-9_-]{1,40}$/i;
const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', ...extra },
});
let ready = false;
async function init(db) {
  if (ready) return;
  await db.prepare('CREATE TABLE IF NOT EXISTS result_counts (test TEXT NOT NULL, result TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (test, result))').run();
  ready = true;
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ error: 'not configured' }, 503);
  const test = new URL(request.url).searchParams.get('test') || '';
  if (!ID.test(test)) return json({ error: 'bad test' }, 400);
  await init(env.DB);
  const { results } = await env.DB.prepare('SELECT result, n FROM result_counts WHERE test = ?').bind(test).all();
  const counts = {};
  let total = 0;
  for (const r of results) { counts[r.result] = r.n; total += r.n; }
  return json({ test, total, counts }, 200, { 'cache-control': 'public, max-age=60' });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'not configured' }, 503);
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400); }
  const { test, result } = body || {};
  if (!ID.test(test || '') || !ID.test(result || '')) return json({ error: 'bad input' }, 400);
  await init(env.DB);
  await env.DB.prepare('INSERT INTO result_counts (test, result, n) VALUES (?, ?, 1) ON CONFLICT(test, result) DO UPDATE SET n = n + 1').bind(test, result).run();
  return json({ ok: true });
}
