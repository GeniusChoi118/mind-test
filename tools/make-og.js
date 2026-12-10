// ==============================
//  테스트별 공유 이미지(og/<id>.png, 1200x630) 생성기
//  필요: playwright (npm i playwright && npx playwright install chromium)
//  실행: 사이트 폴더에서 python3 -m http.server 8765 를 켠 뒤  node tools/make-og.js
// ==============================
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'og');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('http://localhost:8765/index.html');
  await p.waitForTimeout(1500);
  const ids = await p.evaluate(() => TESTS.map((t) => t.id));
  for (const id of ids) {
    await p.evaluate((id) => {
      const t = TESTS.find((x) => x.id === id), sci = !!t.source;
      const qn = (t.items || t.questions).length;
      document.documentElement.dataset.theme = 'light';
      document.body.innerHTML = `<div id="og" style="width:1200px;height:630px;display:flex;align-items:center;gap:56px;padding:0 70px;box-sizing:border-box;background:${shade(t.color, .82)};font-family:Pretendard,sans-serif;overflow:hidden;position:relative">
        <div style="position:absolute;right:-120px;top:-160px;width:520px;height:520px;border-radius:50%;background:${shade(t.color, .6)};opacity:.6"></div>
        <div style="flex:none;width:390px;height:520px;border-radius:28px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.22);transform:rotate(-3deg);background:#fff">${coverSVG(t)}</div>
        <div style="position:relative;flex:1;color:#1b1b1f">
          <div style="display:flex;gap:10px;margin-bottom:22px">
            <span style="background:#1b1b1f;color:#fff;font-weight:800;font-size:24px;padding:8px 18px;border-radius:99px">${t.cat}</span>
            ${sci ? '<span style="background:#fff;font-weight:800;font-size:24px;padding:8px 18px;border-radius:99px">연구 기반</span>' : ''}
          </div>
          <div style="font-size:${t.title.length > 14 ? 54 : 64}px;font-weight:900;line-height:1.18;letter-spacing:-.03em;word-break:keep-all">${t.title}</div>
          <div style="font-size:28px;line-height:1.45;margin-top:20px;color:#4a4a55;word-break:keep-all">${t.desc}</div>
          <div style="display:flex;align-items:center;gap:14px;margin-top:34px">
            <span style="background:${t.color};color:#fff;font-weight:800;font-size:28px;padding:14px 28px;border-radius:16px">테스트 하러 가기 →</span>
            <span style="font-size:24px;font-weight:700;color:#55555f">${qn}문항</span>
          </div>
          <div style="margin-top:30px;font-size:24px;font-weight:800;color:#55555f">테스트 <span style="color:#ff5c39">할래</span><span style="color:#7b61ff">말래</span>?</div>
        </div></div>`;
      document.body.style.margin = '0';
    }, id);
    await p.waitForTimeout(250);
    await (await p.$('#og')).screenshot({ path: path.join(OUT, id + '.png') });
    process.stdout.write(id + ' ');
  }
  await b.close();
  console.log('\ndone', ids.length);
})();
