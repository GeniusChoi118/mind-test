// ==============================
//  결과 화면 캐릭터 일러스트 — 타입별 SVG
//  각 캐릭터는 실루엣 자체가 다름
// ==============================
(function () {
  function sh(hex, amt) {
    if (!hex || hex[0] !== '#') return '#888';
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    return '#' + ((1 << 24) + (Math.round((t - r) * p + r) << 16) + (Math.round((t - g) * p + g) << 8) + Math.round((t - b) * p + b)).toString(16).slice(1);
  }
  function svg(viewBox, bg, inner) {
    return `<svg class="r-char" viewBox="${viewBox}" width="200" height="200" overflow="hidden" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="100" fill="#fff"/><circle cx="100" cy="100" r="100" fill="${bg}" opacity="0.25"/>${inner}</svg>`;
  }

  // ── 고양이: 앉은 고양이 전신 ──────────────────────────
  // 삼각 머리, 귀, 타원 몸통, 꼬리
  function cat(c) {
    const f = sh(c, 0.78), dk = sh(c, -0.15);
    return svg('0 0 200 200', sh(c, 0.9), `
      <ellipse cx="100" cy="148" rx="52" ry="38" fill="${c}"/>
      <ellipse cx="138" cy="162" rx="38" ry="12" fill="${dk}" transform="rotate(-18 138 162)"/>
      <ellipse cx="100" cy="96" rx="44" ry="42" fill="${c}"/>
      <polygon points="62,72 54,32 86,66" fill="${c}"/>
      <polygon points="138,72 146,32 114,66" fill="${c}"/>
      <polygon points="64,70 58,40 82,66" fill="#ffccd5"/>
      <polygon points="136,70 142,40 118,66" fill="#ffccd5"/>
      <ellipse cx="100" cy="96" rx="38" ry="36" fill="${f}"/>
      <path d="M74,88 C80,78 92,78 98,88" stroke="#333" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M102,88 C108,78 120,78 126,88" stroke="#333" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M97,100 L100,105 L103,100 Z" fill="#ff7799"/>
      <path d="M100,105 Q95,110 91,109" stroke="#ff7799" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M100,105 Q105,110 109,109" stroke="#ff7799" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="68" cy="108" rx="11" ry="6" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="132" cy="108" rx="11" ry="6" fill="#ffb3b3" opacity="0.5"/>
      <line x1="26" y1="100" x2="78" y2="97" stroke="#bbb" stroke-width="1.3"/>
      <line x1="26" y1="107" x2="78" y2="105" stroke="#bbb" stroke-width="1.3"/>
      <line x1="174" y1="100" x2="122" y2="97" stroke="#bbb" stroke-width="1.3"/>
      <line x1="174" y1="107" x2="122" y2="105" stroke="#bbb" stroke-width="1.3"/>
    `);
  }

  // ── 강아지: 쫑긋 귀, 주둥이 도드라짐, 혀 ─────────────
  function dog(c) {
    const f = sh(c, 0.72), dk = sh(c, -0.1);
    return svg('0 0 200 200', sh(c, 0.9), `
      <ellipse cx="100" cy="140" rx="54" ry="40" fill="${dk}"/>
      <ellipse cx="40" cy="118" rx="22" ry="44" fill="${dk}" transform="rotate(16 40 118)"/>
      <ellipse cx="160" cy="118" rx="22" ry="44" fill="${dk}" transform="rotate(-16 160 118)"/>
      <ellipse cx="100" cy="108" rx="62" ry="58" fill="${f}"/>
      <circle cx="78" cy="96" r="15" fill="#fff"/>
      <circle cx="122" cy="96" r="15" fill="#fff"/>
      <circle cx="78" cy="96" r="10" fill="${c}"/>
      <circle cx="122" cy="96" r="10" fill="${c}"/>
      <circle cx="78" cy="96" r="5.5" fill="#111"/>
      <circle cx="122" cy="96" r="5.5" fill="#111"/>
      <circle cx="82" cy="91" r="2.8" fill="#fff"/>
      <circle cx="126" cy="91" r="2.8" fill="#fff"/>
      <ellipse cx="100" cy="120" rx="26" ry="18" fill="${sh(c,0.55)}"/>
      <ellipse cx="100" cy="113" rx="12" ry="8" fill="#222"/>
      <path d="M88,128 Q100,138 112,128" stroke="#999" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="100" cy="138" rx="13" ry="11" fill="#ff9999"/>
      <ellipse cx="62" cy="114" rx="13" ry="8" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="138" cy="114" rx="13" ry="8" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 여우: 여우 프로필, 큰 귀, 풍성한 꼬리 ─────────────
  function fox(c) {
    const inner = sh(c, 0.65), cream = sh(c, 0.78);
    return svg('0 0 200 200', sh(c, 0.9), `
      <path d="M60,180 C52,160 44,130 54,106 C64,82 82,76 100,76 C118,76 136,82 146,106 C156,130 148,160 140,180Z" fill="${sh(c,0.5)}"/>
      <path d="M68,180 C62,162 56,136 64,114 C72,92 86,86 100,86 C114,86 128,92 136,114 C144,136 138,162 132,180Z" fill="${inner}"/>
      <polygon points="38,90 48,14 94,62" fill="${c}"/>
      <polygon points="162,90 152,14 106,62" fill="${c}"/>
      <polygon points="46,82 54,26 86,62" fill="${inner}"/>
      <polygon points="154,82 146,26 114,62" fill="${inner}"/>
      <path d="M34,118 C36,78 58,54 100,52 C142,54 164,78 166,118 C164,152 138,170 100,170 C62,170 36,152 34,118Z" fill="${sh(c,0.82)}"/>
      <ellipse cx="100" cy="138" rx="40" ry="26" fill="${cream}"/>
      <ellipse cx="78" cy="108" rx="13" ry="11" fill="${sh(c,0.3)}"/>
      <ellipse cx="122" cy="108" rx="13" ry="11" fill="${sh(c,0.3)}"/>
      <ellipse cx="78" cy="109" rx="6.5" ry="8.5" fill="#111"/>
      <ellipse cx="122" cy="109" rx="6.5" ry="8.5" fill="#111"/>
      <circle cx="82" cy="104" r="2.5" fill="#fff"/>
      <circle cx="126" cy="104" r="2.5" fill="#fff"/>
      <path d="M97,126 L100,131 L103,126 Z" fill="#333"/>
      <path d="M100,131 Q96,137 93,136" stroke="#888" stroke-width="1.5" fill="none"/>
      <path d="M100,131 Q104,137 107,136" stroke="#888" stroke-width="1.5" fill="none"/>
      <ellipse cx="66" cy="126" rx="12" ry="7" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="134" cy="126" rx="12" ry="7" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 곰: 초광폭, 콩알 눈, 뚱뚱한 느낌 ─────────────────
  function bear(c) {
    const f = sh(c, 0.78);
    return svg('0 0 200 200', sh(c, 0.9), `
      <circle cx="50" cy="52" r="30" fill="${c}"/>
      <circle cx="150" cy="52" r="30" fill="${c}"/>
      <circle cx="50" cy="52" r="16" fill="${sh(c,-0.22)}"/>
      <circle cx="150" cy="52" r="16" fill="${sh(c,-0.22)}"/>
      <ellipse cx="100" cy="124" rx="82" ry="70" fill="${c}"/>
      <ellipse cx="100" cy="120" rx="72" ry="64" fill="${f}"/>
      <ellipse cx="100" cy="142" rx="38" ry="26" fill="${sh(c,0.68)}"/>
      <circle cx="76" cy="108" r="11" fill="#111"/>
      <circle cx="124" cy="108" r="11" fill="#111"/>
      <circle cx="81" cy="102" r="4.5" fill="#fff"/>
      <circle cx="129" cy="102" r="4.5" fill="#fff"/>
      <ellipse cx="100" cy="134" rx="14" ry="9" fill="#111"/>
      <path d="M90,144 Q100,154 110,144" stroke="#555" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <ellipse cx="58" cy="122" rx="20" ry="13" fill="#ffb3b3" opacity="0.55"/>
      <ellipse cx="142" cy="122" rx="20" ry="13" fill="#ffb3b3" opacity="0.55"/>
    `);
  }

  // ── 토끼: 귀가 절반, 조그만 얼굴 ────────────────────
  function rabbit(c) {
    return svg('0 0 200 200', sh(c, 0.9), `
      <ellipse cx="68" cy="52" rx="22" ry="56" fill="${c}"/>
      <ellipse cx="132" cy="52" rx="22" ry="56" fill="${c}"/>
      <ellipse cx="68" cy="52" rx="12" ry="45" fill="#ffccd5"/>
      <ellipse cx="132" cy="52" rx="12" ry="45" fill="#ffccd5"/>
      <ellipse cx="100" cy="142" rx="56" ry="50" fill="${sh(c,0.8)}"/>
      <circle cx="82" cy="132" r="16" fill="${sh(c,0.3)}"/>
      <circle cx="118" cy="132" r="16" fill="${sh(c,0.3)}"/>
      <circle cx="82" cy="132" r="9.5" fill="#111"/>
      <circle cx="118" cy="132" r="9.5" fill="#111"/>
      <circle cx="88" cy="126" r="4" fill="#fff"/>
      <circle cx="124" cy="126" r="4" fill="#fff"/>
      <path d="M97,146 L100,151 L103,146 Z" fill="#ffaac0"/>
      <path d="M100,151 Q96,156 94,155" stroke="${sh(c,-0.1)}" stroke-width="1.8" fill="none"/>
      <path d="M100,151 Q104,156 106,155" stroke="${sh(c,-0.1)}" stroke-width="1.8" fill="none"/>
      <ellipse cx="66" cy="144" rx="13" ry="8" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="134" cy="144" rx="13" ry="8" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 왕관형: 왕관 1/3 차지, 위엄 ─────────────────────
  function royal(c) {
    const gold = sh(c, 0.35);
    return svg('0 0 200 200', sh(c, 0.9), `
      <path d="M52,80 L66,28 L100,52 L134,28 L148,80Z" fill="${c}"/>
      <polygon points="52,80 66,28 50,16" fill="${sh(c,-0.2)}"/>
      <polygon points="148,80 134,28 150,16" fill="${sh(c,-0.2)}"/>
      <rect x="52" y="72" width="96" height="14" rx="5" fill="${sh(c,-0.1)}"/>
      <circle cx="100" cy="34" r="10" fill="${gold}"/>
      <circle cx="66" cy="32" r="7" fill="${gold}"/>
      <circle cx="134" cy="32" r="7" fill="${gold}"/>
      <circle cx="100" cy="34" r="4.5" fill="${sh(c,0.6)}"/>
      <circle cx="66" cy="32" r="3" fill="${sh(c,0.6)}"/>
      <circle cx="134" cy="32" r="3" fill="${sh(c,0.6)}"/>
      <ellipse cx="100" cy="140" rx="62" ry="58" fill="#fff9f6"/>
      <ellipse cx="80" cy="128" rx="12" ry="10" fill="${sh(c,0.25)}"/>
      <ellipse cx="120" cy="128" rx="12" ry="10" fill="${sh(c,0.25)}"/>
      <ellipse cx="80" cy="128" rx="6.5" ry="7" fill="#111"/>
      <ellipse cx="120" cy="128" rx="6.5" ry="7" fill="#111"/>
      <circle cx="84" cy="123" r="2.5" fill="#fff"/>
      <circle cx="124" cy="123" r="2.5" fill="#fff"/>
      <path d="M86,148 Q100,158 114,148" stroke="#bbb" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="66" cy="140" rx="12" ry="7" fill="#ffb3b3" opacity="0.4"/>
      <ellipse cx="134" cy="140" rx="12" ry="7" fill="#ffb3b3" opacity="0.4"/>
    `);
  }

  // ── 낭만형: 하트 실루엣, 하트 눈, 넘치는 하트들 ───────
  function romantic(c) {
    function h(x, y, s, op) {
      return `<path d="M${x},${y+s*.35} C${x},${y} ${x-s},${y} ${x-s},${y+s*.5} C${x-s},${y+s} ${x},${y+s*1.45} ${x},${y+s*1.45} C${x},${y+s*1.45} ${x+s},${y+s} ${x+s},${y+s*.5} C${x+s},${y} ${x},${y} ${x},${y+s*.35}Z" fill="${c}" opacity="${op}"/>`;
    }
    // 하트 모양 얼굴 배경
    const hbg = `<path d="M100,170 C60,148 20,124 20,88 C20,60 42,42 62,42 C80,42 92,52 100,62 C108,52 120,42 138,42 C158,42 180,60 180,88 C180,124 140,148 100,170Z" fill="${sh(c,0.82)}"/>`;
    return svg('0 0 200 200', sh(c, 0.9), `
      ${hbg}
      ${h(50,32,16,.82)} ${h(144,24,13,.76)} ${h(168,58,10,.66)}
      ${h(28,66,9,.62)} ${h(172,94,8,.58)}
      <ellipse cx="100" cy="112" rx="58" ry="54" fill="#fff9f6"/>
      ${h(76,100,13,1)} ${h(118,100,13,1)}
      <ellipse cx="62" cy="124" rx="17" ry="10" fill="#ffb3b3" opacity="0.72"/>
      <ellipse cx="138" cy="124" rx="17" ry="10" fill="#ffb3b3" opacity="0.72"/>
      <path d="M80,136 Q100,152 120,136" stroke="${sh(c,-0.2)}" stroke-width="3" fill="none" stroke-linecap="round"/>
    `);
  }

  // ── 열정형: 불꽃 실루엣이 캐릭터 자체 ──────────────
  function flame(c) {
    const lo = sh(c, 0.4), hi = sh(c, 0.65), core = sh(c, 0.82);
    return svg('0 0 200 200', sh(c, -0.5), `
      <path d="M100,8 C72,28 44,52 42,82 C39,112 58,136 100,136 C142,136 161,112 158,82 C156,52 128,28 100,8Z" fill="${c}"/>
      <path d="M100,24 C78,42 60,62 60,86 C60,106 76,122 100,122 C124,122 140,106 140,86 C140,62 122,42 100,24Z" fill="${lo}"/>
      <path d="M100,44 C86,58 76,74 76,92 C76,106 86,116 100,116 C114,116 124,106 124,92 C124,74 114,58 100,44Z" fill="${hi}"/>
      <path d="M100,64 C92,72 88,84 88,96 C88,106 92,114 100,114 C108,114 112,106 112,96 C112,84 108,72 100,64Z" fill="${core}"/>
      <ellipse cx="100" cy="150" rx="54" ry="44" fill="#fff9f6"/>
      <path d="M68,138 Q80,130 90,138" stroke="#333" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M110,138 Q120,130 132,138" stroke="#333" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="148" r="10" fill="#111"/>
      <circle cx="120" cy="148" r="10" fill="#111"/>
      <circle cx="84" cy="143" r="3.5" fill="#fff"/>
      <circle cx="124" cy="143" r="3.5" fill="#fff"/>
      <path d="M82,164 Q100,176 118,164" stroke="#bbb" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="66" cy="156" rx="11" ry="7" fill="#ffb3b3" opacity="0.42"/>
      <ellipse cx="134" cy="156" rx="11" ry="7" fill="#ffb3b3" opacity="0.42"/>
    `);
  }

  // ── 달/몽상형: 초승달 모양에 얼굴, 별이 뜨는 밤 ────
  function moon(c) {
    const dark = sh(c, -0.6), myellow = '#ffe8a0';
    return svg('0 0 200 200', dark, `
      <circle cx="30" cy="34" r="2.5" fill="#fff" opacity=".8"/>
      <circle cx="170" cy="40" r="2" fill="#fff" opacity=".72"/>
      <circle cx="45" cy="70" r="1.8" fill="#fff" opacity=".65"/>
      <circle cx="162" cy="78" r="2.2" fill="#fff" opacity=".76"/>
      <circle cx="20" cy="112" r="1.5" fill="#fff" opacity=".65"/>
      <circle cx="178" cy="130" r="2" fill="#fff" opacity=".7"/>
      <circle cx="52" cy="162" r="1.5" fill="#fff" opacity=".52"/>
      <circle cx="148" cy="168" r="1.8" fill="#fff" opacity=".58"/>
      <circle cx="96" cy="104" r="78" fill="${myellow}"/>
      <circle cx="126" cy="84" r="66" fill="${dark}"/>
      <ellipse cx="66" cy="118" rx="11" ry="9" fill="${myellow}" opacity=".5"/>
      <path d="M42,106 C46,96 54,90 62,96" stroke="#664" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M68,106 C72,96 80,90 88,96" stroke="#664" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M46,118 Q66,130 86,118" stroke="#886" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="36" cy="112" rx="10" ry="7" fill="#ffdb99" opacity=".45"/>
      <ellipse cx="78" cy="120" rx="10" ry="7" fill="#ffdb99" opacity=".45"/>
      <text x="140" y="72" font-size="16" fill="${myellow}" opacity=".9" font-family="sans-serif" font-weight="bold">z</text>
      <text x="154" y="56" font-size="12" fill="${myellow}" opacity=".65" font-family="sans-serif" font-weight="bold">z</text>
      <text x="162" y="44" font-size="9" fill="${myellow}" opacity=".5" font-family="sans-serif" font-weight="bold">z</text>
    `);
  }

  // ── 학자형: 거대 안경이 주인공, 헤어, 책 ─────────────
  function scholar(c) {
    return svg('0 0 200 200', sh(c, 0.9), `
      <path d="M54,98 C46,72 52,44 100,36 C148,44 154,72 146,98 C138,66 122,58 100,56 C78,58 62,66 54,98Z" fill="${sh(c,-0.15)}"/>
      <ellipse cx="100" cy="134" rx="62" ry="58" fill="#fff9f6"/>
      <circle cx="78" cy="122" r="23" fill="none" stroke="${c}" stroke-width="5"/>
      <circle cx="122" cy="122" r="23" fill="none" stroke="${c}" stroke-width="5"/>
      <line x1="101" y1="122" x2="99" y2="122" stroke="${c}" stroke-width="5"/>
      <line x1="55" y1="122" x2="48" y2="127" stroke="${c}" stroke-width="4"/>
      <line x1="145" y1="122" x2="152" y2="127" stroke="${c}" stroke-width="4"/>
      <circle cx="78" cy="122" r="9" fill="#111"/>
      <circle cx="122" cy="122" r="9" fill="#111"/>
      <circle cx="84" cy="116" r="3.5" fill="#fff"/>
      <circle cx="128" cy="116" r="3.5" fill="#fff"/>
      <path d="M86,148 Q100,158 114,148" stroke="#ccc" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="64" cy="138" rx="13" ry="8" fill="#ffb3b3" opacity="0.46"/>
      <ellipse cx="136" cy="138" rx="13" ry="8" fill="#ffb3b3" opacity="0.46"/>
      <rect x="34" y="158" width="30" height="22" rx="3" fill="${c}" opacity=".7"/>
      <rect x="38" y="162" width="22" height="2.5" rx="1" fill="#fff" opacity=".6"/>
      <rect x="38" y="167" width="22" height="2.5" rx="1" fill="#fff" opacity=".6"/>
      <rect x="38" y="172" width="16" height="2.5" rx="1" fill="#fff" opacity=".6"/>
    `);
  }

  // ── 별형: 오각별 모양 얼굴 ──────────────────────────
  function star(c) {
    function spark(x, y, r, op) {
      const pts = [0,72,144,216,288].map(a => {
        const ar = a * Math.PI / 180, br = (a + 36) * Math.PI / 180;
        return `${(x+r*Math.sin(ar)).toFixed(1)},${(y-r*Math.cos(ar)).toFixed(1)} ${(x+r*.4*Math.sin(br)).toFixed(1)},${(y-r*.4*Math.cos(br)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="${c}" opacity="${op}"/>`;
    }
    // 오각별 얼굴
    const starPts = [0,72,144,216,288].map(a => {
      const ar = a * Math.PI / 180, br = (a + 36) * Math.PI / 180;
      return `${(100+80*Math.sin(ar)).toFixed(1)},${(100-80*Math.cos(ar)).toFixed(1)} ${(100+36*Math.sin(br)).toFixed(1)},${(100-36*Math.cos(br)).toFixed(1)}`;
    }).join(' ');
    function starEye(cx, cy) {
      const pts = [0,72,144,216,288].map(a => {
        const ar = a * Math.PI / 180, br = (a + 36) * Math.PI / 180;
        return `${(cx+13*Math.sin(ar)).toFixed(1)},${(cy-13*Math.cos(ar)).toFixed(1)} ${(cx+5.5*Math.sin(br)).toFixed(1)},${(cy-5.5*Math.cos(br)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="${c}"/>`;
    }
    return svg('0 0 200 200', sh(c, 0.88), `
      ${spark(50,42,13,.88)} ${spark(150,30,11,.82)} ${spark(170,68,8,.72)}
      ${spark(32,76,8,.68)} ${spark(174,100,6,.6)} ${spark(26,116,6,.55)}
      <polygon points="${starPts}" fill="${sh(c,0.78)}"/>
      <polygon points="${starPts}" fill="${sh(c,0.4)}" opacity=".3"/>
      ${starEye(78,106)} ${starEye(122,106)}
      <circle cx="78" cy="106" r="4.5" fill="#111"/>
      <circle cx="122" cy="106" r="4.5" fill="#111"/>
      <circle cx="81" cy="101" r="2" fill="#fff"/>
      <circle cx="125" cy="101" r="2" fill="#fff"/>
      <path d="M82,124 Q100,138 118,124" stroke="#bbb" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="66" cy="118" rx="11" ry="7" fill="#ffb3b3" opacity="0.46"/>
      <ellipse cx="134" cy="118" rx="11" ry="7" fill="#ffb3b3" opacity="0.46"/>
    `);
  }

  // ── 자연형: 꽃잎 안에 얼굴, 꽃 모양 ────────────────
  function nature(c) {
    const dk = sh(c, -0.12), lc = sh(c, 0.6);
    return svg('0 0 200 200', '#e8f5e9', `
      <ellipse cx="100" cy="56" rx="17" ry="30" fill="${c}"/>
      <ellipse cx="100" cy="56" rx="17" ry="30" fill="${c}" transform="rotate(45 100 100)"/>
      <ellipse cx="100" cy="56" rx="17" ry="30" fill="${dk}" transform="rotate(90 100 100)"/>
      <ellipse cx="100" cy="56" rx="17" ry="30" fill="${dk}" transform="rotate(135 100 100)"/>
      <ellipse cx="100" cy="56" rx="17" ry="30" fill="${lc}" transform="rotate(180 100 100)"/>
      <ellipse cx="100" cy="56" rx="17" ry="30" fill="${lc}" transform="rotate(225 100 100)"/>
      <ellipse cx="100" cy="56" rx="17" ry="30" fill="${c}" transform="rotate(270 100 100)"/>
      <ellipse cx="100" cy="56" rx="17" ry="30" fill="${c}" transform="rotate(315 100 100)"/>
      <circle cx="100" cy="100" r="52" fill="#fff9f6"/>
      <circle cx="100" cy="100" r="58" fill="#fff9f6"/>
      <path d="M72,92 Q80,84 88,92" stroke="#555" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M112,92 Q120,84 128,92" stroke="#555" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M82,114 Q100,125 118,114" stroke="#aaa" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="66" cy="104" rx="13" ry="8" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="134" cy="104" rx="13" ry="8" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 유령형: 시트 유령 실루엣, 보라 밤 배경 ───────────
  function ghost(c) {
    const gc = sh(c, 0.4);
    return svg('0 0 200 200', '#1e1030', `
      <circle cx="30" cy="38" r="2.5" fill="#c8aaff" opacity=".65"/>
      <circle cx="166" cy="32" r="2" fill="#c8aaff" opacity=".6"/>
      <circle cx="24" cy="84" r="1.8" fill="#c8aaff" opacity=".5"/>
      <circle cx="176" cy="90" r="2" fill="#c8aaff" opacity=".56"/>
      <circle cx="38" cy="150" r="1.5" fill="#c8aaff" opacity=".45"/>
      <circle cx="164" cy="162" r="1.5" fill="#c8aaff" opacity=".5"/>
      <path d="M42,100 C42,56 62,22 100,20 C138,22 158,56 158,100 L158,180 C150,172 140,182 132,170 C126,162 122,166 116,168 C112,170 108,168 104,166 C101,164 99,166 97,168 C93,170 88,174 82,168 C74,160 68,172 60,180Z" fill="${gc}"/>
      <ellipse cx="84" cy="96" r="16" fill="#fff"/>
      <ellipse cx="116" cy="96" r="16" fill="#fff"/>
      <circle cx="84" cy="96" r="10" fill="#111"/>
      <circle cx="116" cy="96" r="10" fill="#111"/>
      <circle cx="90" cy="90" r="4" fill="${c}"/>
      <circle cx="122" cy="90" r="4" fill="${c}"/>
      <circle cx="90" cy="90" r="2" fill="#fff"/>
      <circle cx="122" cy="90" r="2" fill="#fff"/>
      <path d="M86,118 Q100,128 114,118" stroke="#aaa" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="66" cy="108" rx="13" ry="8" fill="#c8b8ff" opacity="0.5"/>
      <ellipse cx="134" cy="108" rx="13" ry="8" fill="#c8b8ff" opacity="0.5"/>
    `);
  }

  // ── 기본형 ───────────────────────────────────────────
  function defaultChar(c) {
    return svg('0 0 200 200', sh(c, 0.9), `
      <ellipse cx="100" cy="84" rx="64" ry="52" fill="${c}"/>
      <ellipse cx="100" cy="134" rx="64" ry="60" fill="#fff9f6"/>
      <circle cx="80" cy="122" r="12" fill="${sh(c,0.25)}"/>
      <circle cx="120" cy="122" r="12" fill="${sh(c,0.25)}"/>
      <circle cx="80" cy="122" r="6.5" fill="#111"/>
      <circle cx="120" cy="122" r="6.5" fill="#111"/>
      <circle cx="84" cy="117" r="2.8" fill="#fff"/>
      <circle cx="124" cy="117" r="2.8" fill="#fff"/>
      <path d="M82,142 Q100,154 118,142" stroke="#bbb" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="66" cy="134" rx="12" ry="8" fill="#ffb3b3" opacity="0.5"/>
      <ellipse cx="134" cy="134" rx="12" ry="8" fill="#ffb3b3" opacity="0.5"/>
    `);
  }

  // ── 타입 판별 ─────────────────────────────────────────
  function charType(test, R) {
    const all = [(R.title||''), (R.sub||''), ...(R.tags||[])].join(' ').toLowerCase();
    const ears = R.look?.ears, prop = R.look?.prop;

    if (/고양이|cat/.test(all) || ears === 'cat') return 'cat';
    if (/강아지|푸들|개\b|dog/.test(all) || ears === 'dog') return 'dog';
    if (/여우|fox/.test(all) || ears === 'fox') return 'fox';
    if (/곰|bear/.test(all) || ears === 'bear') return 'bear';
    if (/토끼|rabbit/.test(all)) return 'rabbit';
    if (/전생|귀신|유령|신비|영혼/.test(all) || (test && test.id === 'pastlife')) return 'ghost';
    if (prop === 'crown' || /완전한|완벽|왕|리더|최고/.test(all)) return 'royal';
    if (prop === 'heart' || /낭만|로맨틱|설렘|사랑|연인/.test(all)) return 'romantic';
    if (prop === 'flame' || /열정|불꽃|뜨거운|화끈/.test(all)) return 'flame';
    if (prop === 'moon' || /몽상|꿈꾸는|감성적|밤|달/.test(all)) return 'moon';
    if (prop === 'glasses' || prop === 'bulb' || /분석|연구|지식|학자|이론/.test(all)) return 'scholar';
    if (prop === 'star' || prop === 'sparkle' || /빛나는|스타|반짝|특별/.test(all)) return 'star';
    if (prop === 'leaf' || /자연|힐링|평화|식물|숲|청량/.test(all)) return 'nature';
    return 'default';
  }

  const CHARS = { cat, dog, fox, bear, rabbit, ghost, royal, romantic, flame, moon, scholar, star, nature, default: defaultChar };

  window.resultChar = function (test, R) {
    return CHARS[charType(test, R)](R.color || '#888');
  };
})();
