// ==============================
//  캐릭터 일러스트 (SVG) — 이미지 파일 없이 코드로 그림
//  look: { ears, eyes, prop }
//  ears: none | cat | dog | fox | bear
//  eyes: dot | smile | sleepy | wink | star | pout
//  prop: heart | star | sparkle | note | crown | glasses | bulb | leaf | plane | cloud | moon | flame | bowl | flag | drop
// ==============================
(function () {
  let INK = '#2a2a33';

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  window.shade = shade;

  const ears = {
    none: () => '',
    cat: (c) => `<path d="M48 78 L58 22 L96 52Z" fill="${c}"/><path d="M152 78 L142 22 L104 52Z" fill="${c}"/>
      <path d="M58 64 L63 36 L82 52Z" fill="#ffb3c1"/><path d="M142 64 L137 36 L118 52Z" fill="#ffb3c1"/>`,
    fox: (c) => `<path d="M44 84 L50 10 L98 52Z" fill="${c}"/><path d="M156 84 L150 10 L102 52Z" fill="${c}"/>
      <path d="M55 66 L57 28 L82 52Z" fill="${shade(c, -0.35)}"/><path d="M145 66 L143 28 L118 52Z" fill="${shade(c, -0.35)}"/>`,
    bear: (c) => `<circle cx="54" cy="50" r="22" fill="${c}"/><circle cx="146" cy="50" r="22" fill="${c}"/>
      <circle cx="54" cy="50" r="11" fill="${shade(c, -0.25)}"/><circle cx="146" cy="50" r="11" fill="${shade(c, -0.25)}"/>`,
    dog: (c) => `<ellipse cx="34" cy="96" rx="17" ry="38" fill="${shade(c, -0.22)}" transform="rotate(18 34 96)"/>
      <ellipse cx="166" cy="96" rx="17" ry="38" fill="${shade(c, -0.22)}" transform="rotate(-18 166 96)"/>`,
  };

  const eyes = {
    dot: () => `<circle cx="78" cy="108" r="8" fill="${INK}"/><circle cx="122" cy="108" r="8" fill="${INK}"/>
      <circle cx="81" cy="105" r="2.6" fill="#fff"/><circle cx="125" cy="105" r="2.6" fill="#fff"/>`,
    smile: () => `<path d="M68 110 Q78 97 88 110" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M112 110 Q122 97 132 110" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    sleepy: () => `<path d="M68 106 Q78 115 88 106" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M112 106 Q122 115 132 106" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    wink: () => `<circle cx="78" cy="108" r="8" fill="${INK}"/><circle cx="81" cy="105" r="2.6" fill="#fff"/>
      <path d="M112 110 Q122 97 132 110" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    star: () => `<circle cx="78" cy="107" r="10" fill="${INK}"/><circle cx="122" cy="107" r="10" fill="${INK}"/>
      <circle cx="82" cy="103" r="4" fill="#fff"/><circle cx="126" cy="103" r="4" fill="#fff"/>
      <circle cx="75" cy="111" r="1.8" fill="#fff"/><circle cx="119" cy="111" r="1.8" fill="#fff"/>`,
    pout: () => `<path d="M68 100 L88 106" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M132 100 L112 106" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="80" cy="113" r="6" fill="${INK}"/><circle cx="120" cy="113" r="6" fill="${INK}"/>`,
  };

  const mouths = {
    pout: `<path d="M93 136 Q100 131 107 136" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    sleepy: `<ellipse cx="100" cy="134" rx="4" ry="5" fill="${INK}"/>`,
    def: `<path d="M92 128 Q100 137 108 128" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  };

  const props = {
    heart: (x, y) => `<path transform="translate(${x} ${y})" d="M0 6 C0 -2 10 -4 12 3 C14 -4 24 -2 24 6 C24 14 12 22 12 22 C12 22 0 14 0 6Z" fill="#ff4f6d"/>`,
    star: (x, y) => `<path transform="translate(${x} ${y})" d="M12 0 L15 8 L24 9 L17 15 L19 24 L12 19 L5 24 L7 15 L0 9 L9 8Z" fill="#ffc83d"/>`,
    sparkle: (x, y) => `<path transform="translate(${x} ${y})" d="M12 0 Q14 10 24 12 Q14 14 12 24 Q10 14 0 12 Q10 10 12 0Z" fill="#ffd84d"/>`,
    note: (x, y) => `<g transform="translate(${x} ${y})" fill="${INK}"><rect x="14" y="0" width="4" height="20"/><path d="M18 0 Q26 4 26 11 Q22 6 18 6Z"/><ellipse cx="11" cy="21" rx="7" ry="5"/></g>`,
    crown: () => `<path d="M68 40 L74 14 L90 30 L100 8 L110 30 L126 14 L132 40Z" fill="#ffc83d" stroke="#e0a800" stroke-width="2" stroke-linejoin="round"/>`,
    glasses: () => `<g stroke="${INK}" stroke-width="4" fill="rgba(255,255,255,.35)"><circle cx="78" cy="108" r="16"/><circle cx="122" cy="108" r="16"/><path d="M94 106 Q100 102 106 106" fill="none"/></g>`,
    bulb: (x, y) => `<g transform="translate(${x} ${y})"><circle cx="12" cy="11" r="11" fill="#ffd84d"/><rect x="7" y="20" width="10" height="7" rx="2" fill="#8a8a96"/></g>`,
    leaf: (x, y) => `<g transform="translate(${x} ${y})"><path d="M2 24 Q0 4 24 0 Q24 22 2 24Z" fill="#4cc38a"/><path d="M3 23 L18 7" stroke="#2f9e6a" stroke-width="2"/></g>`,
    plane: (x, y) => `<path transform="translate(${x} ${y})" d="M0 12 L26 2 L20 24 L13 16 L6 22 L8 14Z" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    cloud: (x, y) => `<path transform="translate(${x} ${y})" d="M6 22 Q-2 22 0 14 Q2 6 10 8 Q14 0 22 4 Q30 2 30 12 Q36 14 34 20 Q32 23 28 22Z" fill="#fff" stroke="#cfd6e4" stroke-width="2"/>`,
    moon: (x, y) => `<path transform="translate(${x} ${y})" d="M16 0 A12 12 0 1 0 24 20 A10 10 0 1 1 16 0Z" fill="#ffd84d"/>`,
    flame: (x, y) => `<g transform="translate(${x} ${y})"><path d="M12 0 Q24 12 20 20 Q18 28 12 28 Q4 28 3 20 Q2 12 8 8 Q8 14 12 14 Q10 6 12 0Z" fill="#ff6a3d"/><path d="M12 14 Q17 20 15 24 Q12 27 9 24 Q8 20 12 14Z" fill="#ffc83d"/></g>`,
    bowl: (x, y) => `<g transform="translate(${x} ${y})"><path d="M4 6 Q6 -2 10 4 M14 4 Q16 -4 20 4" stroke="#b8b8c2" stroke-width="2" fill="none"/><path d="M0 10 H28 Q28 26 14 26 Q0 26 0 10Z" fill="#fff" stroke="${INK}" stroke-width="2"/></g>`,
    bow: () => `<g transform="translate(100 34)"><path d="M0 0 L-24 -14 Q-30 0 -24 14Z M0 0 L24 -14 Q30 0 24 14Z" fill="#ff4f8b"/><circle r="7" fill="#ff7aa8"/></g>`,
    headphones: () => `<g><path d="M34 104 Q34 30 100 30 Q166 30 166 104" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="20" y="92" width="24" height="40" rx="10" fill="#ff5c39"/><rect x="156" y="92" width="24" height="40" rx="10" fill="#ff5c39"/></g>`,
    mic: (x, y) => `<g transform="translate(${x} ${y + 70})"><rect x="8" y="14" width="6" height="26" rx="3" fill="${INK}"/><circle cx="11" cy="10" r="11" fill="#8a8a96"/><circle cx="11" cy="10" r="11" fill="none" stroke="${INK}" stroke-width="2"/></g>`,
    flag: (x, y) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="3" height="30" fill="${INK}"/><path d="M3 1 L26 7 L3 14Z" fill="#ff5a4e"/></g>`,
    drop: (x, y) => `<path transform="translate(${x} ${y})" d="M10 0 Q22 16 20 22 Q18 30 10 30 Q2 30 0 22 Q-2 16 10 0Z" fill="#6cb6ff"/>`,
  };

  // 캐릭터 그룹(<g>) — viewBox 0 0 200 200 기준
  function mascotG(color, look) {
    look = look || {};
    const sk = !!look.sketch;
    INK = sk ? '#ffffff' : '#2a2a33';
    const c = sk ? '#101014' : color;
    const e = look.eyes || 'dot';
    const p = look.prop;
    const front = p === 'crown' || p === 'glasses' || p === 'bow' || p === 'headphones';
    const propSvg = p && props[p] ? (front ? props[p]() : props[p](150, 32)) : '';
    return `
      <ellipse cx="100" cy="184" rx="62" ry="9" fill="rgba(0,0,0,.12)"/>
      <g${sk ? ' stroke="#fff" stroke-width="4" stroke-linejoin="round"' : ''}>
      ${(ears[look.ears] || ears.none)(c)}
      <path d="M100 38 C152 38 174 78 174 120 C174 164 142 180 100 180 C58 180 26 164 26 120 C26 78 48 38 100 38Z" fill="${c}"/>
      </g>
      ${sk ? '' : `<path d="M100 180 C142 180 174 164 174 120 C174 150 146 166 100 166 C54 166 26 150 26 120 C26 164 58 180 100 180Z" fill="${shade(c, -0.12)}"/>
      <ellipse cx="66" cy="70" rx="18" ry="10" fill="#fff" opacity=".35" transform="rotate(-30 66 70)"/>`}
      ${look.ears === 'fox' || look.ears === 'dog' ? `<ellipse cx="100" cy="134" rx="30" ry="20" fill="#fff" opacity=".85"/>` : ''}
      <ellipse cx="60" cy="128" rx="11" ry="7" fill="#ff8fa3" opacity=".55"/>
      <ellipse cx="140" cy="128" rx="11" ry="7" fill="#ff8fa3" opacity=".55"/>
      ${(eyes[e] || eyes.dot)()}
      ${mouths[e] || mouths.def}
      ${propSvg}`;
    // INK 는 다음 호출에서 다시 정해짐
  }
  window.mascotG = mascotG;

  window.mascotSVG = function (color, look, cls) {
    return `<svg class="${cls || 'mascot'}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${mascotG(color, look)}</svg>`;
  };

  // 테스트 썸네일: 결과 캐릭터들이 모여 있는 장면
  window.thumbSVG = function (test) {
    const keys = Object.keys(test.results);
    const cast = keys.slice(0, 3).map((k) => test.results[k]);
    const bg = shade(test.color, 0.72);
    const deco = shade(test.color, 0.5);
    const pos = [
      { x: 30, y: 70, s: 0.78 },
      { x: 230, y: 70, s: 0.78 },
      { x: 112, y: 40, s: 0.98 },
    ];
    const order = cast.length === 1 ? [2] : cast.length === 2 ? [0, 1] : [0, 1, 2];
    const chars = order.map((pi, i) => {
      const r = cast[i]; const p = pos[pi];
      return `<g transform="translate(${p.x} ${p.y}) scale(${p.s})">${mascotG(r.color, r.look)}</g>`;
    }).join('');
    return `<svg class="thumb-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="260" fill="${bg}"/>
      <circle cx="350" cy="30" r="90" fill="${deco}" opacity=".6"/>
      <circle cx="30" cy="250" r="70" fill="${deco}" opacity=".5"/>
      <g fill="${test.color}" opacity=".35"><circle cx="70" cy="40" r="5"/><circle cx="330" cy="200" r="6"/><circle cx="200" cy="22" r="4"/><circle cx="380" cy="120" r="4"/><circle cx="20" cy="130" r="4"/></g>
      ${chars}
    </svg>`;
  };
})();
