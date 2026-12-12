// ==============================
//  사이트 설정 — 배포 전에 여기만 수정하면 됩니다
// ==============================
window.SITE_CONFIG = {
  siteName: '테스트 할래말래',               // 사이트 안에 보이는 이름
  titleSuffix: '테스트 할래말래 - 심리테스트', // 구글 검색 제목 뒤에 붙는 이름
  siteUrl: 'https://testhallae.com', 

  // Google AdSense — 승인 후 입력 (비어 있으면 "광고 영역" 자리표시만 보임)
  adsenseClient: '', // 예: 'ca-pub-1234567890123456'
  adSlots: {
    home: '',      // 메인 목록 중간
    quiz: '',      // 문제 화면 하단
    result: '',    // 결과 화면
  },

  // Google Analytics 4 (선택) 예: 'G-XXXXXXXXXX'
  gaId: '',

  // 문의 메일 (문의하기 페이지에 표시) 예: 'hello@example.com'
  contactEmail: '',

  // 카카오톡 공유 (선택) — developers.kakao.com 에서 JavaScript 키 발급
  kakaoKey: '',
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
  if (c.adsenseClient) {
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
};
