// ==============================
//  칼럼별 공유 이미지(og/articles/<글>.png, 1200x630) 생성기
//  네이버 가이드: 페이지마다 그 페이지를 대표하는 고유 이미지 권장
//  실행: 사이트 폴더에서 python3 -m http.server 8765 를 켠 뒤  node tools/make-og-articles.js
//  만든 뒤 ./bump-version.sh 를 실행하면 각 칼럼의 og:image 에 반영됩니다.
// ==============================
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'og', 'articles');
const COLORS = ['#ff8a4c', '#7048e8', '#1c7ed6', '#0ca678', '#e64980', '#f59f00', '#5c7cfa', '#20c997'];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const logo = fs.readFileSync(path.join(ROOT, 'favicon.svg'), 'utf8');
  const arts = fs.readdirSync(path.join(ROOT, 'articles')).filter((f) => f.endsWith('.html') && f !== 'index.html');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1200);
  for (const [i, f] of arts.entries()) {
    const s = fs.readFileSync(path.join(ROOT, 'articles', f), 'utf8');
    const h1 = /<h1>(.*?)<\/h1>/.exec(s)[1];
    const sub = (/<main[^>]*>[\s\S]*?<\/h1>\s*<p><b>(.*?)<\/b><\/p>/.exec(s) || [0, ''])[1];
    const c = COLORS[i % COLORS.length];
    await p.evaluate(({ h1, sub, c, logo }) => {
      document.documentElement.dataset.theme = 'light';
      document.body.innerHTML = `<div style="width:1200px;height:630px;box-sizing:border-box;padding:70px 80px;background:${c};font-family:'Pretendard Variable',Pretendard,sans-serif;position:relative;overflow:hidden;color:#fff">
        <div style="position:absolute;right:-140px;bottom:-200px;width:620px;height:620px;border-radius:50%;background:rgba(255,255,255,.14)"></div>
        <div style="position:absolute;right:80px;bottom:70px;width:170px;height:170px;transform:rotate(8deg)">${logo}</div>
        <span style="display:inline-block;background:rgba(0,0,0,.22);font-weight:800;font-size:26px;padding:9px 20px;border-radius:99px">심리 칼럼</span>
        <div style="font-size:${h1.length > 22 ? 58 : 68}px;font-weight:900;line-height:1.2;letter-spacing:-.03em;margin-top:34px;max-width:900px;word-break:keep-all">${h1}</div>
        <div style="font-size:28px;line-height:1.45;margin-top:22px;max-width:820px;opacity:.92;word-break:keep-all">${sub}</div>
        <div style="position:absolute;left:80px;bottom:62px;font-family:Jua,sans-serif;font-size:34px">테스트 할래말래</div>
      </div>`;
    }, { h1, sub, c, logo });
    await p.waitForTimeout(250);
    await p.screenshot({ path: path.join(OUT, f.replace(/\.html$/, '.png')), clip: { x: 0, y: 0, width: 1200, height: 630 } });
    process.stdout.write(f + ' ');
  }
  await b.close(); console.log('\ndone', arts.length);
})();
