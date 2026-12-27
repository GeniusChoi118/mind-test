// ==============================
//  결과 화면 캐릭터 일러스트 — 타입별 SVG
//  사이트 로고(동글이)와 같은 그림체: 그라데이션 몸통 + 타입별 귀·소품
// ==============================
(function () {
  function sh(hex, amt) {
    if (!hex || hex[0] !== '#') hex = '#888888';
    if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    return '#' + ((1 << 24) + (Math.round((t - r) * p + r) << 16) + (Math.round((t - g) * p + g) << 8) + Math.round((t - b) * p + b)).toString(16).slice(1);
  }
  let uid = 0;
  const INK = '#2a2a33';

  // 배경(부드러운 원형 그라데이션) + 바닥 그림자 + 내용
  function svg(c, inner, id, extraDefs) {
    return `<svg class="r-char" viewBox="0 0 200 200" width="200" height="200" overflow="hidden" xmlns="http://www.w3.org/2000/svg"><defs>
      <radialGradient id="bg${id}" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${sh(c, 0.68)}"/></radialGradient>
      <linearGradient id="bd${id}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${sh(c, 0.22)}"/><stop offset="1" stop-color="${sh(c, -0.14)}"/></linearGradient>
      ${extraDefs || ''}</defs>
      <circle cx="100" cy="100" r="100" fill="url(#bg${id})"/>
      <ellipse cx="100" cy="178" rx="56" ry="8" fill="${sh(c, -0.4)}" opacity=".13"/>
      ${inner}</svg>`;
  }

  // 몸통(로고와 같은 동글이 모양). top: 머리 꼭대기 y
  function body(id, top = 56) {
    const k = (172 - top) / 116;
    const y = (v) => (172 - (172 - v) * k).toFixed(1);
    return `<path d="M100 ${y(56)}C146 ${y(56)} 168 ${y(92)} 168 ${y(124)}C168 ${y(160)} 140 172 100 172C60 172 32 ${y(160)} 32 ${y(124)}C32 ${y(92)} 54 ${y(56)} 100 ${y(56)}Z" fill="url(#bd${id})"/>
      <ellipse cx="64" cy="${y(84)}" rx="15" ry="8" fill="#fff" opacity=".42" transform="rotate(-32 64 ${y(84)})"/>`;
  }

  // 얼굴 (eyes: dot | happy | heart | star | sleepy | wink, mouth: smile | open | cat | small)
  function face({ eyes = 'dot', mouth = 'smile', y = 120, cheek = '#ffb3a3', brow = false } = {}) {
    const L = 78, R = 122;
    let e = '';
    if (eyes === 'dot') e = [L, R].map((x) => `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="9.5" fill="${INK}"/><circle cx="${x + 3}" cy="${y - 4}" r="3.2" fill="#fff"/><circle cx="${x - 2.5}" cy="${y + 4}" r="1.4" fill="#fff"/>`).join('');
    if (eyes === 'happy') e = [L, R].map((x) => `<path d="M${x - 8} ${y + 2}Q${x} ${y - 9} ${x + 8} ${y + 2}" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('');
    if (eyes === 'sleepy') e = [L, R].map((x) => `<path d="M${x - 8} ${y - 1}Q${x} ${y + 7} ${x + 8} ${y - 1}" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('');
    if (eyes === 'wink') e = `<ellipse cx="${L}" cy="${y}" rx="7.5" ry="9.5" fill="${INK}"/><circle cx="${L + 3}" cy="${y - 4}" r="3.2" fill="#fff"/><path d="M${R - 8} ${y + 2}Q${R} ${y - 9} ${R + 8} ${y + 2}" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    if (eyes === 'heart') e = [L, R].map((x) => `<path d="M${x} ${y + 9}C${x - 15} ${y} ${x - 10} ${y - 11} ${x} ${y - 4}C${x + 10} ${y - 11} ${x + 15} ${y} ${x} ${y + 9}Z" fill="#ff4d6d"/><circle cx="${x - 4}" cy="${y - 3}" r="2.2" fill="#fff" opacity=".8"/>`).join('');
    if (eyes === 'star') e = [L, R].map((x) => `<path d="M${x} ${y - 11}L${x + 3.3} ${y - 3.5}L${x + 11} ${y - 3}L${x + 5} ${y + 2.2}L${x + 7} ${y + 10}L${x} ${y + 5.6}L${x - 7} ${y + 10}L${x - 5} ${y + 2.2}L${x - 11} ${y - 3}L${x - 3.3} ${y - 3.5}Z" fill="#ffc23d" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`).join('');
    let m = '';
    const my = y + 16;
    if (mouth === 'smile') m = `<path d="M92 ${my}Q100 ${my + 8} 108 ${my}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if (mouth === 'small') m = `<path d="M95 ${my}Q100 ${my + 4} 105 ${my}" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
    if (mouth === 'open') m = `<path d="M91 ${my - 2}Q100 ${my - 1} 109 ${my - 2}Q108 ${my + 11} 100 ${my + 11}Q92 ${my + 11} 91 ${my - 2}Z" fill="${INK}"/><path d="M94.5 ${my + 6}Q100 ${my + 2} 105.5 ${my + 6}Q103 ${my + 10} 100 ${my + 10}Q97 ${my + 10} 94.5 ${my + 6}Z" fill="#ff7a8a"/>`;
    if (mouth === 'cat') m = `<path d="M90 ${my}Q95 ${my + 6} 100 ${my}Q105 ${my + 6} 110 ${my}" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const b = brow ? `<path d="M68 ${y - 17}L86 ${y - 13}M132 ${y - 17}L114 ${y - 13}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` : '';
    const ck = `<ellipse cx="60" cy="${y + 12}" rx="9" ry="5.5" fill="${cheek}" opacity=".85"/><ellipse cx="140" cy="${y + 12}" rx="9" ry="5.5" fill="${cheek}" opacity=".85"/>`;
    return ck + e + b + m;
  }

  const spark = (x, y, s, col) => `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="${col}"/>`;
  const heart = (x, y, s, col, rot = 0) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 6C-9 0-6-7 0-3C6-7 9 0 0 6Z" fill="${col}"/>`;
  const star5 = (x, y, r, col) => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); }
    return `<path d="${d}Z" fill="${col}" stroke-linejoin="round"/>`;
  };

  // ── 고양이 ──
  function cat(c, id) {
    const d = sh(c, -0.18);
    return svg(c, `
      <path d="M150 160C178 156 182 126 166 116" stroke="${d}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M44 92L46 44L84 70Z" fill="${d}" stroke="${d}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M156 92L154 44L116 70Z" fill="${d}" stroke="${d}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M52 80L53 56L72 70Z" fill="#ffc2cc"/><path d="M148 80L147 56L128 70Z" fill="#ffc2cc"/>
      ${body(id, 62)}
      <path d="M100 66L94 78M100 66L106 78" stroke="${d}" stroke-width="3" opacity=".35" stroke-linecap="round"/>
      ${face({ eyes: 'dot', mouth: 'cat', y: 120 })}
      <path d="M97 130L100 133L103 130Z" fill="#ff7a8a"/>
      <path d="M40 124L60 127M40 134L60 133M160 124L140 127M160 134L140 133" stroke="${INK}" stroke-width="2.2" opacity=".55" stroke-linecap="round"/>`, id);
  }

  // ── 강아지 ──
  function dog(c, id) {
    const d = sh(c, -0.22);
    return svg(c, `
      ${body(id, 58)}
      <ellipse cx="100" cy="140" rx="30" ry="22" fill="#fff" opacity=".72"/>
      <path d="M70 66C40 58 22 100 30 126C36 142 54 136 58 118C62 100 76 80 70 66Z" fill="${d}"/>
      <path d="M130 66C160 58 178 100 170 126C164 142 146 136 142 118C138 100 124 80 130 66Z" fill="${d}"/>
      <ellipse cx="122" cy="112" rx="15" ry="13" fill="${d}" opacity=".45"/>
      ${face({ eyes: 'dot', mouth: 'open', y: 114 })}
      <ellipse cx="100" cy="128" rx="7.5" ry="5.5" fill="${INK}"/><ellipse cx="98" cy="126.5" rx="2.4" ry="1.4" fill="#fff" opacity=".7"/>`, id);
  }

  // ── 여우 ──
  function fox(c, id) {
    const d = sh(c, -0.2);
    return svg(c, `
      <path d="M152 168C192 160 190 112 170 100C178 124 164 140 146 146Z" fill="${d}"/>
      <path d="M170 100C180 112 182 126 176 140C172 128 168 116 160 108Z" fill="#fff"/>
      <path d="M38 98L40 30L90 68Z" fill="${d}" stroke="${d}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M162 98L160 30L110 68Z" fill="${d}" stroke="${d}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M48 84L49 46L76 68Z" fill="${INK}" opacity=".75"/><path d="M152 84L151 46L124 68Z" fill="${INK}" opacity=".75"/>
      ${body(id, 60)}
      <path d="M32 126C48 120 70 124 100 150C130 124 152 120 168 126C166 158 140 172 100 172C60 172 34 158 32 126Z" fill="#fff" opacity=".9"/>
      ${face({ eyes: 'happy', mouth: 'small', y: 116 })}
      <ellipse cx="100" cy="142" rx="6" ry="4.5" fill="${INK}"/>`, id);
  }

  // ── 곰 ──
  function bear(c, id) {
    const d = sh(c, -0.2);
    return svg(c, `
      <circle cx="54" cy="66" r="20" fill="${d}"/><circle cx="146" cy="66" r="20" fill="${d}"/>
      <circle cx="54" cy="66" r="10" fill="${sh(c, 0.45)}"/><circle cx="146" cy="66" r="10" fill="${sh(c, 0.45)}"/>
      ${body(id, 58)}
      <ellipse cx="100" cy="140" rx="24" ry="18" fill="#fff" opacity=".7"/>
      ${face({ eyes: 'dot', mouth: 'small', y: 114 })}
      <ellipse cx="100" cy="133" rx="8" ry="5.5" fill="${INK}"/>`, id);
  }

  // ── 토끼 ──
  function rabbit(c, id) {
    const d = sh(c, -0.1);
    return svg(c, `
      <path d="M70 84C56 54 58 18 72 16C86 14 90 52 88 82Z" fill="${d}"/>
      <path d="M130 84C144 54 142 18 128 16C114 14 110 52 112 82Z" fill="${d}"/>
      <path d="M73 76C66 54 66 30 73 28C80 28 82 54 81 76Z" fill="#ffc2cc"/>
      <path d="M127 76C134 54 134 30 127 28C120 28 118 54 119 76Z" fill="#ffc2cc"/>
      ${body(id, 70)}
      ${face({ eyes: 'dot', mouth: 'cat', y: 124 })}
      <path d="M96 134L100 137L104 134Z" fill="#ff7a8a"/>
      <rect x="95" y="140" width="10" height="8" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`, id);
  }

  // ── 유령(전생·신비) ──
  function ghost(c, id) {
    const g = sh(c, 0.55);
    return svg(c, `
      ${spark(40, 56, 7, sh(c, 0.2))}${spark(160, 70, 5, sh(c, 0.3))}${spark(150, 40, 4, '#ffd36e')}
      <path d="M100 36C140 36 160 66 160 104V164C160 172 150 174 145 166C140 158 132 158 127 166C122 174 112 174 108 166C104 158 96 158 92 166C88 174 78 174 73 166C68 158 60 158 55 166C50 174 40 172 40 164V104C40 66 60 36 100 36Z" fill="${g}" stroke="${sh(c, 0.25)}" stroke-width="3"/>
      <ellipse cx="66" cy="66" rx="13" ry="7" fill="#fff" opacity=".7" transform="rotate(-36 66 66)"/>
      <path d="M40 116C28 112 24 100 30 94" stroke="${g}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M160 116C172 112 176 100 170 94" stroke="${g}" stroke-width="10" fill="none" stroke-linecap="round"/>
      ${face({ eyes: 'dot', mouth: 'open', y: 102, cheek: sh(c, 0.1) })}`, id);
  }

  // ── 왕관(리더·완벽) ──
  function royal(c, id) {
    return svg(c, `
      ${body(id, 74)}
      <path d="M62 84L56 40L80 60L100 30L120 60L144 40L138 84Z" fill="url(#gd${id})" stroke="#e0a100" stroke-width="3" stroke-linejoin="round"/>
      <rect x="60" y="78" width="80" height="10" rx="5" fill="#ffcf40" stroke="#e0a100" stroke-width="3"/>
      <circle cx="100" cy="62" r="6" fill="#ff4d6d"/><circle cx="76" cy="66" r="4" fill="#4dabf7"/><circle cx="124" cy="66" r="4" fill="#4dabf7"/>
      ${spark(42, 50, 6, '#ffcf40')}${spark(162, 56, 5, '#ffcf40')}
      ${face({ eyes: 'dot', mouth: 'smile', y: 126 })}`, id,
      `<linearGradient id="gd${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#ffbf1f"/></linearGradient>`);
  }

  // ── 사랑·설렘 ──
  function romantic(c, id) {
    return svg(c, `
      ${heart(42, 54, 1.6, '#ff6b8b', -16)}${heart(160, 44, 1.2, '#ff8fab', 14)}${heart(168, 92, 0.9, '#ff6b8b', 10)}${heart(30, 96, 0.8, '#ff8fab', -10)}
      ${body(id, 58)}
      ${face({ eyes: 'heart', mouth: 'open', y: 118, cheek: '#ff8fab' })}`, id);
  }

  // ── 열정·불꽃 ──
  function flame(c, id) {
    return svg(c, `
      <path d="M100 18C110 40 132 46 128 74C140 66 142 54 140 46C154 64 154 90 138 104H62C46 90 48 64 62 50C62 62 68 70 76 72C70 48 86 36 100 18Z" fill="url(#fl${id})"/>
      <path d="M100 52C106 66 118 70 114 90H86C82 74 92 66 100 52Z" fill="#fff3b0" opacity=".9"/>
      ${body(id, 70)}
      ${face({ eyes: 'dot', mouth: 'open', y: 124, brow: true })}
      ${spark(36, 120, 6, '#ffb703')}${spark(166, 128, 5, '#ff7b39')}`, id,
      `<linearGradient id="fl${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5c39"/><stop offset="1" stop-color="#ffc23d"/></linearGradient>`);
  }

  // ── 달·몽상 ──
  function moon(c, id) {
    return svg(c, `
      <path d="M44 34A20 20 0 1 0 64 62A16 16 0 1 1 44 34Z" fill="#ffd36e"/>
      ${spark(160, 40, 5, '#ffd36e')}${spark(174, 70, 3.5, '#ffd36e')}${spark(30, 92, 3.5, '#ffd36e')}
      ${body(id, 66)}
      <path d="M60 84C66 50 100 30 140 44C134 50 132 62 140 84Z" fill="${sh(c, -0.28)}"/>
      <path d="M140 44C154 50 164 64 162 82" stroke="${sh(c, -0.28)}" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="162" cy="88" r="9" fill="#fff"/>
      <rect x="56" y="78" width="88" height="12" rx="6" fill="#fff"/>
      ${face({ eyes: 'sleepy', mouth: 'small', y: 124 })}
      <text x="150" y="122" font-family="sans-serif" font-weight="700" font-size="16" fill="${sh(c, -0.3)}">z</text>
      <text x="162" y="108" font-family="sans-serif" font-weight="700" font-size="11" fill="${sh(c, -0.3)}">z</text>`, id);
  }

  // ── 학자·분석 ──
  function scholar(c, id) {
    return svg(c, `
      ${body(id, 66)}
      <path d="M100 38L156 58L100 78L44 58Z" fill="${INK}"/>
      <path d="M70 68V84C84 92 116 92 130 84V68L100 79Z" fill="#3a3a46"/>
      <path d="M156 58V86" stroke="#ffc23d" stroke-width="3"/><circle cx="156" cy="90" r="5" fill="#ffc23d"/>
      ${face({ eyes: 'dot', mouth: 'smile', y: 124 })}
      <circle cx="78" cy="124" r="14" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="122" cy="124" r="14" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="3.5"/>
      <path d="M92 122Q100 116 108 122" stroke="${INK}" stroke-width="3.5" fill="none"/>
      <g transform="translate(28 140) rotate(-12)"><rect width="30" height="22" rx="3" fill="#4dabf7"/><rect x="3" y="3" width="24" height="16" rx="2" fill="#fff"/><path d="M15 3V19" stroke="#4dabf7" stroke-width="2"/></g>`, id);
  }

  // ── 별·반짝 ──
  function star(c, id) {
    return svg(c, `
      ${star5(100, 50, 20, '#ffc23d')}
      ${spark(44, 52, 8, '#ffc23d')}${spark(160, 46, 6, '#ffc23d')}${spark(170, 110, 5, '#fff')}${spark(30, 120, 4, '#fff')}
      ${body(id, 68)}
      ${face({ eyes: 'star', mouth: 'open', y: 122 })}`, id);
  }

  // ── 자연·힐링 ──
  function nature(c, id) {
    return svg(c, `
      ${body(id, 66)}
      <path d="M100 70C100 60 100 54 100 46" stroke="#4caf50" stroke-width="4" stroke-linecap="round"/>
      <path d="M100 52C88 30 66 34 62 40C70 54 88 58 100 52Z" fill="#6cc551"/>
      <path d="M100 48C110 26 134 26 140 34C132 50 112 54 100 48Z" fill="#8bd86e"/>
      <path d="M100 52C90 44 76 40 66 40" stroke="#4caf50" stroke-width="1.8" fill="none" opacity=".7"/>
      <g transform="translate(150 152)">${[0, 72, 144, 216, 288].map((a) => `<ellipse rx="5" ry="8" cy="-7" fill="#fff" transform="rotate(${a})"/>`).join('')}<circle r="4.5" fill="#ffc23d"/></g>
      <g transform="translate(46 158) scale(.75)">${[0, 72, 144, 216, 288].map((a) => `<ellipse rx="5" ry="8" cy="-7" fill="#ffd1dc" transform="rotate(${a})"/>`).join('')}<circle r="4.5" fill="#ffc23d"/></g>
      ${face({ eyes: 'happy', mouth: 'smile', y: 120 })}`, id);
  }

  // ── 기본형 ──
  function defaultChar(c, id) {
    return svg(c, `
      ${spark(40, 60, 6, sh(c, 0.2))}${spark(160, 52, 5, sh(c, 0.3))}
      ${body(id, 56)}
      <path d="M100 58C98 44 108 36 116 40" stroke="${sh(c, -0.14)}" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${face({ eyes: 'dot', mouth: 'smile', y: 118 })}`, id);
  }

  // ── 타입 판별 ─────────────────────────────────────────
  function charType(test, R) {
    const all = [(R.title || ''), (R.sub || ''), ...(R.tags || [])].join(' ').toLowerCase();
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
    return CHARS[charType(test, R)](R.color || '#888888', 'c' + (++uid));
  };
})();
