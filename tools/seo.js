// ==============================
//  검색엔진 최적화(SEO) 정리 도구 — bump-version.sh 가 자동으로 실행
//  구글 SEO 기본 가이드 + 네이버 서치어드바이저 가이드 기준
//  - 직접 쓴 페이지(메인·소개·문의·개인정보·칼럼)의 <head> 검색 정보를 한 형식으로 맞춤
//    canonical, og:*, twitter:*, 구조화 데이터(JSON-LD: WebSite·Organization·Article·BreadcrumbList)
//  - <meta charset> 를 <head> 맨 앞으로 (분석 스크립트보다 먼저)
//  - 칼럼 전체 본문을 담은 RSS(rss.xml) 생성 — 네이버 권장
//  페이지 제목·설명은 각 파일의 <title>, <meta name="description"> 을 그대로 씁니다.
// ==============================
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(read('js/config.js').split('// ---------- 다크/라이트 모드')[0], ctx);
const C = ctx.SITE_CONFIG, SITE = C.siteUrl, NAME = C.siteName;
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const unesc = (s) => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const ORG = { '@type': 'Organization', name: NAME, url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/icon-512.png', width: 512, height: 512 } };
const crumb = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const RSS_LINK = `<link rel="alternate" type="application/rss+xml" title="${esc(NAME)} 심리 칼럼" href="${SITE}/rss.xml">`;

// 페이지 목록
const arts = fs.readdirSync(path.join(ROOT, 'articles')).filter((f) => f.endsWith('.html') && f !== 'index.html');
const pages = [
  { f: 'index.html', u: '/', kind: 'home' },
  { f: 'about.html', u: '/about', kind: 'about' },
  { f: 'contact.html', u: '/contact', kind: 'contact' },
  { f: 'privacy.html', u: '/privacy', kind: 'page' },
  { f: 'articles/index.html', u: '/articles/', kind: 'artindex' },
  ...arts.map((a) => ({ f: 'articles/' + a, u: '/articles/' + a.replace(/\.html$/, ''), kind: 'article', slug: a.replace(/\.html$/, '') })),
];

// <head> 맨 앞에 charset (base 가 있으면 그 다음)
function charsetFirst(s) {
  s = s.replace(/\n?<meta charset="UTF-8">/i, '');
  return s.replace(/<head>\n(<base href="[^"]*">\n)?/, (m, b) => `<head>\n${b || ''}<meta charset="UTF-8">\n`);
}
const strip = (s) => s
  .replace(/\n?<!--SEO-->[\s\S]*?<!--\/SEO-->/g, '')
  .replace(/\n?<link rel="canonical"[^>]*>/g, '')
  .replace(/\n?<meta (property="og:|name="twitter:)[^>]*>/g, '')
  .replace(/\n?<link rel="alternate" type="application\/rss\+xml"[^>]*>/g, '')
  .replace(/\n?<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');

const feed = [];
for (const p of pages) {
  let s = read(p.f);
  const title = unesc(/<title>(.*?)<\/title>/.exec(s)[1]);
  const desc = unesc(/<meta name="description" content="(.*?)">/.exec(s)[1]);
  const short = title.split(' | ')[0];
  const oldLd = /"datePublished":\s*"([\d-]+)"/.exec(s);
  const pub = oldLd ? oldLd[1] : null;
  const mod = (/"dateModified":\s*"([\d-]+)"/.exec(s) || [])[1] || pub;
  const url = SITE + p.u;
  const img = p.kind === 'article' && fs.existsSync(path.join(ROOT, 'og/articles', p.slug + '.png')) ? `${SITE}/og/articles/${p.slug}.png` : `${SITE}/og.png`;
  const ogTitle = p.kind === 'home' ? NAME : p.kind === 'article' ? short : `${short} - ${NAME}`; // 소개·문의 같은 짧은 제목엔 사이트 이름을 붙임

  const tags = [
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="${p.kind === 'article' ? 'article' : 'website'}">`,
    `<meta property="og:site_name" content="${esc(NAME)}">`,
    `<meta property="og:locale" content="ko_KR">`,
    `<meta property="og:title" content="${esc(ogTitle)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${img}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(ogTitle)}">`,
    ...(p.kind === 'article' && pub ? [`<meta property="article:published_time" content="${pub}T09:00:00+09:00">`, `<meta property="article:modified_time" content="${mod}T09:00:00+09:00">`] : []),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(ogTitle)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    `<meta name="twitter:image" content="${img}">`,
    RSS_LINK,
  ];
  const lds = [];
  if (p.kind === 'home') {
    lds.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, alternateName: ['테스트할래말래', C.titleSuffix], url: SITE + '/', inLanguage: 'ko', description: desc, publisher: ORG });
    lds.push(Object.assign({ '@context': 'https://schema.org' }, ORG));
  } else if (p.kind === 'article') {
    lds.push({ '@context': 'https://schema.org', '@type': 'Article', headline: short, description: desc, image: [img], datePublished: pub, dateModified: mod, inLanguage: 'ko', author: { '@type': 'Organization', name: NAME, url: SITE + '/about' }, publisher: ORG, mainEntityOfPage: url });
    lds.push(crumb([['홈', '/'], ['심리 칼럼', '/articles/'], [short, p.u]]));
  } else {
    const type = { about: 'AboutPage', contact: 'ContactPage', artindex: 'CollectionPage' }[p.kind] || 'WebPage';
    lds.push({ '@context': 'https://schema.org', '@type': type, name: short, description: desc, url, inLanguage: 'ko', isPartOf: { '@type': 'WebSite', name: NAME, url: SITE + '/' } });
    lds.push(crumb([['홈', '/'], [short, p.u]]));
  }
  const block = `<!--SEO-->\n${tags.join('\n')}\n${lds.map(ld).join('\n')}\n<!--/SEO-->`;
  s = charsetFirst(strip(s));
  s = s.replace(/(<meta name="description" content=".*?">)/, `$1\n${block}`);
  fs.writeFileSync(path.join(ROOT, p.f), s);

  if (p.kind === 'article') {
    const main = /<main[^>]*>([\s\S]*?)<\/main>/.exec(s)[1]
      .replace(/<p class="small"><a href="[^"]*">심리 칼럼<\/a>[^<]*<\/p>/, '')
      .replace(/(href|src)="(?!https?:|#|mailto:)\/?([^"]*)"/g, (m, a, u) => `${a}="${SITE}/${u}"`)
      .trim();
    feed.push({ title: short, url, desc, body: main, pub: pub || '2026-12-09' });
  }
}

// RSS 2.0 (최신 글 순, 본문 전체 포함)
feed.sort((a, b) => b.pub.localeCompare(a.pub) || a.title.localeCompare(b.title));
const rfc = (d) => new Date(d + 'T09:00:00+09:00').toUTCString().replace('GMT', '+0000');
const cdata = (s) => '<![CDATA[' + s.replace(/]]>/g, ']]]]><![CDATA[>') + ']]>';
fs.writeFileSync(path.join(ROOT, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
<title>${esc(NAME)} 심리 칼럼</title>
<link>${SITE}/</link>
<description>심리테스트 결과를 더 깊이 이해할 수 있도록 심리학 연구를 쉽게 풀어 쓴 칼럼</description>
<language>ko</language>
<atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
<lastBuildDate>${rfc(feed[0].pub)}</lastBuildDate>
${feed.map((i) => `<item>
<title>${esc(i.title)}</title>
<link>${i.url}</link>
<guid isPermaLink="true">${i.url}</guid>
<pubDate>${rfc(i.pub)}</pubDate>
<description>${cdata(i.body)}</description>
</item>`).join('\n')}
</channel>
</rss>
`);
console.log(`seo ${pages.length} pages, rss ${feed.length} items`);
