// ==============================
//  사이트 설정 — 배포 전에 여기만 수정하면 됩니다
// ==============================
window.SITE_CONFIG = {
  siteName: '테스트 할래말래',               // 사이트 안에 보이는 이름
  titleSuffix: '테스트 할래말래 - 심리테스트', // 구글 검색 제목 뒤에 붙는 이름
  siteUrl: 'https://testhallae.com', 

  // Google AdSense — 승인 후 입력 (비어 있으면 "광고 영역" 자리표시만 보임)
  adsenseClient: 'ca-pub-1560895704481080', // 예: 'ca-pub-1234567890123456'
  adSlots: {
    home: '',      // 메인 목록 중간
    quiz: '',      // 문제 화면 하단
    result: '',    // 결과 화면
  },

  // Google Analytics 4 (선택) 예: 'G-XXXXXXXXXX'
  gaId: 'G-3KQZ1R6VMQ',

  // 문의 메일 (문의하기 페이지에 표시) 예: 'hello@example.com'
  contactEmail: '',

  // 카카오톡 공유 (선택) — developers.kakao.com 에서 JavaScript 키 발급
  kakaoKey: '',
};

// 테스트 ↔ 관련 심리 칼럼 (테스트 화면에 "더 알아보기"로 연결)
window.RELATED_ARTICLES = {
  mbtistudy: ['mbti-compatibility', 'MBTI 궁합, 얼마나 믿어도 될까?'],
  mbticlash: ['mbti-compatibility', 'MBTI 궁합, 얼마나 믿어도 될까?'],
  mbtilove: ['mbti-compatibility', 'MBTI 궁합, 얼마나 믿어도 될까?'],
  mbtitrip: ['mbti-compatibility', 'MBTI 궁합, 얼마나 믿어도 될까?'],
  mbti: ['mbti-vs-big5', 'MBTI는 과학일까? 성격 5요인(Big 5)과 비교해 보기'],
  bigfive: ['mbti-vs-big5', 'MBTI는 과학일까? 성격 5요인(Big 5)과 비교해 보기'],
  attach: ['attachment', '연애 애착 유형 4가지, 나는 왜 이렇게 사랑할까'],
  love: ['attachment', '연애 애착 유형 4가지, 나는 왜 이렇게 사랑할까'],
  riasec: ['holland-riasec', '홀랜드 흥미 유형 6가지로 찾는 나의 적성'],
  hobby: ['holland-riasec', '홀랜드 흥미 유형 6가지로 찾는 나의 적성'],
  lovelang: ['love-languages', '사랑의 5가지 언어, 정말 맞을까?'],
  triangle: ['love-triangle', '스턴버그 사랑의 삼각형: 친밀감·열정·헌신'],
  gottman: ['gottman', '관계를 무너뜨리는 4가지 대화 습관'],
  satir: ['satir-communication', '사티어의 5가지 대화 유형: 우리 가족은 어떻게 말할까'],
  family: ['satir-communication', '사티어의 5가지 대화 유형: 우리 가족은 어떻게 말할까'],
  hsp: ['hsp', '예민한 사람(HSP)은 약한 사람이 아니다'],
  chrono: ['chronotype', '아침형 vs 저녁형, 크로노타입의 과학'],
  burnout: ['burnout', '번아웃의 3가지 신호와 회복 방법'],
  office: ['burnout', '번아웃의 3가지 신호와 회복 방법'],
  mindset: ['growth-mindset', '성장 마인드셋, 정말 효과가 있을까?'],
  empathy: ['empathy-types', '공감에도 종류가 있다: 생각하는 공감과 느끼는 공감'],
  friend: ['empathy-types', '공감에도 종류가 있다: 생각하는 공감과 느끼는 공감'],
  stress: ['stress-coping', '스트레스 대처법, 나에게 맞는 방식은?'],
  resilience: ['resilience', '회복탄력성, 타고나는 걸까 기르는 걸까'],
  newyear: ['growth-mindset', '성장 마인드셋, 정말 효과가 있을까?'],
  selfesteem: ['self-esteem', '건강한 자존감이란? 높을수록 좋은 걸까'],
};
// 위에 없는 테스트는 모두 바넘 효과 칼럼으로 연결
// 결과 유형 상세 페이지가 있는 테스트 (/<id>/<유형>/ — 글은 tools/type-details/<id>.js, 새로 추가하면 여기에도 적기)
window.TYPE_PAGES = { mbti: 1, attach: 1, lovelang: 1, burnout: 1, triangle: 1, hsp: 1, bigfive: 1, gottman: 1, chrono: 1, satir: 1, empathy: 1, mindset: 1 };
window.DEFAULT_ARTICLE = ['barnum-effect', '심리테스트 결과가 딱 내 얘기 같은 이유: 바넘 효과'];

