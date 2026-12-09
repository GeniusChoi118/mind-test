// ==============================
//  사이트 설정 — 배포 전에 여기만 수정하면 됩니다
// ==============================
window.SITE_CONFIG = {
  siteName: '마음테스트',
  siteUrl: 'https://example.com', // 배포 후 실제 도메인으로 변경

  // Google AdSense — 승인 후 입력 (비어 있으면 "광고 영역" 자리표시만 보임)
  adsenseClient: '', // 예: 'ca-pub-1234567890123456'
  adSlots: {
    home: '',      // 메인 목록 중간
    quiz: '',      // 문제 화면 하단
    loading: '',   // 결과 분석 중 화면
    result: '',    // 결과 화면
  },

  // Google Analytics 4 (선택) 예: 'G-XXXXXXXXXX'
  gaId: '',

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
      btn.textContent = dark ? '☀️' : '🌙';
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

// 광고 렌더링: 컨테이너 요소와 슬롯 이름을 넘기면 됨
window.renderAd = function (el, slotName) {
  if (!el) return;
  const c = window.SITE_CONFIG;
  const slot = c.adSlots[slotName];
  el.innerHTML = '';
  if (!c.adsenseClient || !slot) {
    el.innerHTML = '<div class="ad-placeholder">광고 영역</div>';
    return;
  }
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
