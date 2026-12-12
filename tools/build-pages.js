// ==============================
//  테스트별 정적 페이지 생성기
//  실행: node tools/build-pages.js
//  - <id>/index.html : 테스트마다 고유한 제목·설명·공유 이미지(og/<id>.png) + 검색엔진이 읽을 수 있는 본문
//  - sitemap.xml 갱신
//  공유 이미지는 tools/make-og.js 로 만듭니다.
// ==============================
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// 데이터 파일 불러오기
const ctx = { window: {}, console };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['js/config.js', 'js/tests.js', 'js/tests-sci.js', 'js/tests-more.js', 'js/tests-psy.js', 'js/tests-fun.js', 'js/tests-mbti.js']) {
  let src = read(f);
  if (f === 'js/config.js') src = src.split('// ---------- 다크/라이트 모드')[0];
  vm.runInContext(src, ctx, { filename: f });
}
const C = ctx.SITE_CONFIG, TESTS = ctx.TESTS;
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

const tpl = read('test.html');
const TOKEN = '<!--TEST-->';
let made = 0;
for (const t of TESTS) {
  const qs = t.items || t.questions || [];
  const title = `${t.title} | ${C.titleSuffix || C.siteName}`;
  const url = `${C.siteUrl}/${t.id}/`;
  const desc = `${t.desc} · ${qs.length}문항 무료 심리테스트`;
  const results = Object.values(t.results);
  const body = `<section class="intro static-intro">
    <p class="small">${esc(t.cat)} · ${qs.length}문항</p>
    <h1>${esc(t.title)}</h1>
    <p>${esc(t.desc)}</p>
    ${t.about ? `<h2>이 테스트로 알 수 있는 것</h2><ul>${t.about.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
    ${t.source ? `<h2>근거 이론</h2><p>${esc(t.source)}</p>` : ''}
    ${t.guide ? `<p>${esc(t.guide)}</p>` : ''}
    <h2>결과 유형 ${results.length}가지</h2>
    <ul>${results.map((r) => `<li><b>${esc(r.title)}</b> — ${esc(r.sub)}</li>`).join('')}</ul>
    <h2>문항 미리보기</h2>
    <ol>${qs.slice(0, 5).map((q) => `<li>${esc(q.q)}</li>`).join('')}</ol>
    <p><a href="/${t.id}/">테스트 시작하기</a> · <a href="/">다른 테스트 보기</a></p>
    ${(() => { const r = ctx.RELATED_ARTICLES[t.id] || ctx.DEFAULT_ARTICLE; return `<p>함께 읽으면 좋은 심리 칼럼: <a href="/articles/${r[0]}">${esc(r[1])}</a></p>`; })()}
  </section>`;
  let html = tpl
    .replace('<head>', `<head>\n<base href="../">`)
    .replace(/<meta name="robots" content="noindex">\n?/, '')
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>\n<link rel="canonical" href="${url}">`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${esc(t.title)}">\n<meta property="og:url" content="${url}">`)
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${esc(t.desc)}">`)
    .replace(/<meta property="og:image" content=".*?">/, `<meta property="og:image" content="${C.siteUrl}/og/${t.id}.png">\n<meta property="og:image:alt" content="${esc(t.title)}">`)
    .replace(/<meta name="twitter:title" content=".*?">/, `<meta name="twitter:title" content="${esc(t.title)}">`)
    .replace(/<meta name="twitter:description" content=".*?">/, `<meta name="twitter:description" content="${esc(t.desc)}">`)
    .replace(/<meta name="twitter:image" content=".*?">/, `<meta name="twitter:image" content="${C.siteUrl}/og/${t.id}.png">\n<link rel="alternate" type="application/rss+xml" title="${esc(C.siteName)} 심리 칼럼" href="${C.siteUrl}/rss.xml">`)
    .replace('<main class="narrow" id="app"></main>', `<main class="narrow" id="app">${body}</main>\n<script>window.TEST_ID = ${JSON.stringify(t.id)};</script>`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Quiz', name: t.title, description: t.desc, url, inLanguage: 'ko', about: t.cat, numberOfQuestions: qs.length, isAccessibleForFree: true, publisher: { '@type': 'Organization', name: C.siteName, url: C.siteUrl + '/' } })}</script>\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '홈', item: C.siteUrl + '/' }, { '@type': 'ListItem', position: 2, name: t.title, item: url }] })}</script>\n</head>`);
  fs.mkdirSync(path.join(ROOT, t.id), { recursive: true });
  fs.writeFileSync(path.join(ROOT, t.id, 'index.html'), html);
  made++;
}

// 메인 페이지: 자바스크립트 없이도 읽히는 전체 테스트 목록 (검색로봇용, 화면에서는 JS 목록으로 바뀜)
{
  const cats = ctx.CATEGORIES.filter((c) => c !== '전체');
  const list = cats.map((c) => {
    const arr = TESTS.filter((t) => t.cat === c);
    return arr.length ? `<h2 class="sec-title">${esc(c)} 테스트 <small>${arr.length}개</small></h2><ul class="static-list">${arr.map((t) => `<li><a href="/${t.id}/"><b>${esc(t.title)}</b><small>${esc(t.desc)}</small></a></li>`).join('')}</ul>` : '';
  }).join('');
  const home = read('index.html').replace(/<!--STATIC-LIST-->[\s\S]*?<!--\/STATIC-LIST-->/, `<!--STATIC-LIST-->${list}<!--/STATIC-LIST-->`);
  fs.writeFileSync(path.join(ROOT, 'index.html'), home);
}

// 사이트맵
const today = new Date().toISOString().slice(0, 10);
const arts = fs.existsSync(path.join(ROOT, 'articles')) ? fs.readdirSync(path.join(ROOT, 'articles')).filter((f) => f.endsWith('.html')) : [];
const urls = ['', 'about', 'contact', 'privacy', ...arts.map((f) => 'articles/' + (f === 'index.html' ? '' : f.replace(/\.html$/, ''))), ...TESTS.map((t) => t.id + '/')];
// lastmod: 페이지 내용이 실제로 바뀐 날만 갱신 (버전 번호 ?v= 는 무시)
const LM = path.join(__dirname, 'lastmod.json');
const lm = fs.existsSync(LM) ? JSON.parse(fs.readFileSync(LM, 'utf8')) : {};
const fileOf = (u) => u === '' ? 'index.html' : u.endsWith('/') ? u + 'index.html' : u + '.html';
const hash = (s) => require('crypto').createHash('sha1').update(s.replace(/\?v=\d+/g, '')).digest('hex').slice(0, 12);
for (const u of urls) {
  const f = path.join(ROOT, fileOf(u));
  const h = fs.existsSync(f) ? hash(fs.readFileSync(f, 'utf8')) : '';
  if (!lm[u] || lm[u].h !== h) lm[u] = { h, d: today };
}
fs.writeFileSync(LM, JSON.stringify(lm, null, 1));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${C.siteUrl}/${u}</loc><lastmod>${lm[u].d}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(`pages ${made}, sitemap ${urls.length} urls`);