// 테스트별 자주 묻는 질문 (테스트 화면·검색로봇용 본문·구조화 데이터에 똑같이 사용)
window.testFAQ = function (t) {
  const n = (t.items || t.questions).length;
  const m = Math.max(1, Math.round(n * (t.kind === 'likert' ? 7 : 10) / 60));
  const rs = Object.values(t.results).map((r) => r.title);
  const f = [
    [`'${t.title}'은 어떤 테스트인가요?`, `${t.desc}${/[.?!]$/.test(t.desc) ? '' : '.'} 이 테스트로 알 수 있는 것은 ${t.about.join(', ')}이에요.`],
    ['몇 문항이고 시간은 얼마나 걸리나요?', `${n}문항이고 약 ${m}분이면 끝나요. 회원가입 없이 무료로 할 수 있어요.`],
    ['결과는 몇 가지인가요?', `${rs.length}가지 결과가 있어요: ${rs.join(', ')}.`],
    ['근거가 있는 검사인가요?', t.source ? `${t.source} 결과는 자기 이해를 돕는 참고 자료이며 의학적·심리학적 진단이 아니에요.`
      : (t.guide || '재미로 즐기는 테스트예요. 문항과 결과 해설은 테스트 할래말래가 직접 만들었고, 전문적인 심리 진단을 대신하지 않아요.')],
    ['결과를 친구와 공유할 수 있나요?', '결과 화면에서 결과 이미지 저장, 링크 복사, 공유하기 버튼으로 친구에게 보낼 수 있어요. 공유 링크를 받은 친구는 같은 결과를 보고 바로 테스트를 시작할 수 있어요.'],
  ];
  return f;
};

// ---------- 다크/라이트 모드 ----------
(function () {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  const sys = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = saved || sys;
  document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('theme-btn');
    if (!btn) return;
    const paint = () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      btn.innerHTML = dark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>';
      const tc = document.querySelector('meta[name="theme-color"]');
      if (tc) tc.setAttribute('content', dark ? '#111114' : '#ffffff');
      btn.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
    };
    paint();
    btn.onclick = function () {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      paint();
    };
  });
})();

(function () {
  const c = window.SITE_CONFIG;
  if (c.adsenseClient && !document.querySelector('script[src*="adsbygoogle.js"]') && document.body && document.body.dataset.page !== '404') {
    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + c.adsenseClient;
    document.head.appendChild(s);
  }
  if (c.gaId) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + c.gaId;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', c.gaId);
  }
})();

// ---------- 상단 메뉴: 지금 보고 있는 곳 표시 ----------
document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.top-nav a');
  if (links.length < 2) return;
  const p = document.body.dataset.page;
  const i = /\/articles\//.test(location.pathname) ? 1 : (p === 'home' || p === 'test') ? 0 : -1;
  if (i >= 0) links[i].classList.add('on');
});

// ---------- 예전 주소(github.io)로 들어오면 새 도메인으로 이동 (중복 사이트 방지) ----------
(function () {
  if (/\.github\.io$/.test(location.hostname)) {
    const path = location.pathname.replace(/^\/mind-test/, '') || '/';
    location.replace(window.SITE_CONFIG.siteUrl + path + location.search + location.hash);
  }
})();

// 광고 렌더링: 컨테이너 요소와 슬롯 이름을 넘기면 됨
window.renderAd = function (el, slotName) {
  if (!el) return;
  const c = window.SITE_CONFIG;
  const slot = c.adSlots[slotName];
  el.innerHTML = '';
  // 광고가 아직 설정되지 않았으면 빈 칸을 남기지 않음 (미완성 사이트처럼 보이지 않게)
  if (!c.adsenseClient || !slot) { el.remove(); return; }
  const ins = document.createElement('ins');
  ins.className = 'adsbygoogle';
  ins.style.display = 'block';
  ins.setAttribute('data-ad-client', c.adsenseClient);
  ins.setAttribute('data-ad-slot', slot);
  ins.setAttribute('data-ad-format', 'auto');
  ins.setAttribute('data-full-width-responsive', 'true');
  el.appendChild(ins);
  try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
};

window.track = function (name, params) {
  if (window.gtag) gtag('event', name, params || {});
  // 구글 태그 관리자(GTM)로도 전달: test_start, share, category 같은 이벤트
  (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params || {}));
};
