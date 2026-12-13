(function () {
  const C = window.SITE_CONFIG;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const qs = (t) => t.items || t.questions;

  const PROP_EMOJI = { heart:'❤️', star:'⭐', sparkle:'✨', note:'🎵', crown:'👑', glasses:'🕶️', bulb:'💡', leaf:'🍀', plane:'✈️', cloud:'☁️', moon:'🌙', flame:'🔥', bowl:'🍜', flag:'🏁', drop:'💧' };
  const EARS_EMOJI = { cat:'🐱', dog:'🐶', fox:'🦊', bear:'🐻' };
  function pickEmoji(R) {
    const em = (R.title || '').match(/\p{Emoji_Presentation}|\p{Extended_Pictographic}/gu);
    if (em && em.length) return em[0];
    if (R.look?.prop && PROP_EMOJI[R.look.prop]) return PROP_EMOJI[R.look.prop];
    if (R.look?.ears && EARS_EMOJI[R.look.ears]) return EARS_EMOJI[R.look.ears];
    return '✨';
  }
  function resultEmojiHTML(R) {
    return `<div class="r-emoji">${pickEmoji(R)}</div>`;
  }
  const isL = (t) => t.kind === 'likert';
  const isC = (t) => t.kind === 'choice';
  const isSci = (t) => !!t.source;
  const mins = (t) => Math.max(1, Math.round(qs(t).length * (isL(t) ? 7 : 10) / 60));
  const ordered = () => TESTS.filter(isSci).concat(TESTS.filter((t) => !isSci(t)));
  const level = (p) => p >= 60 ? 'hi' : p > 40 ? 'mid' : 'lo';
  const LV = { hi: '높음', mid: '보통', lo: '낮음' };
  const ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    retry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor" style="width:18px;height:18px"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    threads: '<svg viewBox="0 0 24 24" fill="currentColor" style="width:18px;height:18px"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>',
  };

  function cardHTML(t) {
    const badges = (t.isNew ? '<span class="badge-new">NEW</span>' : '') + (isSci(t) ? '<span class="badge-sci">연구 기반</span>' : '');
    return `<a class="card" href="/${t.id}/">
      <div class="pic">${coverSVG(t)}${badges ? `<div class="badge-row">${badges}</div>` : ''}</div>
      <h3>${esc(t.title)}</h3>
      <p class="meta">${esc(t.cat)} · ${qs(t).length}문항 · 약 ${mins(t)}분</p>
    </a>`;
  }

  // =============== 메인 ===============
  function initHome() {
    // 배너
    const feat = TESTS.filter((t) => t.featured);
    const WIDE_IMG = { pastlife: 1 };
    const hero = $('#hero'), dots = $('#dots');
    hero.innerHTML = feat.map((t) => `
      <a class="slide" href="/${t.id}/" style="--tc:${t.color}">
        ${WIDE_IMG[t.id]
          ? `<div class="thumb-svg wide-img" style="background:url('/covers/${t.id}.jpg?v=4') center bottom/cover no-repeat;" aria-hidden="true"></div>`
          : window.mangaWide && window.MANGA && MANGA[t.id] ? mangaWide(t) : thumbSVG(t)}
        <div class="txt">
          <span class="chip">${isSci(t) ? '연구 기반 · ' : ''}${esc(t.cat)}</span>
          <h2>${esc(t.title)}</h2>
          <p>${esc(t.desc)}</p>
          <span class="go">테스트 하러 가기 ${ICON.arrow}</span>
        </div>
      </a>`).join('');
    dots.innerHTML = feat.map((t, i) => `<button aria-label="${i + 1}번째 배너"${i ? '' : ' class="on"'}></button>`).join('');
    const slides = [...hero.children];
    let cur = 0, paused = false;
    const go = (i) => { cur = (i + slides.length) % slides.length; hero.scrollTo({ left: slides[cur].offsetLeft - hero.offsetLeft - 20, behavior: 'smooth' }); };
    [...dots.children].forEach((d, i) => d.onclick = () => go(i));
    $('#hero-prev').onclick = () => { paused = true; go(cur - 1); };
    $('#hero-next').onclick = () => { paused = true; go(cur + 1); };
    if (slides.length < 2) document.querySelectorAll('.hero-arrow').forEach((b) => b.hidden = true);
    hero.addEventListener('scroll', () => {
      const i = Math.round(hero.scrollLeft / (slides[0].offsetWidth + 12));
      if (i !== cur) cur = i;
      [...dots.children].forEach((d, j) => d.classList.toggle('on', j === i));
    }, { passive: true });
    ['pointerdown', 'mouseenter', 'focusin'].forEach((e) => hero.addEventListener(e, () => paused = true));
    hero.addEventListener('mouseleave', () => paused = false);
    setInterval(() => { if (!paused && !document.hidden && slides.length > 1) go(cur + 1); }, 4500);

    const ARROW_BTN = (cls, label, path) => `<button class="row-arrow ${cls}" aria-label="${label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="${path}"/></svg></button>`;
    const rowWrap = (cards) => `<div class="row-wrap"><div class="row">${cards}</div>${ARROW_BTN('row-prev','이전','M15 5l-7 7 7 7')}${ARROW_BTN('row-next','다음','M9 5l7 7-7 7')}</div>`;
    const initRowArrows = (root) => {
      (root || document).querySelectorAll('.row-wrap').forEach((wrap) => {
        const row = wrap.querySelector('.row');
        const prev = wrap.querySelector('.row-prev');
        const next = wrap.querySelector('.row-next');
        const update = () => { prev.hidden = row.scrollLeft < 8; next.hidden = row.scrollLeft >= row.scrollWidth - row.clientWidth - 8; };
        prev.onclick = () => row.scrollBy({ left: -280, behavior: 'smooth' });
        next.onclick = () => row.scrollBy({ left: 280, behavior: 'smooth' });
        row.addEventListener('scroll', update, { passive: true });
        dragScroll(row);
        setTimeout(update, 120);
      });
    };

    // 연구 기반 + 새로 나온 테스트
    const sci = TESTS.filter(isSci);
    const fresh = TESTS.filter((t) => t.isNew && !isSci(t));
    $('#new-sec').innerHTML =
      (sci.length ? `<h2 class="sec-title">연구 기반 심리검사 <small>${sci.length}개 · 근거 문헌 표시</small></h2>${rowWrap(sci.map(cardHTML).join(''))}` : '') +
      (fresh.length ? `<h2 class="sec-title">새로 나온 테스트 <small>NEW</small></h2>${rowWrap(fresh.map(cardHTML).join(''))}` : '');
    initRowArrows($('#new-sec'));

    // 카테고리 + 목록
    const CAT_INFO = {
      '성격심리': '나는 어떤 사람일까? 성격과 기질을 들여다보는 검사',
      'MBTI': '16유형 검사부터 나랑 잘 맞는 MBTI, 안 맞는 MBTI까지 유형 궁합 테스트',
      '연애': '사랑의 모양, 애착, 갈등 습관까지 연애 속 나를 알아보는 검사',
      '우정': '친구 사이에서 드러나는 나의 공감·유머·관계 스타일',
      '가족': '가족 안에서의 나의 역할과 대화 습관',
      '일상': '수면 리듬, 번아웃, 돈 습관처럼 매일의 나를 점검하는 검사',
      '사투리': '경상도·충청도·전라도·제주도·서울말 — 나의 사투리 향토 지수를 테스트해봐요',
      '취미': '나에게 맞는 취미와 적성을 찾는 검사',
      '덕질': '최애를 사랑하는 나만의 방식과 건강한 덕질 체크',
      '엔터': '음악, 드라마, 아이돌로 보는 나의 취향과 성격',
      '어린이': '초등학생 친구들이 쉽고 재미있게 할 수 있는 테스트',
    };
    const cats = $('#cats'), list = $('#list'), newSec = $('#new-sec');
    const count = (c) => c === '전체' ? TESTS.length : TESTS.filter((t) => t.cat === c).length;
    const block = (title, arr, note) => arr.length ? `<h2 class="sec-title">${title} <small>${note || arr.length + '개'}</small></h2><div class="grid">${arr.map(cardHTML).join('')}</div>` : '';
    let currentCat = '전체';
    const draw = (c, scroll) => {
      if (!CATEGORIES.includes(c)) c = '전체';
      currentCat = c;
      const navName = $('#cat-nav-name');
      if (navName) navName.textContent = c;
      [...cats.children].forEach((b) => { const on = b.dataset.c === c; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      if (c === '전체') {
        newSec.hidden = false;
        // 카테고리별 가로 스크롤 행 (넷플릭스 스타일)
        const allCats = CATEGORIES.filter((c2) => c2 !== '전체')
          .concat([...new Set(TESTS.map((t) => t.cat))].filter((c2) => !CATEGORIES.includes(c2)));
        list.innerHTML = allCats.map((c2) => {
          const arr = TESTS.filter((t) => t.cat === c2);
          if (!arr.length) return '';
          return `<h2 class="sec-title">${esc(c2)} 테스트 <small><a href="?cat=${encodeURIComponent(c2)}" class="go-cat" data-c="${esc(c2)}">${arr.length}개 전체보기</a></small></h2>${rowWrap(arr.map(cardHTML).join(''))}`;
        }).join('');
        list.querySelectorAll('.go-cat').forEach((a) => {
          a.onclick = (e) => { e.preventDefault(); draw(a.dataset.c, true); document.querySelector(`#cats [data-c="${a.dataset.c}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); };
        });
        initRowArrows(list);
      } else {
        newSec.hidden = true;
        const arr = TESTS.filter((t) => t.cat === c);
        const sci = arr.filter(isSci), fun = arr.filter((t) => !isSci(t));
        list.innerHTML = `<div class="cat-head"><h2>${esc(c)}</h2><p>${esc(CAT_INFO[c] || '')}</p><span>총 ${arr.length}개 · 연구 기반 ${sci.length}개</span></div>` +
          (arr.length ? block('연구 기반 심리검사', sci) + block('재미 테스트', fun) : '<p class="empty">곧 새로운 검사가 올라와요!</p>');
      }
      history.replaceState(null, '', c === '전체' ? location.pathname : '?cat=' + encodeURIComponent(c));
      if (scroll) window.scrollTo({ top: cats.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
    };
    cats.innerHTML = CATEGORIES.map((c) => `<button role="tab" data-c="${esc(c)}">${esc(c)}<span>${count(c)}</span></button>`).join('');
    cats.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      draw(b.dataset.c, true);
      b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      track('category', { name: b.dataset.c });
    };

    // 카테고리 탭 화살표
    const catsPrev = $('#cats-prev'), catsNext = $('#cats-next');
    if (catsPrev && catsNext) {
      const updateArrows = () => {
        catsPrev.hidden = cats.scrollLeft < 8;
        catsNext.hidden = cats.scrollLeft >= cats.scrollWidth - cats.clientWidth - 8;
      };
      catsPrev.onclick = () => cats.scrollBy({ left: -180, behavior: 'smooth' });
      catsNext.onclick = () => cats.scrollBy({ left: 180, behavior: 'smooth' });
      cats.addEventListener('scroll', updateArrows, { passive: true });
      setTimeout(updateArrows, 100);
    }

    const initCat = new URLSearchParams(location.search).get('cat');
    draw(initCat || '전체', !!initCat);

    // 히어로 드래그
    dragScroll(hero);

    document.querySelectorAll('[data-ad]').forEach((el) => renderAd(el, el.dataset.ad));
  }

  // =============== 테스트 ===============
  function initTest() {
    const p = new URLSearchParams(location.search);
    // 예전 주소(test.html?t=id)는 테스트별 페이지(id/)로 이동
    if (!window.TEST_ID) {
      const id = p.get('t');
      if (id && TESTS.some((t) => t.id === id)) { p.delete('t'); const q = p.toString(); location.replace(id + '/' + (q ? '?' + q : '')); }
      else location.replace('/');
      return;
    }
    const test = TESTS.find((t) => t.id === window.TEST_ID);
    if (!test) { location.replace('/'); return; }
    document.body.style.setProperty('--tc', test.color);
    const r = p.get('r');
    let sc = null;
    if (isL(test) && p.get('s')) {
      const v = p.get('s').split('.').map(Number), dk = Object.keys(test.dims);
      if (v.length === dk.length && v.every((n) => n >= 0 && n <= 100)) { sc = {}; dk.forEach((k, i) => sc[k] = Math.round(v[i])); }
    }
    if (isC(test) && p.get('s') && /^\d{1,3}$/.test(p.get('s'))) sc = { total: Math.min(100, +p.get('s')) };
    if (r && test.results[r]) showResult(test, r, sc, true);
    else showIntro(test);
  }

  function setMeta(title, desc) {
    document.title = title + ' | ' + (C.titleSuffix || C.siteName);
    const d = $('meta[name="description"]');
    if (d) d.setAttribute('content', desc);
  }

  function relHTML(test) {
    const r = (window.RELATED_ARTICLES || {})[test.id] || window.DEFAULT_ARTICLE;
    return r ? `<a class="rel-col" href="/articles/${r[0]}"><small>함께 읽으면 좋은 심리 칼럼</small><b>${esc(r[1])}</b></a>` : '';
  }

  function showIntro(test) {
    setMeta(test.title, test.desc);
    history.replaceState(null, '', location.pathname);
    const keys = Object.keys(test.results);
    $('#app').innerHTML = `
      <section class="intro fade-in">
        <div class="cover">${coverSVG(test)}</div>
        <h1>${esc(test.title)}</h1>
        <p class="lead">${esc(test.desc)}</p>
        <div class="facts">${isSci(test) ? '<span class="chip sci">연구 기반</span>' : '<span class="chip">재미 테스트</span>'}<a class="chip" href="/?cat=${encodeURIComponent(test.cat)}">${esc(test.cat)} 검사 더보기</a><span class="chip">${qs(test).length}문항</span><span class="chip">약 ${mins(test)}분</span><span class="chip">결과 ${keys.length}가지</span></div>
        <div class="panel"><h2>이런 걸 알 수 있어요</h2><ul class="checks">${test.about.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
        ${test.source ? `<div class="panel"><h2>어떤 근거로 만들었나요?</h2><p class="small">${esc(test.source)}</p></div>` : ''}
        <div class="panel"><h2>${keys.length}가지 유형 중 나는 누구일까?</h2>
          <div class="cast">${keys.map((k) => `<div>${mascotSVG('#c9c7c1', { ears: test.results[k].look.ears, eyes: 'dot' })}?</div>`).join('')}</div>
          <ul class="type-list">${keys.map((k) => `<li><b>${esc(test.results[k].title)}</b> — ${esc(test.results[k].sub)}</li>`).join('')}</ul>
        </div>
        ${test.guide ? `<p class="guide">${esc(test.guide)}</p>` : ''}
        <div class="start-wrap"><button class="btn brand" id="start">테스트 시작하기 ${ICON.arrow}</button></div>
        ${relHTML(test)}
        <div class="panel faq"><h2>자주 묻는 질문</h2>${testFAQ(test).map(([q, ans]) => `<h3>${esc(q)}</h3><p>${esc(ans)}</p>`).join('')}</div>
      </section>
      <div class="ad" id="ad-intro"></div>`;
    renderAd($('#ad-intro'), 'quiz');
    $('#start').onclick = () => { track('test_start', { test: test.id }); runQuiz(test); };
  }

  function runQuiz(test) {
    const L = isL(test), Qs = qs(test), N = Qs.length;
    const picks = [];
    let i = 0, busy = false;
    $('#app').innerHTML = `
      <section class="quiz">
        <div class="q-head">
          <button class="back" id="back" aria-label="이전 문제">${ICON.back}</button>
          <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${N}"><i id="bar"></i></div>
          <span class="q-count" id="count"></span>
        </div>
        <div id="qwrap"></div>
      </section>`;
    window.scrollTo(0, 0);

    function draw() {
      const Q = Qs[i];
      const opts = L ? test.scale.map((t) => [t]) : Q.a;
      const keyLbl = (j) => L ? j + 1 : 'ABCDE'[j];
      $('#bar').style.width = (i / N) * 100 + '%';
      $('.progress').setAttribute('aria-valuenow', i);
      $('#count').textContent = `${i + 1} / ${N}`;
      $('#back').disabled = i === 0;
      $('#qwrap').innerHTML = `
        <div class="fade-in">
          <div class="q-box"><div class="q-no">Q${i + 1}.</div><h2 class="q-text">${esc(Q.q)}</h2>${L && test.id === 'riasec' ? '<p class="q-hint">이 활동을 한다면 얼마나 즐거울까요?</p>' : ''}</div>
          <div class="answers${L ? ' likert' : ''}">${opts.map((a, j) => `<button class="answer${picks[i] === j ? ' picked' : ''}" data-j="${j}"><span class="k">${keyLbl(j)}</span><span>${esc(a[0])}</span></button>`).join('')}</div>
        </div>`;
      busy = false;
    }

    $('#qwrap').onclick = (e) => {
      const b = e.target.closest('.answer');
      if (!b || busy) return;
      busy = true;
      picks[i] = +b.dataset.j;
      b.classList.add('picked');
      setTimeout(() => { i++; i < N ? draw() : finish(); }, 220);
    };
    $('#back').onclick = () => { if (i > 0 && !busy) { i--; draw(); } };

    function finish() {
      if (L) return finishLikert();
      if (isC(test)) return finishChoice();
      const score = {};
      Object.keys(test.results).forEach((k) => score[k] = 0);
      picks.forEach((j, qi) => { const pts = test.questions[qi].a[j][1]; for (const k in pts) score[k] += pts[k]; });
      const keys = Object.keys(score);
      let best = keys[0];
      keys.forEach((k) => { if (score[k] > score[best]) best = k; });
      showLoading(test, best, score);
    }
    function finishChoice() {
      let sum = 0, mn = 0, mx = 0;
      Qs.forEach((q, qi) => { const v = q.a.map((a) => a[1]); sum += q.a[picks[qi]][1]; mn += Math.min(...v); mx += Math.max(...v); });
      const pct = Math.round((sum - mn) / (mx - mn) * 100);
      showLoading(test, rangeKey(test.ranges, pct), { total: pct });
    }
    function finishLikert() {
      const sum = {}, cnt = {};
      Qs.forEach((it, qi) => { const v = picks[qi] + 1; sum[it.d] = (sum[it.d] || 0) + (it.r ? 6 - v : v); cnt[it.d] = (cnt[it.d] || 0) + 1; });
      const pct = {};
      Object.keys(test.dims).forEach((d) => pct[d] = Math.round(((sum[d] / cnt[d]) - 1) / 4 * 100));
      showLoading(test, likertKey(test, pct), pct);
    }
    draw();
  }

  function showLoading(test, key, score) {
    const R = test.results[key];
    const msgs = ['답변 패턴을 살펴보는 중…', '성향 분포를 계산하는 중…', '나와 닮은 캐릭터를 찾는 중…'];
    $('#app').innerHTML = `
      <section class="loading">
        ${mascotSVG('#c9c7c1', { ears: R.look.ears, eyes: 'dot' })}
        <h2>결과를 분석하고 있어요</h2>
        <p id="msg">${msgs[0]}</p>
        <div class="progress"><i id="lbar" style="width:0"></i></div>
      </section>`;
    window.scrollTo(0, 0);
    requestAnimationFrame(() => { $('#lbar').style.transition = 'width 2.6s linear'; $('#lbar').style.width = '100%'; });
    let m = 0;
    const iv = setInterval(() => { m++; if (msgs[m]) $('#msg').textContent = msgs[m]; }, 900);
    setTimeout(() => {
      clearInterval(iv);
      track('test_complete', { test: test.id, result: key });
      crowdPost = fetch('/api/stats', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ test: test.id, result: key }) }).catch(() => {});
      showResult(test, key, score, false);
    }, 2800);
  }

  // 다른 사람들의 결과 분포 (참여자가 CROWD_MIN 명 이상일 때만 표시)
  let crowdPost = null;
  const CROWD_MIN = 30;
  async function loadCrowd(test, key, fromLink) {
    const box = $('#crowd');
    try {
      const posted = !fromLink && crowdPost;
      if (posted) await posted;
      crowdPost = null;
      const r = await fetch(`/api/stats?test=${encodeURIComponent(test.id)}${posted ? '&t=' + Date.now() : ''}`);
      if (!r.ok) return;
      const d = await r.json();
      if (!box.isConnected || !d || !(d.total >= CROWD_MIN)) return;
      const rows = Object.keys(test.results).map((k) => ({ k, n: d.counts[k] || 0 })).sort((a, b) => b.n - a.n);
      const pct = (n) => { const p = (n / d.total) * 100; return p > 0 && p < 1 ? '<1' : String(Math.round(p)); };
      const mine = rows.find((x) => x.k === key);
      box.innerHTML = `<div class="panel crowd"><h2>다른 사람들은?</h2>
        <p class="crowd-sum"><b>${d.total.toLocaleString()}명</b>이 참여했고, ${fromLink ? '이 유형' : '나와 같은 유형'}은 <b>${pct(mine ? mine.n : 0)}%</b>예요.</p>
        <div class="dist">${rows.map((x) => {
          const T = test.results[x.k];
          return `<div class="d${x.k === key ? ' me' : ''}">${mascotSVG(T.color, T.look)}<div><div class="nm">${esc(T.title)}</div><div class="track"><div class="fill" data-w="${(x.n / d.total) * 100}" style="background:${T.color}"></div></div></div><div class="pc">${pct(x.n)}%</div></div>`;
        }).join('')}</div></div>`;
      if (fromLink) box.querySelectorAll('.d.me').forEach((el) => el.classList.add('them'));
      requestAnimationFrame(() => setTimeout(() => box.querySelectorAll('.fill').forEach((f) => f.style.width = f.dataset.w + '%'), 60));
    } catch (e) { /* 통계는 부가 기능: 실패하면 조용히 숨김 */ }
  }

  function showResult(test, key, score, fromLink) {
    const R = test.results[key];
    const good = R.good && test.results[R.good], bad = R.bad && test.results[R.bad];
    const overall = score && (test.mode === 'total' ? avg(score) : isC(test) ? score.total : null);
    const resolvedSub = (overall != null && R.sub.includes('{score}')) ? R.sub.replace(/{score}/g, String(overall)) : R.sub;
    const L = isL(test);
    const qsx = `?r=${key}` + (L && score ? '&s=' + Object.keys(test.dims).map((d) => score[d]).join('.') : '') + (isC(test) && score ? '&s=' + score.total : '');
    const url = `${C.siteUrl}/${test.id}/${qsx}`;
    history.replaceState(null, '', location.pathname + qsx);
    setMeta(`${R.title} - ${test.title}`, resolvedSub);
    window.scrollTo(0, 0);
    document.body.style.setProperty('--rc', R.color);

    // 성향 분포: 직접 푼 경우 실제 점수, 공유 링크로 들어온 경우 분포 생략
    let distHTML = '';
    if (L && score) distHTML = profileHTML(test, score, key, fromLink);
    else if (isC(test) && score) distHTML = meterHTML(test, score.total, key, fromLink);
    else if (score) {
      const total = Object.values(score).reduce((a, b) => a + b, 0) || 1;
      const rows = Object.keys(score).map((k) => ({ k, p: Math.round((score[k] / total) * 100) })).sort((a, b) => b.p - a.p);
      distHTML = `<div class="panel"><h2>나의 성향 분포</h2><div class="dist">${rows.map((r) => {
        const T = test.results[r.k];
        return `<div class="d${r.k === key ? ' me' : ''}">${mascotSVG(T.color, T.look)}<div><div class="nm">${esc(T.title)}</div><div class="track"><div class="fill" data-w="${r.p}" style="background:${T.color}"></div></div></div><div class="pc">${r.p}%</div></div>`;
      }).join('')}</div></div>`;
    }
    const rest = TESTS.filter((t) => t.id !== test.id).sort(() => Math.random() - .5);
    const others = rest.filter((t) => t.cat === test.cat).concat(rest.filter((t) => t.cat !== test.cat));

    $('#app').innerHTML = `
      <section class="r-hero">
        ${fromLink ? '<span class="shared-note">친구가 공유한 결과예요</span>' : ''}
        <p class="r-test">${esc(test.title)}</p>
        ${resultEmojiHTML(R)}
        <p class="r-you">${fromLink ? '이 친구는' : '당신은'}</p>
        <h1>${esc(R.title)}</h1>
        <p class="r-sub">${esc(resolvedSub)}</p>
        ${overall != null ? `<p class="r-score">${test.scoreLabel || (test.id === 'chrono' ? '아침형 지수' : '종합 점수')} <b>${overall}</b><small>${test.scoreUnit || '/100'}</small></p>` : ''}
        <ul class="tags">${R.tags.map((t) => `<li>#${esc(t)}</li>`).join('')}</ul>
      </section>
      ${fromLink ? `<div style="margin-top:14px"><a class="btn brand" href="${test.id}/">나도 테스트 하기 ${ICON.arrow}</a></div>` : ''}
      ${distHTML}
      <div id="crowd"></div>
      <div class="panel"><h2>${fromLink ? '이 유형은' : '나는 이런 사람'}</h2><p class="desc">${esc(R.desc)}</p></div>
      <div class="two">
        <div class="panel"><h2>강점</h2><ul class="list">${R.strengths.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
        <div class="panel"><h2>약점</h2><ul class="list minus">${R.weaknesses.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
      </div>
      ${R.place ? `<div class="panel"><h2>추천 여행지</h2><p class="desc">${esc(R.place)}</p></div>` : ''}
      ${R.extra ? `<div class="panel"><h2>${esc(R.extra.label)}</h2><p class="desc">${esc(R.extra.text)}</p></div>` : ''}
      <div class="panel"><h2>한 줄 조언</h2><p class="advice">${esc(R.advice)}</p></div>
      <div class="ad" id="ad-result"></div>
      ${good && bad ? `<div class="panel"><h2>${test.id === 'attach' ? '잘 맞는 유형 · 부딪히기 쉬운 유형' : '궁합'}</h2>
        <div class="match">
          <a class="good" href="${test.id}/?r=${R.good}"><span>${test.id === 'attach' ? '잘 맞는 유형' : '찰떡궁합'}</span>${mascotSVG(good.color, good.look)}<b>${esc(good.title)}</b></a>
          <a class="bad" href="${test.id}/?r=${R.bad}"><span>${test.id === 'attach' ? '부딪히기 쉬운 유형' : '환장궁합'}</span>${mascotSVG(bad.color, bad.look)}<b>${esc(bad.title)}</b></a>
        </div>
      </div>` : ''}
      ${test.source ? `<div class="panel note"><h2>검사 안내</h2><p class="small">${esc(test.source)}</p><p class="small">이 결과는 자기 이해를 돕기 위한 참고 자료이며 의학적·심리학적 진단이 아니에요.</p></div>` : ''}
      <section class="share">
        <h2 class="sec-title" style="margin-top:0">결과 공유하기</h2>
        <div class="share-grid">
          <button class="btn primary wide" id="s-img">${ICON.down} 결과 이미지 저장</button>
          ${C.kakaoKey ? '<button class="btn kakao wide" id="s-kakao">카카오톡으로 공유</button>' : ''}
          <button class="btn x-btn" id="s-x">${ICON.x} X(트위터)</button>
          <button class="btn threads-btn" id="s-threads">${ICON.threads} 스레드</button>
          <button class="btn" id="s-copy">${ICON.link} 링크 복사</button>
          <button class="btn" id="s-native">${ICON.share} 공유하기</button>
        </div>
        <a class="btn" href="${test.id}/">${ICON.retry} ${fromLink ? '나도 테스트 하기' : '테스트 다시 하기'}</a>
      </section>
      ${relHTML(test)}
      ${others.length ? `<h2 class="sec-title">이 테스트도 해보세요</h2><div class="grid">${others.slice(0, 4).map(cardHTML).join('')}</div>` : ''}
      <div class="ad" id="ad-result2"></div>`;
    renderAd($('#ad-result'), 'result');
    renderAd($('#ad-result2'), 'result');
    loadCrowd(test, key, fromLink);
    requestAnimationFrame(() => setTimeout(() => document.querySelectorAll('.fill').forEach((f) => f.style.width = f.dataset.w + '%'), 60));

    const shareText = test.shareTemplate
      ? test.shareTemplate.replace(/{score}/g, String(overall ?? '')).replace(/{title}/g, R.title)
      : `나는 "${R.title}"! 너는 어떤 유형이야? - ${test.title}`;
    $('#s-copy').onclick = async () => {
      try { await navigator.clipboard.writeText(url); toast('링크가 복사되었어요'); }
      catch (e) { toast('복사에 실패했어요. 주소창의 링크를 복사해 주세요'); }
      track('share', { method: 'copy', test: test.id });
    };
    $('#s-native').onclick = async () => {
      track('share', { method: 'native', test: test.id });
      if (navigator.share) { try { await navigator.share({ title: test.title, text: shareText, url }); } catch (e) {} }
      else $('#s-copy').click();
    };
    $('#s-img').onclick = () => { saveImage(test, R); track('share', { method: 'image', test: test.id }); };
    if (C.kakaoKey) $('#s-kakao').onclick = () => shareKakao(test, R, url);
    $('#s-x').onclick = () => {
      window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText) + '&url=' + encodeURIComponent(url), '_blank', 'noopener,noreferrer,width=600,height=400');
      track('share', { method: 'x', test: test.id });
    };
    $('#s-threads').onclick = () => {
      window.open('https://www.threads.net/intent/post?text=' + encodeURIComponent(shareText + ' ' + url), '_blank', 'noopener,noreferrer');
      track('share', { method: 'threads', test: test.id });
    };
  }

  // =============== 리커트 채점 ===============
  function avg(pct) { const v = Object.values(pct); return Math.round(v.reduce((a, b) => a + b, 0) / v.length); }
  function rangeKey(ranges, v) { let k = ranges[0][1]; ranges.forEach(([m, key]) => { if (v >= m) k = key; }); return k; }
  function likertKey(test, pct) {
    if (test.mode === 'total') return rangeKey(test.ranges, avg(pct));
    if (test.mode === 'combo') return test.map[test.combo.map((d) => pct[d] >= (test.cut || 50) ? 'h' : 'l').join('')];
    if (test.mode === 'ladder') { for (const [d, th, k] of test.ladder) if (pct[d] >= th) return k; return test.base; }
    if (test.mode === 'quad') {
      const q = test.quad;
      return q.map[(pct[q.x] >= 50 ? 'h' : 'l') + (pct[q.y] >= 50 ? 'h' : 'l')];
    }
    const ks = Object.keys(test.dims);
    const top = ks.reduce((b, k) => pct[k] > pct[b] ? k : b, ks[0]);
    if (test.low && pct[top] < test.low.max) return test.low.key;
    return top;
  }

  function meterHTML(test, v, key, fromLink) {
    const R = test.results[key];
    const marks = test.ranges.map(([m, k], i) => { const nx = test.ranges[i + 1] ? test.ranges[i + 1][0] - 1 : 100; return `<span class="${k === key ? 'on' : ''}"><i style="background:${test.results[k].color}"></i>${esc(test.results[k].title.replace(/\s*\(.*\)/, ''))} <em>${m}~${nx}</em></span>`; }).join('');
    return `<div class="panel"><h2>${fromLink ? '이 친구의' : '나의'} 위치</h2>
      <div class="meter"><div class="meter-bar">${test.ranges.map(([m], i) => { const nx = test.ranges[i + 1] ? test.ranges[i + 1][0] : 100; return `<i style="left:${m}%;width:${nx - m}%;background:${test.results[test.ranges[i][1]].color}"></i>`; }).join('')}<b style="left:${v}%"></b></div>
      <div class="meter-lb">${marks}</div></div>
      <p class="small">${test.meterNote || (test.id === 'chrono' ? '왼쪽일수록 저녁형, 오른쪽일수록 아침형이에요.' : '')} ${test.scoreLabel || '점수'} ${v}${test.scoreUnit || '/100'}</p></div>`;
  }

  function profileHTML(test, pct, key, fromLink) {
    const dk = Object.keys(test.dims);
    const R = test.results[key];
    let extra = '';
    if (test.mode === 'quad') {
      const q = test.quad, m = q.map, res = test.results;
      const x = 20 + pct[q.x] * 2.2, y = 240 - pct[q.y] * 2.2;
      const cell = (k, cx, cy) => `<text x="${cx}" y="${cy}" text-anchor="middle" class="ql${k === key ? ' on' : ''}">${esc(res[k].title)}</text>`;
      extra = `<div class="quad"><svg viewBox="0 0 260 260" role="img" aria-label="애착 유형 위치: ${esc(test.dims[q.x].name)} ${pct[q.x]}점, ${esc(test.dims[q.y].name)} ${pct[q.y]}점">
        <rect x="20" y="20" width="110" height="110" class="qc${m.lh === key ? ' on' : ''}"/><rect x="130" y="20" width="110" height="110" class="qc${m.hh === key ? ' on' : ''}"/>
        <rect x="20" y="130" width="110" height="110" class="qc${m.ll === key ? ' on' : ''}"/><rect x="130" y="130" width="110" height="110" class="qc${m.hl === key ? ' on' : ''}"/>
        ${cell(m.lh, 75, 40)}${cell(m.hh, 185, 40)}${cell(m.ll, 75, 230)}${cell(m.hl, 185, 230)}
        <circle cx="${x}" cy="${y}" r="9" fill="${R.color}" stroke="#fff" stroke-width="3"/>
        <text x="130" y="256" text-anchor="middle" class="qa">${esc(test.dims[q.x].name)} →</text>
        <text x="8" y="130" text-anchor="middle" class="qa" transform="rotate(-90 8 130)">${esc(test.dims[q.y].name)} →</text>
      </svg></div>`;
    }
    let code = '';
    if (test.code) {
      const top = dk.slice().sort((a, b) => pct[b] - pct[a]).slice(0, 3);
      code = `<p class="code">${fromLink ? '흥미 코드' : '나의 흥미 코드'} <b>${top.join('')}</b> <span>${top.map((d) => esc(test.dims[d].name)).join(' · ')}</span></p>`;
    }
    if (test.mode === 'total' && test.ranges) extra = meterHTML(test, avg(pct), key, fromLink).replace(/^<div class="panel"><h2>.*?<\/h2>/, '').replace(/<\/div>$/, '');
    return `<div class="panel"><h2>${fromLink ? '이 친구의' : '나의'} ${test.mode === 'quad' ? '애착 프로필' : '세부 프로필'}</h2>${code}${extra}
      <div class="prof">${dk.map((d) => {
        const D = test.dims[d], lv = level(pct[d]);
        return `<div class="pr"><div class="pr-top"><b>${esc(D.name)}</b><span class="lv ${lv}">${LV[lv]}</span><span class="pc">${pct[d]}</span></div>
          <div class="track"><div class="fill" data-w="${pct[d]}" style="background:${R.color}"></div></div>
          <p>${esc(D[lv])}</p></div>`;
      }).join('')}</div>
      <p class="small">점수는 0~100 사이로, 내 응답을 환산한 값이에요. 다른 사람과 비교한 순위(백분위)가 아니에요.</p></div>`;
  }

  // =============== 결과 이미지 (1080x1350) ===============
  async function saveImage(test, R) {
    const W = 1080, H = 1350;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d');
    try { await document.fonts.ready; } catch (e) {}
    const F = "'Pretendard Variable', Pretendard, 'Apple SD Gothic Neo', sans-serif";
    x.fillStyle = shade(R.color, 0.75); x.fillRect(0, 0, W, H);
    x.fillStyle = R.color; x.globalAlpha = .18; x.beginPath(); x.arc(W - 60, 120, 340, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(80, H - 80, 240, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1;
    // 카드
    x.fillStyle = '#fff'; roundRect(x, 70, 70, W - 140, H - 140, 56); x.fill();
    x.textAlign = 'center'; x.fillStyle = '#6b6b76'; x.font = `700 36px ${F}`;
    x.fillText(test.title, W / 2, 170);
    // 캐릭터
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(mascotSVG(R.color, R.look).replace('<svg ', '<svg width="400" height="400" '));
    await new Promise((ok) => { img.onload = ok; img.onerror = ok; });
    x.drawImage(img, W / 2 - 220, 200, 440, 440);
    x.fillStyle = '#17171c'; x.font = `700 40px ${F}`; x.fillText('나의 결과는', W / 2, 700);
    x.font = `800 84px ${F}`; const extra = (wrap(x, R.title, W / 2, 800, W - 220, 96) - 1) * 96;
    x.fillStyle = '#55555f'; x.font = `500 40px ${F}`; x.fillText(R.sub, W / 2, 890 + extra);
    // 태그
    x.font = `700 32px ${F}`;
    const tags = R.tags.map((t) => '#' + t);
    const tw = tags.map((t) => x.measureText(t).width + 44);
    let tx = W / 2 - (tw.reduce((a, b) => a + b, 0) + (tags.length - 1) * 14) / 2;
    const ty = 950 + extra;
    tags.forEach((t, i) => {
      x.fillStyle = shade(R.color, 0.8); roundRect(x, tx, ty, tw[i], 60, 30); x.fill();
      x.fillStyle = shade(R.color, -0.45); x.fillText(t, tx + tw[i] / 2, ty + 41); tx += tw[i] + 14;
    });
    x.fillStyle = '#ff5c39'; x.font = `800 38px ${F}`; x.fillText(C.siteName, W / 2, H - 150);
    x.fillStyle = '#9d9da8'; x.font = `500 28px ${F}`; x.fillText(C.siteUrl.replace(/^https?:\/\//, ''), W / 2, H - 108);

    cv.toBlob((blob) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `테스트할래말래_${R.title}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('결과 이미지를 저장했어요');
    }, 'image/png');
  }
  function roundRect(x, l, t, w, h, r) { x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); }
  function wrap(x, text, cx, y, max, lh) {
    if (x.measureText(text).width <= max) { x.fillText(text, cx, y); return 1; }
    const words = text.split(' '); let line = '', lines = [];
    words.forEach((w) => { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > max && line) { lines.push(line); line = w; } else line = t; });
    lines.push(line); lines.forEach((l, i) => x.fillText(l, cx, y + i * lh));
    return lines.length;
  }

  function shareKakao(test, R, url) {
    const go = () => {
      if (!Kakao.isInitialized()) Kakao.init(C.kakaoKey);
      Kakao.Share.sendDefault({
        objectType: 'feed',
        content: { title: `나는 ${R.title}`, description: test.title, imageUrl: `${C.siteUrl}/og/${test.id}.png`, link: { mobileWebUrl: url, webUrl: url } },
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
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
  }

  // ── 언어 전환 (Google Translate) ──────────────────
  const LANG_LABELS = { ko: 'KO', en: 'EN', ja: 'JA', 'zh-CN': 'ZH', es: 'ES', fr: 'FR', vi: 'VI', th: 'TH' };

  function updateLangUI(code) {
    const cur = document.getElementById('lang-cur');
    if (cur) cur.textContent = LANG_LABELS[code] || code.slice(0, 2).toUpperCase();
    document.querySelectorAll('.lang-opt').forEach((b) => b.classList.toggle('active', b.dataset.lang === code));
  }

  window.toggleLangMenu = function () {
    const menu = document.getElementById('lang-menu');
    const trigger = document.getElementById('lang-trigger');
    if (!menu) return;
    const open = !menu.hidden;
    menu.hidden = open;
    trigger.setAttribute('aria-expanded', String(!open));
  };

  document.addEventListener('click', (e) => {
    const sw = document.getElementById('lang-sw');
    if (sw && !sw.contains(e.target)) {
      const menu = document.getElementById('lang-menu');
      if (menu && !menu.hidden) {
        menu.hidden = true;
        document.getElementById('lang-trigger')?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  window.setLang = function (code) {
    // 메뉴 닫기
    const menu = document.getElementById('lang-menu');
    if (menu) { menu.hidden = true; document.getElementById('lang-trigger')?.setAttribute('aria-expanded', 'false'); }

    if (code === 'ko') {
      ['', '.' + location.hostname].forEach((d) => {
        document.cookie = `googtrans=; path=/; domain=${d}; expires=Thu, 01 Jan 1970 00:00:00 UTC`;
      });
      location.reload();
      return;
    }
    const apply = () => {
      const sel = document.querySelector('.goog-te-combo');
      if (sel) { sel.value = code; sel.dispatchEvent(new Event('change')); }
      else setTimeout(apply, 250);
    };
    apply();
    updateLangUI(code);
    try { localStorage.setItem('lang', code); } catch (e) {}
  };

  function dragScroll(el) {
    let down = false, sx = 0, sl = 0;
    el.addEventListener('mousedown', (e) => { down = true; sx = e.pageX; sl = el.scrollLeft; el.style.cursor = 'grabbing'; e.preventDefault(); });
    document.addEventListener('mouseup', () => { if (down) { down = false; el.style.cursor = ''; } });
    el.addEventListener('mousemove', (e) => { if (!down) return; el.scrollLeft = sl - (e.pageX - sx); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.dataset.page === 'home') initHome();
    if (document.body.dataset.page === 'test') initTest();

    // 현재 번역 언어 UI 반영
    const m = document.cookie.match(/googtrans=\/ko\/([^;]+)/);
    const cur = m ? m[1].trim() : 'ko';
    updateLangUI(cur);
  });
})();
