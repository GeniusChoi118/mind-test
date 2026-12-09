// ==============================
//  주제별 일러스트 (200x200 영역) — 썸네일·배너에 쓰임
//  ART[id](c) → SVG 문자열,  ARTS[id](c) → 스티커 4개 배열
// ==============================
(function () {
  const K = '#2a2a33', W = '#ffffff';
  const sh = (c, a) => shade(c, a);
  const heart = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6 C-4 -16 -20 -14 -20 -2 C-20 8 -8 14 0 22 C8 14 20 8 20 -2 C20 -14 4 -16 0 -6Z" fill="${f}"/>`;
  const star = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -12 L3.5 -4 L12 -3.5 L5.5 2 L7.5 10.5 L0 6 L-7.5 10.5 L-5.5 2 L-12 -3.5 L-3.5 -4Z" fill="${f}"/>`;
  const note = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><rect x="6" y="-20" width="4" height="22" rx="2"/><path d="M10 -20 Q20 -16 18 -6 Q15 -12 10 -12Z"/><ellipse cx="3" cy="3" rx="8" ry="6"/></g>`;
  const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * .14}" fill="#000" opacity=".12"/>`;
  const person = (x, y, skin, top, hair, flip) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}">
      <path d="M-30 70 Q-30 20 0 20 Q30 20 30 70Z" fill="${top}"/>
      <circle cy="-4" r="24" fill="${skin}"/>
      <path d="M-25 -6 Q-26 -32 0 -32 Q26 -32 25 -6 Q14 -20 -6 -18 Q-18 -16 -25 -6Z" fill="${hair}"/>
      <circle cx="-8" cy="-2" r="2.6" fill="${K}"/><circle cx="8" cy="-2" r="2.6" fill="${K}"/>
      <path d="M-6 8 Q0 13 6 8" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="-14" cy="6" rx="4" ry="2.5" fill="#ff8fa3" opacity=".6"/><ellipse cx="14" cy="6" rx="4" ry="2.5" fill="#ff8fa3" opacity=".6"/>
    </g>`;

  window.ART = {
    love: (c) => `${shadow(100, 182, 70)}
      <g transform="translate(58 92)"><path d="M-30 0 H30 L24 76 Q22 86 12 86 H-12 Q-22 86 -24 76Z" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M30 18 Q50 18 48 38 Q46 54 28 54" stroke="${K}" stroke-width="3" fill="none"/><rect x="-30" y="0" width="60" height="16" fill="${sh(c, .3)}"/></g>
      <g transform="translate(142 98)"><path d="M-28 0 H28 L22 70 Q20 80 10 80 H-10 Q-20 80 -22 70Z" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M-28 16 Q-48 16 -46 34 Q-44 50 -26 50" stroke="${K}" stroke-width="3" fill="none"/><rect x="-28" y="0" width="56" height="14" fill="${sh(c, .5)}"/></g>
      <path d="M58 82 Q48 66 60 54 Q72 42 62 28" stroke="${sh(c, .2)}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M142 88 Q152 72 140 60 Q128 48 138 34" stroke="${sh(c, .2)}" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${heart(100, 30, 1.5, c)}`,
    office: (c) => `${shadow(100, 186, 86)}
      <rect x="30" y="50" width="140" height="92" rx="8" fill="${K}"/><rect x="38" y="58" width="124" height="76" rx="3" fill="${sh(c, .8)}"/>
      <rect x="48" y="70" width="60" height="8" rx="4" fill="${c}"/><rect x="48" y="86" width="92" height="6" rx="3" fill="${sh(c, .4)}"/><rect x="48" y="100" width="76" height="6" rx="3" fill="${sh(c, .4)}"/><rect x="48" y="114" width="40" height="10" rx="5" fill="${c}"/>
      <path d="M14 142 H186 L176 160 H24Z" fill="#c9ccd6"/>
      <g transform="translate(160 132)"><rect x="-14" y="0" width="28" height="34" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M14 8 Q26 8 24 20 Q22 28 14 28" stroke="${K}" stroke-width="3" fill="none"/><path d="M-4 -6 Q-8 -14 -2 -20 M6 -6 Q2 -14 8 -20" stroke="#b8b8c2" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
      <rect x="20" y="30" width="30" height="30" fill="#ffe14d" transform="rotate(-8 35 45)"/><rect x="150" y="26" width="30" height="30" fill="#7ee0c3" transform="rotate(6 165 41)"/>`,
    friend: (c) => `${shadow(100, 186, 84)}${person(66, 108, '#ffd7b5', c, '#3b2a20')}${person(134, 108, '#f2c29b', sh(c, -.25), '#1d1d24', true)}
      <path d="M86 140 Q100 128 114 140" stroke="#ffd7b5" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${star(100, 40, 1.4, '#ffc531')}${star(40, 46, .8, '#fff')}${star(162, 50, .9, '#fff')}`,
    travel: (c) => `${shadow(100, 186, 70)}
      <rect x="52" y="78" width="96" height="104" rx="14" fill="${c}"/><rect x="52" y="78" width="96" height="104" rx="14" fill="none" stroke="${K}" stroke-width="3"/>
      <path d="M80 78 V62 Q80 54 88 54 H112 Q120 54 120 62 V78" stroke="${K}" stroke-width="6" fill="none"/>
      <rect x="64" y="94" width="30" height="20" rx="4" fill="#fff" transform="rotate(-8 79 104)"/><circle cx="122" cy="140" r="14" fill="#ffe14d"/><rect x="100" y="104" width="32" height="18" rx="9" fill="${sh(c, .6)}"/>
      <circle cx="70" cy="186" r="6" fill="${K}"/><circle cx="130" cy="186" r="6" fill="${K}"/>
      <path transform="translate(150 30) rotate(18)" d="M-30 0 L20 -6 Q34 -6 34 0 Q34 6 20 6 L-30 0Z M0 -3 L-14 -22 H-6 L12 -4Z M0 3 L-14 22 H-6 L12 4Z M-24 -1 L-32 -12 H-27 L-18 -1Z" fill="#fff" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M40 40 Q80 20 118 34" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" fill="none"/>`,
    family: (c) => `${shadow(100, 184, 86)}
      <rect x="44" y="92" width="112" height="90" fill="#fff4e0"/><path d="M30 98 L100 36 L170 98Z" fill="${c}"/><path d="M30 98 L100 36 L170 98" stroke="${K}" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <rect x="132" y="44" width="16" height="30" fill="${sh(c, -.25)}"/>${heart(140, 26, .7, '#ff6f91')}${heart(152, 10, .45, '#ff8fb8')}
      <rect x="86" y="132" width="28" height="50" rx="4" fill="${sh(c, -.2)}"/><circle cx="108" cy="158" r="2.5" fill="#ffe14d"/>
      <rect x="56" y="112" width="24" height="24" rx="3" fill="#ffe6a3" stroke="${K}" stroke-width="2.5"/><rect x="120" y="112" width="24" height="24" rx="3" fill="#ffe6a3" stroke="${K}" stroke-width="2.5"/>
      <rect x="44" y="92" width="112" height="90" fill="none" stroke="${K}" stroke-width="3"/>`,
    fandom: (c) => `
      <g transform="translate(64 40) rotate(-10)"><rect width="66" height="92" rx="8" fill="#fff"/><rect x="6" y="6" width="54" height="64" rx="4" fill="${sh(c, .5)}"/><circle cx="33" cy="32" r="14" fill="${sh(c, .2)}"/><path d="M13 70 Q33 44 53 70Z" fill="${sh(c, .2)}"/>${star(52, 82, .5, '#ffc531')}</g>
      <g transform="translate(94 60) rotate(8)"><rect width="66" height="92" rx="8" fill="#fff"/><rect x="6" y="6" width="54" height="64" rx="4" fill="${sh(c, .3)}"/><circle cx="33" cy="32" r="14" fill="${sh(c, -.1)}"/><path d="M13 70 Q33 44 53 70Z" fill="${sh(c, -.1)}"/>${heart(33, 80, .35, '#ff4f8b')}</g>
      <g transform="translate(40 120) rotate(-28)"><rect x="-6" y="0" width="12" height="62" rx="5" fill="#fff"/><circle cy="-8" r="22" fill="${c}" opacity=".35"/><circle cy="-8" r="15" fill="#fff"/>${heart(0, -10, .5, c)}</g>`,
    idol: (c) => `
      <path d="M100 0 L40 200 H160Z" fill="${c}" opacity=".22"/><path d="M100 0 L70 200 H130Z" fill="#fff" opacity=".12"/>
      <g transform="translate(100 74)"><rect x="-17" y="-36" width="34" height="56" rx="17" fill="#c9ccd6"/><g stroke="${K}" stroke-width="2" opacity=".5"><line x1="-17" y1="-20" x2="17" y2="-20"/><line x1="-17" y1="-10" x2="17" y2="-10"/><line x1="-17" y1="0" x2="17" y2="0"/></g>
      <path d="M-26 6 Q-26 34 0 34 Q26 34 26 6" stroke="#fff" stroke-width="5" fill="none"/><rect x="-3" y="34" width="6" height="66" fill="#fff"/><path d="M-30 110 H30 L18 100 H-18Z" fill="#fff"/></g>
      ${star(46, 56, 1, '#ffc531')}${star(160, 40, .8, '#fff')}${note(150, 110, 1.2, '#fff')}`,
    drama: (c) => `${shadow(100, 186, 74)}
      <g transform="translate(100 112)"><rect x="-70" y="-20" width="140" height="74" rx="6" fill="${K}"/>
      <g transform="rotate(-14 -70 -20)"><rect x="-70" y="-44" width="140" height="22" rx="4" fill="${K}"/><g fill="#fff">${[0, 1, 2, 3, 4].map((i) => `<path d="M${-60 + i * 28} -44 h14 l-10 22 h-14z"/>`).join('')}</g></g>
      <g fill="#fff">${[0, 1, 2, 3, 4].map((i) => `<path d="M${-60 + i * 28} -20 h14 l-10 16 h-14z"/>`).join('')}</g>
      <rect x="-56" y="8" width="70" height="6" rx="3" fill="#fff" opacity=".7"/><rect x="-56" y="22" width="100" height="6" rx="3" fill="#fff" opacity=".5"/><text x="-56" y="46" font-family="'Black Han Sans'" font-size="14" fill="${c}">SCENE 1</text></g>
      ${star(40, 40, 1, '#ffe7a3')}${star(164, 52, .7, '#fff')}`,
    money: (c) => `${shadow(100, 186, 76)}
      <g transform="translate(96 118)"><ellipse rx="66" ry="52" fill="#ff9fb4"/><ellipse cx="62" cy="4" rx="16" ry="20" fill="#ff8aa3"/><ellipse cx="66" cy="0" rx="3" ry="5" fill="${K}"/><ellipse cx="66" cy="10" rx="3" ry="5" fill="${K}"/>
      <path d="M-30 -42 L-22 -64 L-6 -48Z" fill="#ff8aa3"/><circle cx="34" cy="-14" r="5" fill="${K}"/><rect x="-20" y="-52" width="34" height="7" rx="3.5" fill="${K}"/>
      <rect x="-46" y="38" width="16" height="22" rx="6" fill="#ff8aa3"/><rect x="24" y="38" width="16" height="22" rx="6" fill="#ff8aa3"/><path d="M-66 0 Q-84 -6 -78 -20" stroke="#ff8aa3" stroke-width="6" fill="none" stroke-linecap="round"/></g>
      ${[[90, 30, 0], [120, 18, 12], [70, 14, -10]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="16" ry="16" fill="#ffc531" stroke="#e0a800" stroke-width="3"/><text y="6" text-anchor="middle" font-family="'Black Han Sans'" font-size="16" fill="#b8860b">₩</text></g>`).join('')}`,
    lovelang: (c) => `${shadow(100, 184, 80)}
      <g transform="translate(100 112) rotate(-6)"><rect x="-74" y="-50" width="148" height="100" rx="8" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M-74 -50 L0 12 L74 -50" stroke="${K}" stroke-width="3" fill="${sh(c, .75)}"/>
      <circle cy="8" r="20" fill="${c}"/>${heart(0, 6, .6, '#fff')}</g>
      ${heart(40, 40, .9, sh(c, .2))}${heart(160, 34, .7, c)}${heart(170, 74, .45, sh(c, .4))}`,
    chat: (c) => `${shadow(100, 186, 86)}
      <g transform="translate(62 104) rotate(-8)"><rect x="-36" y="-70" width="72" height="140" rx="14" fill="${K}"/><rect x="-30" y="-58" width="60" height="112" rx="6" fill="#fff"/>
      <rect x="-24" y="-46" width="36" height="14" rx="7" fill="#e7e7ee"/><rect x="-10" y="-26" width="34" height="14" rx="7" fill="${c}"/><rect x="-24" y="-6" width="28" height="14" rx="7" fill="#e7e7ee"/></g>
      <g transform="translate(140 110) rotate(8)"><rect x="-36" y="-70" width="72" height="140" rx="14" fill="${K}"/><rect x="-30" y="-58" width="60" height="112" rx="6" fill="#fff"/>
      <rect x="-24" y="-46" width="40" height="14" rx="7" fill="${sh(c, -.2)}"/><rect x="-14" y="-26" width="38" height="14" rx="7" fill="#e7e7ee"/><circle cx="-14" cy="6" r="4" fill="#b8b8c2"/><circle cx="-2" cy="6" r="4" fill="#b8b8c2"/><circle cx="10" cy="6" r="4" fill="#b8b8c2"/></g>
      <g transform="translate(102 34)"><rect x="-22" y="-14" width="44" height="28" rx="14" fill="#ff5a4e"/><text y="6" text-anchor="middle" font-family="'Black Han Sans'" font-size="16" fill="#fff">99+</text></g>`,
    attach: (c) => `
      ${heart(66, 92, 2.3, c)}${heart(138, 116, 1.9, sh(c, .35))}
      <path d="M66 136 C70 170 120 168 122 140 C124 120 100 120 110 100 C118 86 130 92 138 100" stroke="${K}" stroke-width="3" fill="none" stroke-dasharray="1 0" stroke-linecap="round"/>
      <path d="M44 70 Q56 60 66 72" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      <g transform="translate(140 52)"><rect x="-18" y="-6" width="36" height="12" rx="6" fill="#ffd7b5" transform="rotate(-30)"/><rect x="-18" y="-6" width="36" height="12" rx="6" fill="#ffd7b5" transform="rotate(30)"/></g>`,
    riasec: (c) => {
      const cols = ['#ff7a45', '#4f7cff', '#ff6fae', '#3dbb7d', '#ffb020', '#2fb5c4'], L = 'RIASEC';
      return `${shadow(100, 186, 70)}` + cols.map((col, i) => {
        const a1 = (i * 60 - 90) * Math.PI / 180, a2 = ((i + 1) * 60 - 90) * Math.PI / 180, R = 78, am = (a1 + a2) / 2;
        return `<path d="M100 100 L${100 + R * Math.cos(a1)} ${100 + R * Math.sin(a1)} L${100 + R * Math.cos(a2)} ${100 + R * Math.sin(a2)}Z" fill="${col}" stroke="#fff" stroke-width="3"/><text x="${100 + 50 * Math.cos(am)}" y="${108 + 50 * Math.sin(am)}" text-anchor="middle" font-family="'Black Han Sans'" font-size="22" fill="#fff">${L[i]}</text>`;
      }).join('') + `<circle cx="100" cy="100" r="16" fill="#fff"/><circle cx="100" cy="100" r="6" fill="${K}"/>`;
    },
    bigfive: (c) => {
      const cols = ['#9b6cf0', '#3f86e8', '#ffb020', '#3dbb7d', '#2fc4b2'], nm = ['개방', '성실', '외향', '우호', '안정'], v = [.85, .6, .75, .9, .55];
      const pt = (i, r) => { const a = (i * 72 - 90) * Math.PI / 180; return [100 + r * Math.cos(a), 104 + r * Math.sin(a)]; };
      const ring = (r) => [0, 1, 2, 3, 4].map((i) => pt(i, r).join(',')).join(' ');
      return `<polygon points="${ring(80)}" fill="#fff" stroke="#e3e3ea" stroke-width="2"/><polygon points="${ring(54)}" fill="none" stroke="#e3e3ea" stroke-width="2"/><polygon points="${ring(28)}" fill="none" stroke="#e3e3ea" stroke-width="2"/>
        <polygon points="${[0, 1, 2, 3, 4].map((i) => pt(i, 80 * v[i]).join(',')).join(' ')}" fill="${c}" opacity=".45" stroke="${c}" stroke-width="3"/>
        ${[0, 1, 2, 3, 4].map((i) => { const [x, y] = pt(i, 80 * v[i]); const [lx, ly] = pt(i, 98); return `<circle cx="${x}" cy="${y}" r="6" fill="${cols[i]}" stroke="#fff" stroke-width="2"/><text x="${lx}" y="${ly + 5}" text-anchor="middle" font-family="'Do Hyeon'" font-size="15" fill="${K}">${nm[i]}</text>`; }).join('')}`;
    },
    gottman: (c) => `
      <path d="M100 172 C30 120 20 70 52 48 C76 32 96 46 100 62 C104 46 124 32 148 48 C180 70 170 120 100 172Z" fill="none" stroke="${c}" stroke-width="7"/>
      <path d="M100 62 L90 92 L110 108 L94 136 L104 172" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>
      <g transform="translate(30 34)"><path d="M-10 -12 L4 -2 L-4 2 L10 12" stroke="#ffe14d" stroke-width="4" fill="none"/></g><g transform="translate(172 30)"><path d="M-10 -12 L4 -2 L-4 2 L10 12" stroke="#ffe14d" stroke-width="4" fill="none"/></g>`,
    satir: (c) => {
      const b = (x, y, w, h, f, tail) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="${f}" stroke="${K}" stroke-width="3"/><path d="${tail}" fill="${f}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`;
      return `${shadow(100, 186, 80)}
        ${b(60, 54, 84, 50, '#ff8fb8', 'M-10 24 L-22 42 L4 24')}<text x="60" y="61" text-anchor="middle" font-family="'Gaegu'" font-weight="700" font-size="20" fill="${K}">괜찮아…</text>
        ${b(142, 70, 80, 48, '#ff5a4e', 'M10 23 L24 40 L-4 23')}<text x="142" y="78" text-anchor="middle" font-family="'Black Han Sans'" font-size="20" fill="#fff">왜 그래!</text>
        ${b(62, 128, 88, 46, '#9fc2ff', 'M-12 22 L-24 38 L2 22')}<text x="62" y="135" text-anchor="middle" font-family="'Do Hyeon'" font-size="17" fill="${K}">논리적으로</text>
        ${b(144, 144, 78, 46, '#ffe14d', 'M8 22 L22 38 L-4 22')}<text x="144" y="151" text-anchor="middle" font-family="'Jua'" font-size="17" fill="${K}">근데 있잖아</text>`;
    },
    hsp: (c) => `${shadow(100, 188, 78)}
      <g transform="translate(52 120)"><path d="M0 60 V0" stroke="#4cc38a" stroke-width="4"/><path d="M0 40 Q-18 30 -20 14 Q-4 18 0 34" fill="#4cc38a"/>
        ${[0, 72, 144, 216, 288].map((r) => `<ellipse cy="-14" rx="9" ry="16" fill="#c9b2ff" transform="rotate(${r})"/>`).join('')}<circle r="8" fill="#ffe14d"/></g>
      <g transform="translate(100 110)"><path d="M0 70 V0" stroke="#4cc38a" stroke-width="4"/><path d="M0 50 Q22 40 24 20 Q6 24 0 44" fill="#4cc38a"/><path d="M-18 -6 Q-20 -34 -8 -40 L0 -26 L8 -40 Q20 -34 18 -6 Q14 8 0 8 Q-14 8 -18 -6Z" fill="#ff7aa2"/></g>
      <g transform="translate(152 128)"><path d="M0 56 V0" stroke="#4cc38a" stroke-width="4"/><path d="M0 36 Q-16 30 -18 14 Q-4 18 0 30" fill="#4cc38a"/>${[...Array(12)].map((_, i) => `<rect x="-2" y="-22" width="4" height="18" rx="2" fill="#ffd84d" transform="rotate(${i * 30})"/>`).join('')}<circle r="8" fill="#ffc531"/></g>
      <g fill="#fff" opacity=".85"><circle cx="30" cy="40" r="2"/><circle cx="170" cy="30" r="2.5"/><circle cx="140" cy="60" r="1.6"/></g>`,
    chrono: (c) => `${shadow(100, 188, 64)}
      <g transform="translate(100 108)"><circle r="68" fill="#fff" stroke="${K}" stroke-width="5"/>
      <path d="M0 -60 A60 60 0 0 1 0 60Z" fill="#ffe7a3"/><path d="M0 -60 A60 60 0 0 0 0 60Z" fill="#2b2f5c"/>
      <circle cx="30" cy="-18" r="12" fill="#ffb020"/><path d="M-30 -30 A14 14 0 1 0 -18 -8 A11 11 0 1 1 -30 -30Z" fill="#ffe7a3"/>
      <line x1="0" y1="0" x2="0" y2="-40" stroke="${K}" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="0" x2="30" y2="18" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle r="6" fill="${K}"/>
      <circle cx="-48" cy="-58" r="16" fill="${c}" stroke="${K}" stroke-width="4"/><circle cx="48" cy="-58" r="16" fill="${c}" stroke="${K}" stroke-width="4"/>
      <path d="M-44 60 L-54 76 M44 60 L54 76" stroke="${K}" stroke-width="6" stroke-linecap="round"/></g>`,
    money2: (c) => `${shadow(100, 186, 70)}
      <g transform="translate(100 126)"><path d="M-54 -30 Q-58 -52 -30 -60 L36 -60 Q58 -56 54 -30 L58 40 Q58 56 40 56 H-40 Q-58 56 -58 40Z" fill="#c98b4e" stroke="${K}" stroke-width="3"/><path d="M-36 -60 Q0 -40 36 -60" stroke="${K}" stroke-width="3" fill="none"/>
      <text y="22" text-anchor="middle" font-family="'Black Han Sans'" font-size="48" fill="#ffe7a3">₩</text></g>
      <g transform="translate(150 40)"><circle r="26" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-22" cy="30" r="6" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-32" cy="42" r="3.5" fill="#fff" stroke="${K}" stroke-width="2.5"/><text y="12" text-anchor="middle" font-family="'Black Han Sans'" font-size="32" fill="${c}">?</text></g>`,
    fanlevel: (c) => `
      <g transform="translate(78 102) rotate(-14)"><rect x="-8" y="10" width="16" height="84" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><circle cy="-16" r="40" fill="${c}" opacity=".25"/><circle cy="-16" r="30" fill="#fff" stroke="${K}" stroke-width="3"/>${heart(0, -18, .9, c)}</g>
      <g transform="translate(150 100)"><rect x="-14" y="-70" width="28" height="130" rx="14" fill="#fff" stroke="${K}" stroke-width="3"/><circle cy="70" r="22" fill="#ff5a4e" stroke="${K}" stroke-width="3"/><rect x="-6" y="-20" width="12" height="90" rx="6" fill="#ff5a4e"/>
      ${[-50, -30, -10, 10, 30].map((y) => `<line x1="14" y1="${y}" x2="22" y2="${y}" stroke="${K}" stroke-width="2.5"/>`).join('')}</g>
      ${heart(36, 40, .6, '#fff')}${heart(178, 30, .5, '#fff')}`,
    music: (c) => `
      <g transform="translate(120 112)"><circle r="70" fill="#141418" stroke="${c}" stroke-width="2"/>${[58, 48, 38].map((r) => `<circle r="${r}" fill="none" stroke="#2c2c34" stroke-width="2"/>`).join('')}<circle r="22" fill="${c}"/><circle r="4" fill="#141418"/></g>
      <g transform="translate(64 92)"><path d="M-40 10 Q-40 -50 0 -50 Q40 -50 40 10" stroke="#fff" stroke-width="9" fill="none"/><rect x="-52" y="0" width="26" height="44" rx="11" fill="${c}"/><rect x="26" y="0" width="26" height="44" rx="11" fill="${c}"/></g>
      ${note(36, 168, 1.3, '#fff')}${note(172, 36, 1, '#fff')}`,
    empathy: (c) => `
      <path d="M20 180 V110 Q20 70 46 62 Q40 40 56 28 Q80 14 92 40 Q96 56 86 70 Q100 80 96 100 L84 112 L92 120 L80 128 Q84 150 64 152 L60 180Z" fill="${sh(c, -.25)}"/>
      <path d="M180 180 V110 Q180 70 154 62 Q160 40 144 28 Q120 14 108 40 Q104 56 114 70 Q100 80 104 100 L116 112 L108 120 L120 128 Q116 150 136 152 L140 180Z" fill="${sh(c, .35)}"/>
      ${heart(100, 74, 1.2, '#ff4f6d')}<path d="M70 74 Q84 60 88 72 M130 74 Q116 60 112 72" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`,
  };

  window.ARTS = {
    hobby: (c) => [
      `<g transform="translate(100 100)"><path d="M-50 10 Q-60 -50 0 -56 Q60 -56 56 0 Q54 22 32 18 Q14 14 14 34 Q14 56 -14 52 Q-44 48 -50 10Z" fill="#f4d7a8" stroke="${K}" stroke-width="4"/><circle cx="-22" cy="-26" r="11" fill="#ff5a4e"/><circle cx="10" cy="-34" r="11" fill="#4f7cff"/><circle cx="34" cy="-14" r="11" fill="#3dbb7d"/><circle cx="-30" cy="8" r="11" fill="#ffc531"/></g>`,
      `<g transform="translate(100 100)"><circle r="50" fill="#ff8fb8"/><g stroke="#e0628a" stroke-width="4" fill="none"><path d="M-46 -16 Q0 10 46 -16"/><path d="M-50 4 Q0 30 50 4"/><path d="M-40 26 Q0 46 40 26"/><path d="M-20 -46 Q10 0 -10 48"/></g><line x1="30" y1="-60" x2="60" y2="40" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>`,
      `<g transform="translate(100 104)"><path d="M0 -40 Q-30 -54 -64 -46 V40 Q-30 32 0 46 Q30 32 64 40 V-46 Q30 -54 0 -40Z" fill="#fff" stroke="${K}" stroke-width="4"/><line x1="0" y1="-40" x2="0" y2="46" stroke="${K}" stroke-width="4"/><g stroke="#c9ccd6" stroke-width="4"><line x1="-50" y1="-24" x2="-14" y2="-20"/><line x1="-50" y1="-6" x2="-14" y2="-2"/><line x1="14" y1="-20" x2="50" y2="-24"/><line x1="14" y1="-2" x2="50" y2="-6"/></g></g>`,
      `<g transform="translate(100 100)"><circle r="54" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M-36 -40 L36 40 M36 -40 L-36 40" stroke="${K}" stroke-width="3" opacity=".25"/><path d="M-30 30 Q-10 -10 30 -36" stroke="#3dbb7d" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="30" cy="-36" r="10" fill="#ffc531"/></g>`,
    ],
    humor: (c) => [
      `<g transform="translate(100 100)"><circle r="56" fill="#ffc531"/><path d="M-30 -14 Q-20 -26 -10 -14 M10 -14 Q20 -26 30 -14" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-34 8 Q0 58 34 8Z" fill="${K}"/><path d="M-20 26 Q0 40 20 26 Q10 44 -10 40Z" fill="#ff6f91"/><path d="M-50 -10 Q-62 10 -54 24" stroke="#6cb6ff" stroke-width="7" fill="none" stroke-linecap="round"/></g>`,
      `<g transform="translate(100 100)"><rect x="-62" y="-40" width="124" height="70" rx="30" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M-20 28 L-34 52 L0 30" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><text y="10" text-anchor="middle" font-family="'Black Han Sans'" font-size="38" fill="${c}">ㅋㅋㅋ</text></g>`,
      `<g transform="translate(100 104)"><path d="M-50 30 Q-40 -50 20 -50 Q50 -48 40 -20 Q30 -40 0 -30 Q-30 -20 -30 30Z" fill="#ffe14d" stroke="${K}" stroke-width="4"/><path d="M-50 30 Q-40 50 -20 46 L-30 30Z" fill="#c9a600"/></g>`,
      `<g transform="translate(100 100)"><circle r="40" fill="#ff5a4e"/><circle cx="-14" cy="-14" r="10" fill="#fff" opacity=".45"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((r) => `<rect x="-3" y="-70" width="6" height="16" rx="3" fill="#ffc531" transform="rotate(${r})"/>`).join('')}</g>`,
    ],
  };
})();
