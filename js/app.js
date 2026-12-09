(function () {
  const C = window.SITE_CONFIG;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function cardHTML(t) {
    return `<a class="test-card" href="test.html?t=${t.id}" style="--c:${t.color}">
      <div class="thumb">${t.emoji}</div>
      <div class="info"><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p></div>
    </a>`;
  }

  // ---------- 메인 페이지 ----------
  function initHome() {
    const list = $('#test-list');
    const html = [];
    TESTS.forEach((t, i) => {
      html.push(cardHTML(t));
      if (i === 1) html.push('<div class="ad" data-ad="home"></div>'); // 2번째 카드 뒤 광고
    });
    if (TESTS.length < 2) html.push('<div class="ad" data-ad="home"></div>');
    list.innerHTML = html.join('');
    document.querySelectorAll('[data-ad]').forEach((el) => renderAd(el, el.dataset.ad));
  }

  // ---------- 테스트 페이지 ----------
  function initTest() {
    const p = new URLSearchParams(location.search);
    const test = TESTS.find((t) => t.id === p.get('t'));
    if (!test) { location.replace('index.html'); return; }
    document.documentElement.style.setProperty('--c', test.color);

    const r = p.get('r');
    if (r && test.results[r]) { showResult(test, r, true); return; }
    showIntro(test);
  }

  function setMeta(title, desc) {
    document.title = title + ' | ' + C.siteName;
    const d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', desc);
  }

  function showIntro(test) {
    setMeta(test.title, test.desc);
    $('#app').innerHTML = `
      <section class="intro">
        <div class="big-emoji">${test.emoji}</div>
        <h1>${esc(test.title)}</h1>
        <p class="lead">${esc(test.desc)}</p>
        <p class="meta">총 ${test.questions.length}문항 · 약 1분</p>
        <button class="btn primary" id="start">테스트 시작하기</button>
      </section>
      <div class="ad" id="ad-intro"></div>`;
    renderAd($('#ad-intro'), 'quiz');
    $('#start').onclick = () => { track('test_start', { test: test.id }); runQuiz(test); };
  }

  function runQuiz(test) {
    const score = {};
    const history = [];
    let i = 0;

    $('#app').innerHTML = `
      <section class="quiz">
        <div class="progress"><div class="bar" id="bar"></div></div>
        <div class="q-top"><button class="back" id="back" aria-label="이전 문제">←</button><span id="count"></span></div>
        <h2 id="question"></h2>
        <div class="answers" id="answers"></div>
      </section>
      <div class="ad" id="ad-quiz"></div>`;
    renderAd($('#ad-quiz'), 'quiz');

    function draw() {
      const Q = test.questions[i];
      $('#bar').style.width = (i / test.questions.length) * 100 + '%';
      $('#count').textContent = `${i + 1} / ${test.questions.length}`;
      $('#back').style.visibility = i === 0 ? 'hidden' : 'visible';
      $('#question').textContent = Q.q;
      const box = $('#answers');
      box.innerHTML = '';
      Q.a.forEach(([text, pts]) => {
        const b = document.createElement('button');
        b.className = 'btn answer';
        b.textContent = text;
        b.onclick = () => {
          for (const k in pts) score[k] = (score[k] || 0) + pts[k];
          history.push(pts);
          i++;
          if (i < test.questions.length) draw();
          else finish();
        };
        box.appendChild(b);
      });
      box.classList.remove('fade'); void box.offsetWidth; box.classList.add('fade');
    }

    $('#back').onclick = () => {
      if (!i) return;
      const pts = history.pop();
      for (const k in pts) score[k] -= pts[k];
      i--; draw();
    };

    function finish() {
      const keys = Object.keys(test.results);
      let best = keys[0];
      keys.forEach((k) => { if ((score[k] || 0) > (score[best] || 0)) best = k; });
      showLoading(test, best);
    }

    draw();
  }

  function showLoading(test, key) {
    $('#app').innerHTML = `
      <section class="loading">
        <div class="spinner"></div>
        <p>결과를 분석하고 있어요…</p>
      </section>
      <div class="ad" id="ad-loading"></div>`;
    renderAd($('#ad-loading'), 'loading');
    setTimeout(() => {
      track('test_complete', { test: test.id, result: key });
      showResult(test, key, false);
    }, 2500);
  }

  function showResult(test, key, fromLink) {
    const R = test.results[key];
    const good = test.results[R.good];
    const bad = test.results[R.bad];
    const url = `${location.origin}${location.pathname}?t=${test.id}&r=${key}`;
    history.replaceState(null, '', `?t=${test.id}&r=${key}`);
    setMeta(`${R.title} - ${test.title}`, R.sub);
    window.scrollTo(0, 0);

    const others = TESTS.filter((t) => t.id !== test.id).map(cardHTML).join('');

    $('#app').innerHTML = `
      <section class="result">
        ${fromLink ? `<p class="shared-note">친구가 공유한 결과예요</p>` : `<p class="label">나의 결과는</p>`}
        <div class="big-emoji">${R.emoji}</div>
        <h1>${esc(R.title)}</h1>
        <p class="lead">${esc(R.sub)}</p>
        <div class="box"><p>${esc(R.desc)}</p></div>
        <ul class="traits">${R.traits.map((t) => `<li>#${esc(t)}</li>`).join('')}</ul>
        ${R.place ? `<p class="place">${esc(R.place)}</p>` : ''}
        <div class="match">
          <div><span>찰떡궁합</span><b>${good.emoji}</b><small>${esc(good.title)}</small></div>
          <div><span>환장궁합</span><b>${bad.emoji}</b><small>${esc(bad.title)}</small></div>
        </div>
      </section>
      <div class="ad" id="ad-result"></div>
      <section class="share">
        <h3>결과 공유하기</h3>
        <div class="share-btns">
          ${C.kakaoKey ? '<button class="btn kakao" id="s-kakao">카카오톡</button>' : ''}
          <button class="btn" id="s-copy">링크 복사</button>
          <button class="btn" id="s-native">공유하기</button>
          <button class="btn" id="s-x">X</button>
        </div>
        <a class="btn primary" href="test.html?t=${test.id}">${fromLink ? '나도 테스트 하기' : '다시 하기'}</a>
      </section>
      ${others ? `<section class="more"><h3>다른 테스트도 해보세요</h3><div class="test-list">${others}</div></section>` : ''}`;
    renderAd($('#ad-result'), 'result');

    const shareText = `나는 "${R.title}"! ${test.title}`;
    $('#s-copy').onclick = async () => {
      try { await navigator.clipboard.writeText(url); toast('링크가 복사되었어요'); }
      catch { prompt('링크를 복사하세요', url); }
      track('share', { method: 'copy', test: test.id });
    };
    $('#s-native').onclick = async () => {
      if (navigator.share) { try { await navigator.share({ title: test.title, text: shareText, url }); } catch {} }
      else $('#s-copy').click();
      track('share', { method: 'native', test: test.id });
    };
    $('#s-x').onclick = () => {
      window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText) + '&url=' + encodeURIComponent(url), '_blank', 'noopener');
      track('share', { method: 'x', test: test.id });
    };
    if (C.kakaoKey) $('#s-kakao').onclick = () => shareKakao(test, R, url);
  }

  function shareKakao(test, R, url) {
    const go = () => {
      if (!Kakao.isInitialized()) Kakao.init(C.kakaoKey);
      Kakao.Share.sendDefault({
        objectType: 'feed',
        content: {
          title: `나는 ${R.title}`, description: test.title,
          imageUrl: C.siteUrl + '/og.png',
          link: { mobileWebUrl: url, webUrl: url },
        },
        buttons: [{ title: '나도 해보기', link: { mobileWebUrl: url, webUrl: url } }],
      });
      track('share', { method: 'kakao', test: test.id });
    };
    if (window.Kakao) return go();
    const s = document.createElement('script');
    s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js';
    s.onload = go;
    document.head.appendChild(s);
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1800);
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.dataset.page === 'home') initHome();
    if (document.body.dataset.page === 'test') initTest();
  });
})();
