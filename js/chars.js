// ==============================
//  결과 화면 캐릭터 일러스트 — 타입별 SVG
//  window.resultChar(test, R) → SVG string
// ==============================
(function () {
  function sh(hex, amt) {
    if (!hex || hex[0] !== '#') return '#888';
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    return '#' + ((1 << 24) + (Math.round((t - r) * p + r) << 16) + (Math.round((t - g) * p + g) << 8) + Math.round((t - b) * p + b)).toString(16).slice(1);
  }

  function wrap(c, inner) {
    return `<svg class="r-char" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="96" fill="${sh(c, 0.88)}"/>${inner}</svg>`;
  }

  // ── 고양이: 도도하고 차가운 눈 ──────────────────────────
  function cat(c) {
    return wrap(c, `
      <polygon points="52,82 62,22 95,56" fill="${c}"/>
      <polygon points="148,82 138,22 105,56" fill="${c}"/>
      <polygon points="58,76 65,34 88,57" fill="#ffccd5"/>
      <polygon points="142,76 135,34 112,57" fill="#ffccd5"/>
      <ellipse cx="100" cy="120" rx="66" ry="60" fill="#fff9f6"/>
      <path d="M70,105 Q82,96 92,105" stroke="#333" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M108,105 Q118,96 130,105" stroke="#333" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M97,120 L100,125 L103,120 Z" fill="#ff7799"/>
      <path d="M100,125 Q96,131 92,130" stroke="#ff7799" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M100,125 Q104,131 108,130" stroke="#ff7799" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="128" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="128" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <line x1="30" y1="118" x2="86" y2="116" stroke="#ddd" stroke-width="1.2"/>
      <line x1="30" y1="125" x2="86" y2="124" stroke="#ddd" stroke-width="1.2"/>
      <line x1="170" y1="118" x2="114" y2="116" stroke="#ddd" stroke-width="1.2"/>
      <line x1="170" y1="125" x2="114" y2="124" stroke="#ddd" stroke-width="1.2"/>
    `);
  }

  // ── 강아지: 반짝이는 눈, 혀 내밀기 ──────────────────────
  function dog(c) {
    return wrap(c, `
      <ellipse cx="44" cy="130" rx="22" ry="40" fill="${sh(c, -0.08)}" transform="rotate(14 44 130)"/>
      <ellipse cx="156" cy="130" rx="22" ry="40" fill="${sh(c, -0.08)}" transform="rotate(-14 156 130)"/>
      <ellipse cx="100" cy="114" rx="62" ry="58" fill="#fff9f6"/>
      <circle cx="80" cy="104" r="13" fill="${sh(c, 0.3)}"/>
      <circle cx="120" cy="104" r="13" fill="${sh(c, 0.3)}"/>
      <circle cx="80" cy="104" r="7" fill="#222"/>
      <circle cx="120" cy="104" r="7" fill="#222"/>
      <circle cx="84" cy="99" r="3" fill="#fff"/>
      <circle cx="124" cy="99" r="3" fill="#fff"/>
      <ellipse cx="100" cy="124" rx="11" ry="8" fill="#2a2a2a"/>
      <ellipse cx="97" cy="121" rx="4" ry="2.5" fill="#555" opacity="0.5"/>
      <path d="M94,132 Q100,140 106,132" stroke="#888" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="100" cy="140" rx="10" ry="8" fill="#ff9999"/>
      <ellipse cx="68" cy="122" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="122" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 여우: 영리한 눈, 양쪽 흰 귀 안쪽 ────────────────────
  function fox(c) {
    const inner = sh(c, 0.65);
    return wrap(c, `
      <polygon points="44,86 54,16 92,56" fill="${c}"/>
      <polygon points="156,86 146,16 108,56" fill="${c}"/>
      <polygon points="51,78 58,30 83,56" fill="${inner}"/>
      <polygon points="149,78 142,30 117,56" fill="${inner}"/>
      <ellipse cx="100" cy="118" rx="64" ry="60" fill="#fff9f6"/>
      <ellipse cx="100" cy="134" rx="38" ry="24" fill="${sh(c, 0.78)}"/>
      <ellipse cx="78" cy="106" rx="12" ry="11" fill="${sh(c, 0.3)}"/>
      <ellipse cx="122" cy="106" rx="12" ry="11" fill="${sh(c, 0.3)}"/>
      <ellipse cx="78" cy="107" rx="6" ry="7" fill="#222"/>
      <ellipse cx="122" cy="107" rx="6" ry="7" fill="#222"/>
      <circle cx="81" cy="103" r="2.5" fill="#fff"/>
      <circle cx="125" cy="103" r="2.5" fill="#fff"/>
      <path d="M97,124 L100,129 L103,124 Z" fill="#333"/>
      <path d="M100,129 Q96,135 93,134" stroke="#888" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M100,129 Q104,135 107,134" stroke="#888" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="128" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="128" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 곰: 통통한 뺨, 작고 귀여운 눈 ──────────────────────
  function bear(c) {
    return wrap(c, `
      <circle cx="52" cy="58" r="27" fill="${c}"/>
      <circle cx="148" cy="58" r="27" fill="${c}"/>
      <circle cx="52" cy="58" r="14" fill="${sh(c, -0.22)}"/>
      <circle cx="148" cy="58" r="14" fill="${sh(c, -0.22)}"/>
      <ellipse cx="100" cy="124" rx="70" ry="66" fill="#fff9f6"/>
      <ellipse cx="100" cy="140" rx="32" ry="22" fill="${sh(c, 0.72)}"/>
      <circle cx="80" cy="112" r="8.5" fill="#2a2a2a"/>
      <circle cx="120" cy="112" r="8.5" fill="#2a2a2a"/>
      <circle cx="84" cy="108" r="3" fill="#fff"/>
      <circle cx="124" cy="108" r="3" fill="#fff"/>
      <ellipse cx="100" cy="132" rx="10" ry="7" fill="#2a2a2a"/>
      <path d="M94,139 Q100,145 106,139" stroke="#555" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="128" rx="13" ry="9" fill="#ffb3b3" opacity="0.55"/>
      <ellipse cx="132" cy="128" rx="13" ry="9" fill="#ffb3b3" opacity="0.55"/>
    `);
  }

  // ── 토끼: 긴 귀, 커다란 순수한 눈 ──────────────────────
  function rabbit(c) {
    return wrap(c, `
      <ellipse cx="72" cy="52" rx="18" ry="46" fill="${c}"/>
      <ellipse cx="128" cy="52" rx="18" ry="46" fill="${c}"/>
      <ellipse cx="72" cy="52" rx="10" ry="36" fill="#ffccd5"/>
      <ellipse cx="128" cy="52" rx="10" ry="36" fill="#ffccd5"/>
      <ellipse cx="100" cy="130" rx="63" ry="58" fill="#fff9f6"/>
      <circle cx="80" cy="120" r="13" fill="${sh(c, 0.3)}"/>
      <circle cx="120" cy="120" r="13" fill="${sh(c, 0.3)}"/>
      <circle cx="80" cy="120" r="7.5" fill="#222"/>
      <circle cx="120" cy="120" r="7.5" fill="#222"/>
      <circle cx="84" cy="115" r="3.2" fill="#fff"/>
      <circle cx="124" cy="115" r="3.2" fill="#fff"/>
      <path d="M97,134 L100,138 L103,134 Z" fill="#ffaac0"/>
      <path d="M100,138 Q96,143 94,142" stroke="${sh(c, -0.1)}" stroke-width="1.5" fill="none"/>
      <path d="M100,138 Q104,143 106,142" stroke="${sh(c, -0.1)}" stroke-width="1.5" fill="none"/>
      <ellipse cx="68" cy="132" rx="12" ry="8" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="132" rx="12" ry="8" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 왕관형: 리더, 완전한 사랑, 최고 ────────────────────
  function royal(c) {
    return wrap(c, `
      <path d="M68,72 L78,42 L100,58 L122,42 L132,72Z" fill="${c}"/>
      <polygon points="68,72 78,42 68,30" fill="${sh(c, -0.1)}"/>
      <polygon points="132,72 122,42 132,30" fill="${sh(c, -0.1)}"/>
      <circle cx="100" cy="40" r="6.5" fill="${sh(c, 0.5)}"/>
      <circle cx="72" cy="43" r="5" fill="${sh(c, 0.5)}"/>
      <circle cx="128" cy="43" r="5" fill="${sh(c, 0.5)}"/>
      <ellipse cx="100" cy="130" rx="62" ry="58" fill="#fff9f6"/>
      <circle cx="80" cy="118" r="11" fill="${sh(c, 0.25)}"/>
      <circle cx="120" cy="118" r="11" fill="${sh(c, 0.25)}"/>
      <circle cx="80" cy="118" r="6" fill="#222"/>
      <circle cx="120" cy="118" r="6" fill="#222"/>
      <circle cx="84" cy="114" r="2.2" fill="#fff"/>
      <circle cx="124" cy="114" r="2.2" fill="#fff"/>
      <path d="M86,138 Q100,149 114,138" stroke="#bbb" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="130" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="130" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 낭만형: 하트 눈, 주위에 하트 ───────────────────────
  function romantic(c) {
    function heart(x, y, s, op) {
      return `<path d="M${x},${y + s * 0.35} C${x},${y} ${x - s},${y} ${x - s},${y + s * 0.5} C${x - s},${y + s} ${x},${y + s * 1.45} ${x},${y + s * 1.45} C${x},${y + s * 1.45} ${x + s},${y + s} ${x + s},${y + s * 0.5} C${x + s},${y} ${x},${y} ${x},${y + s * 0.35}Z" fill="${c}" opacity="${op}"/>`;
    }
    function heartEye(cx, cy, s) {
      return `<path d="M${cx},${cy + s * 0.35} C${cx},${cy} ${cx - s},${cy} ${cx - s},${cy + s * 0.5} C${cx - s},${cy + s} ${cx},${cy + s * 1.45} ${cx},${cy + s * 1.45} C${cx},${cy + s * 1.45} ${cx + s},${cy + s} ${cx + s},${cy + s * 0.5} C${cx + s},${cy} ${cx},${cy} ${cx},${cy + s * 0.35}Z" fill="${c}"/>`;
    }
    return wrap(c, `
      ${heart(50, 36, 14, 0.75)}
      ${heart(144, 26, 11, 0.8)}
      ${heart(162, 60, 8, 0.65)}
      ${heart(32, 68, 7, 0.6)}
      <ellipse cx="100" cy="130" rx="62" ry="58" fill="#fff9f6"/>
      ${heartEye(80, 110, 10)}
      ${heartEye(120, 110, 10)}
      <ellipse cx="68" cy="132" rx="14" ry="9" fill="#ffb3b3" opacity="0.65"/>
      <ellipse cx="132" cy="132" rx="14" ry="9" fill="#ffb3b3" opacity="0.65"/>
      <path d="M82,144 Q100,158 118,144" stroke="#ff9999" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `);
  }

  // ── 열정형: 불꽃 오라, 강한 눈썹 ───────────────────────
  function flame(c) {
    return wrap(c, `
      <path d="M100,16 C83,30 66,44 64,66 C61,86 75,100 100,100 C125,100 139,86 136,66 C134,44 117,30 100,16Z" fill="${c}" opacity="0.3"/>
      <path d="M100,28 C89,40 78,54 78,70 C78,83 88,91 100,91 C112,91 122,83 122,70 C122,54 111,40 100,28Z" fill="${sh(c, 0.45)}" opacity="0.5"/>
      <ellipse cx="100" cy="132" rx="62" ry="56" fill="#fff9f6"/>
      <circle cx="80" cy="120" r="10.5" fill="#2a2a2a"/>
      <circle cx="120" cy="120" r="10.5" fill="#2a2a2a"/>
      <circle cx="84" cy="115" r="3.5" fill="#fff"/>
      <circle cx="124" cy="115" r="3.5" fill="#fff"/>
      <path d="M68,106 Q80,99 90,106" stroke="#444" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M110,106 Q120,99 132,106" stroke="#444" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M82,140 Q100,152 118,140" stroke="#bbb" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="132" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="132" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 달/몽상형: 초승달, 별, 졸린 눈 ─────────────────────
  function moon(c) {
    return wrap(c, `
      <circle cx="122" cy="66" r="46" fill="${sh(c, 0.6)}" opacity="0.45"/>
      <circle cx="132" cy="60" r="38" fill="${sh(c, 0.88)}"/>
      <circle cx="48" cy="45" r="5" fill="${c}" opacity="0.8"/>
      <circle cx="36" cy="68" r="3.5" fill="${c}" opacity="0.6"/>
      <circle cx="58" cy="33" r="4" fill="${c}" opacity="0.7"/>
      <circle cx="30" cy="90" r="3" fill="${c}" opacity="0.5"/>
      <ellipse cx="100" cy="130" rx="62" ry="56" fill="#fff9f6"/>
      <path d="M70,118 Q80,109 90,118" stroke="#555" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M110,118 Q120,109 130,118" stroke="#555" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M86,140 Q100,149 114,140" stroke="#ccc" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="130" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="130" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <text x="140" y="104" font-size="13" fill="${c}" opacity="0.85" font-family="sans-serif" font-weight="bold">z</text>
      <text x="150" y="92" font-size="10" fill="${c}" opacity="0.65" font-family="sans-serif" font-weight="bold">z</text>
    `);
  }

  // ── 학자형: 동그란 안경, 머리카락 ──────────────────────
  function scholar(c) {
    return wrap(c, `
      <path d="M60,98 C52,78 56,52 100,42 C144,52 148,78 140,98 C134,72 118,64 100,62 C82,64 66,72 60,98Z" fill="${sh(c, -0.15)}"/>
      <ellipse cx="100" cy="130" rx="62" ry="58" fill="#fff9f6"/>
      <circle cx="80" cy="118" r="19" fill="none" stroke="${c}" stroke-width="4"/>
      <circle cx="120" cy="118" r="19" fill="none" stroke="${c}" stroke-width="4"/>
      <line x1="99" y1="118" x2="101" y2="118" stroke="${c}" stroke-width="4"/>
      <line x1="61" y1="118" x2="55" y2="122" stroke="${c}" stroke-width="3.2"/>
      <line x1="139" y1="118" x2="145" y2="122" stroke="${c}" stroke-width="3.2"/>
      <circle cx="80" cy="118" r="7" fill="#2a2a2a"/>
      <circle cx="120" cy="118" r="7" fill="#2a2a2a"/>
      <circle cx="84" cy="114" r="2.5" fill="#fff"/>
      <circle cx="124" cy="114" r="2.5" fill="#fff"/>
      <path d="M86,142 Q100,152 114,142" stroke="#ccc" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="132" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="132" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 별/반짝 형: 별 눈, 주위에 반짝이 ───────────────────
  function star(c) {
    function spark(x, y, r, op) {
      return `<path d="M${x},${y - r} L${x + r * 0.3},${y - r * 0.3} L${x + r},${y} L${x + r * 0.3},${y + r * 0.3} L${x},${y + r} L${x - r * 0.3},${y + r * 0.3} L${x - r},${y} L${x - r * 0.3},${y - r * 0.3}Z" fill="${c}" opacity="${op}"/>`;
    }
    function starEye(cx, cy) {
      return `<path d="M${cx},${cy - 11} L${cx + 3.5},${cy - 3.5} L${cx + 11},${cy} L${cx + 3.5},${cy + 3.5} L${cx},${cy + 11} L${cx - 3.5},${cy + 3.5} L${cx - 11},${cy} L${cx - 3.5},${cy - 3.5}Z" fill="${c}"/>`;
    }
    return wrap(c, `
      ${spark(50, 40, 12, 0.9)}
      ${spark(148, 30, 10, 0.8)}
      ${spark(164, 66, 7, 0.7)}
      ${spark(36, 72, 7, 0.65)}
      ${spark(170, 95, 5, 0.6)}
      <ellipse cx="100" cy="130" rx="62" ry="58" fill="#fff9f6"/>
      ${starEye(80, 118)}
      ${starEye(120, 118)}
      <ellipse cx="68" cy="134" rx="12" ry="8" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="134" rx="12" ry="8" fill="#ffb3b3" opacity="0.5"/>
      <path d="M78,146 Q100,160 122,146" stroke="#ccc" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `);
  }

  // ── 자연/힐링형: 꽃 왕관, 부드러운 눈 ──────────────────
  function nature(c) {
    const dk = sh(c, -0.1);
    return wrap(c, `
      <ellipse cx="78" cy="58" rx="13" ry="21" fill="${c}" transform="rotate(-30 78 58)"/>
      <ellipse cx="122" cy="58" rx="13" ry="21" fill="${c}" transform="rotate(30 122 58)"/>
      <ellipse cx="58" cy="72" rx="13" ry="21" fill="${dk}" transform="rotate(-55 58 72)"/>
      <ellipse cx="142" cy="72" rx="13" ry="21" fill="${dk}" transform="rotate(55 142 72)"/>
      <circle cx="100" cy="52" r="14" fill="#ffe066"/>
      <circle cx="100" cy="52" r="7" fill="#ffb800"/>
      <ellipse cx="100" cy="130" rx="62" ry="58" fill="#fff9f6"/>
      <path d="M70,118 Q80,110 90,118" stroke="#555" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M110,118 Q120,110 130,118" stroke="#555" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M82,140 Q100,151 118,140" stroke="#ccc" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="130" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="130" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 유령/신비형: 전생, 귀신 테마 ───────────────────────
  function ghost(c) {
    return wrap(c, `
      <path d="M62,112 C62,70 74,36 100,34 C126,36 138,70 138,112 L138,172 C130,164 120,174 112,164 C108,158 104,160 100,160 C96,160 92,158 88,164 C80,174 70,164 62,172Z" fill="${sh(c, 0.3)}" opacity="0.65"/>
      <ellipse cx="100" cy="128" rx="58" ry="54" fill="#fff9f6"/>
      <circle cx="84" cy="120" r="11" fill="#2a2a2a"/>
      <circle cx="116" cy="120" r="11" fill="#2a2a2a"/>
      <circle cx="88" cy="115" r="4" fill="${c}"/>
      <circle cx="120" cy="115" r="4" fill="${c}"/>
      <circle cx="88" cy="115" r="2" fill="#fff"/>
      <circle cx="120" cy="115" r="2" fill="#fff"/>
      <path d="M86,142 Q100,152 114,142" stroke="#ccc" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="132" rx="11" ry="7" fill="#bbaaff" opacity="0.4"/>
      <ellipse cx="132" cy="132" rx="11" ry="7" fill="#bbaaff" opacity="0.4"/>
    `);
  }

  // ── 기본형: 헤어 + 친근한 눈 ────────────────────────────
  function defaultChar(c) {
    return wrap(c, `
      <ellipse cx="100" cy="84" rx="62" ry="50" fill="${c}"/>
      <ellipse cx="100" cy="130" rx="64" ry="60" fill="#fff9f6"/>
      <circle cx="80" cy="120" r="11" fill="${sh(c, 0.25)}"/>
      <circle cx="120" cy="120" r="11" fill="${sh(c, 0.25)}"/>
      <circle cx="80" cy="120" r="6" fill="#222"/>
      <circle cx="120" cy="120" r="6" fill="#222"/>
      <circle cx="84" cy="115" r="2.5" fill="#fff"/>
      <circle cx="124" cy="115" r="2.5" fill="#fff"/>
      <path d="M82,138 Q100,151 118,138" stroke="#bbb" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="130" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="130" rx="11" ry="7" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 타입 판별 ────────────────────────────────────────────
  function charType(test, R) {
    const title = (R.title || '').toLowerCase();
    const sub = (R.sub || '').toLowerCase();
    const tags = (R.tags || []).join(' ').toLowerCase();
    const all = title + ' ' + sub + ' ' + tags;
    const ears = R.look?.ears;
    const prop = R.look?.prop;

    // 동물 계열
    if (/고양이|cat/.test(all) || ears === 'cat') return 'cat';
    if (/강아지|푸들|개\b|dog/.test(all) || ears === 'dog') return 'dog';
    if (/여우|fox/.test(all) || ears === 'fox') return 'fox';
    if (/곰|bear/.test(all) || ears === 'bear') return 'bear';
    if (/토끼|rabbit/.test(all)) return 'rabbit';

    // 전생/신비 계열
    if (/전생|귀신|유령|신비|영혼/.test(all) || (test && test.id === 'pastlife')) return 'ghost';

    // 소품/테마 계열
    if (prop === 'crown' || /완전한|완벽|왕|리더|최고/.test(all)) return 'royal';
    if (prop === 'heart' || /낭만|로맨틱|설렘|사랑|연인/.test(all)) return 'romantic';
    if (prop === 'flame' || /열정|불꽃|뜨거운|화끈|passionate/.test(all)) return 'flame';
    if (prop === 'moon' || /몽상|꿈꾸는|감성적|밤|달/.test(all)) return 'moon';
    if (prop === 'glasses' || prop === 'bulb' || /분석|연구|지식|학자|이론/.test(all)) return 'scholar';
    if (prop === 'star' || prop === 'sparkle' || /빛나는|스타|반짝|특별/.test(all)) return 'star';
    if (prop === 'leaf' || /자연|힐링|평화|식물|숲|청량/.test(all)) return 'nature';

    return 'default';
  }

  const CHARS = { cat, dog, fox, bear, rabbit, ghost, royal, romantic, flame, moon, scholar, star, nature, default: defaultChar };

  window.resultChar = function (test, R) {
    const c = R.color || '#888';
    return CHARS[charType(test, R)](c);
  };
})();
