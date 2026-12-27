// ==============================
//  일본 만화 스타일 표지 — 2등신 캐릭터 + 집중선 + 스크린톤 + 효과음
//  MANGA[id] = { hair, hc(머리색), ec(눈색), ex(표정), cloth, boy, ears, sfx(효과음), fx(연출), two(두 번째 인물) }
//  hair: long | bob | twin | pony | spiky     ex: smile | happy | blush | cry | angry | fire | sleepy | shock
//  fx: hearts | sparkle | sweat | flowers | gloom | stars | bolt
// ==============================
(function () {
  let INK = '#1b1b1f'; const SKIN = '#fff1e6', SKIN2 = '#f7d9c6';
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  let st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const setInk = (c) => { INK = c; st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`; };
  let seq = 0;
  const rnd = (seed) => { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };

  // ---------- 캐릭터 (200x200) ----------
  function eye(x, side, o) {
    const ex = o.ex, ec = o.ec || shade(o.hc, -0.35);
    const flick = side < 0 ? `M${x - 15} 92 L${x - 21} 86` : `M${x + 15} 92 L${x + 21} 86`;
    const brow = ex === 'angry' || ex === 'fire'
      ? `<path d="M${x - 12 * side} 76 L${x + 12 * side} 84" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
      : ex === 'cry' || ex === 'shock'
        ? `<path d="M${x - 12 * side} 82 L${x + 12 * side} 76" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
        : `<path d="M${x - 12} 80 Q${x} 75 ${x + 12} 80" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (ex === 'sleepy') return brow + `<path d="M${x - 14} 104 Q${x} 112 ${x + 14} 104" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="${flick.replace(/92/g, '104').replace(/86/g, '100')}" stroke="${INK}" stroke-width="3"/>`;
    if (ex === 'happy') return brow + `<path d="M${x - 13} 108 Q${x} 92 ${x + 13} 108" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (ex === 'shock') return brow + `<ellipse cx="${x}" cy="102" rx="13" ry="16" fill="#fff" ${st}/><circle cx="${x}" cy="104" r="3.5" fill="${INK}"/>`;
    return brow + `<ellipse cx="${x}" cy="102" rx="13" ry="17" fill="#fff"/>
      <ellipse cx="${x}" cy="104" rx="11" ry="15" fill="${ec}"/>
      <path d="M${x - 11} 104 A11 15 0 0 1 ${x + 11} 104Z" fill="${shade(ec, -0.45)}" opacity=".6"/>
      <ellipse cx="${x}" cy="107" rx="5" ry="7" fill="${shade(ec, -0.65)}"/>
      <circle cx="${x - 5}" cy="97" r="4.6" fill="#fff"/><circle cx="${x + 5}" cy="112" r="2.2" fill="#fff"/>
      <path d="M${x - 16} 92 Q${x} 82 ${x + 16} 90" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${flick}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M${x - 9} 120 Q${x} 122 ${x + 9} 120" stroke="${INK}" stroke-width="1.5" fill="none" opacity=".5"/>`;
  }
  const MOUTH = () => ({
    smile: `<path d="M93 127 Q100 135 107 127" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M88 125 Q100 143 112 125Z" fill="#c0392b" ${st}/><path d="M93 135 Q100 140 107 135" fill="#ff8a8a"/>`,
    blush: `<ellipse cx="100" cy="130" rx="4" ry="3.5" fill="#c0392b" ${st}/>`,
    cry: `<path d="M88 134 Q94 126 100 132 Q106 138 112 130" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    angry: `<path d="M86 126 Q100 146 114 126Z" fill="#c0392b" ${st}/><rect x="90" y="126" width="20" height="5" fill="#fff"/>`,
    fire: `<path d="M90 128 Q100 136 110 126" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    sleepy: `<ellipse cx="100" cy="131" rx="3.5" ry="4.5" fill="#c0392b" ${st}/>`,
    shock: `<ellipse cx="100" cy="133" rx="7" ry="9" fill="#c0392b" ${st}/>`,
  });
  const blushMarks = `<ellipse cx="66" cy="120" rx="12" ry="6" fill="#ff8fa3" opacity=".45"/><ellipse cx="134" cy="120" rx="12" ry="6" fill="#ff8fa3" opacity=".45"/>
    <g stroke="#ff5f7e" stroke-width="2" stroke-linecap="round"><path d="M58 124 l5 -8 M65 124 l5 -8 M72 124 l5 -8"/><path d="M128 124 l5 -8 M135 124 l5 -8 M142 124 l5 -8"/></g>`;

  function backHair(o) {
    const f = `fill="${o.hc}" ${st}`;
    switch (o.hair) {
      case 'long': return `<path d="M40 80 C36 40 70 20 100 20 C130 20 164 40 160 80 C166 130 172 172 162 200 H38 C28 172 34 130 40 80Z" ${f}/>`;
      case 'twin': return `<path d="M48 70 C8 78 2 150 28 196 C30 160 40 124 56 98Z" ${f}/><path d="M152 70 C192 78 198 150 172 196 C170 160 160 124 144 98Z" ${f}/>
        <path d="M40 84 C36 42 68 22 100 22 C132 22 164 42 160 84 C162 108 156 128 146 136 H54 C44 128 38 108 40 84Z" ${f}/>`;
      case 'pony': return `<path d="M136 34 C192 22 200 100 174 156 C178 110 170 70 140 58Z" ${f}/><path d="M42 84 C38 42 68 22 100 22 C132 22 162 42 158 84 C160 106 156 124 148 130 H52 C44 124 40 106 42 84Z" ${f}/>`;
      case 'bob': return `<path d="M38 84 C34 40 68 20 100 20 C132 20 166 40 162 84 C164 112 160 134 148 142 H52 C40 134 36 112 38 84Z" ${f}/>`;
      default: return `<path d="M44 88 C40 46 70 22 100 22 C130 22 160 46 156 88 C150 102 50 102 44 88Z" ${f}/>`;
    }
  }
  function frontHair(o) {
    const f = `fill="${o.hc}" ${st}`;
    let s = '';
    if (o.hair === 'spiky') s += `<path d="M48 60 L30 34 L60 40 L62 10 L86 30 L100 2 L114 28 L140 10 L140 40 L170 34 L152 62Z" ${f}/>`;
    s += `<path d="M44 92 C38 46 68 26 100 26 C132 26 162 46 156 92 L148 70 L140 88 L132 62 L120 84 L110 56 L98 82 L86 58 L76 86 L66 64 L58 88 L52 72Z" ${f}/>`;
    if (o.hair === 'long' || o.hair === 'bob' || o.hair === 'twin') s += `<path d="M46 86 C40 120 44 146 52 160 C56 134 58 112 60 92Z" ${f}/><path d="M154 86 C160 120 156 146 148 160 C144 134 142 112 140 92Z" ${f}/>`;
    if (o.hair === 'twin') s += `<g fill="#ff5f7e" ${st}><path d="M48 70 L32 58 L34 82Z"/><path d="M48 70 L62 56 L62 80Z"/><path d="M152 70 L168 58 L166 82Z"/><path d="M152 70 L138 56 L138 80Z"/></g>`;
    if (o.ears === 'cat') s += `<path d="M56 46 L50 8 L84 30Z" ${f}/><path d="M144 46 L150 8 L116 30Z" ${f}/><path d="M58 38 L55 18 L74 30Z" fill="#ffb3c1"/><path d="M142 38 L145 18 L126 30Z" fill="#ffb3c1"/>`;
    s += `<path d="M66 46 Q100 32 134 46" stroke="#fff" stroke-width="5" fill="none" opacity=".75" stroke-dasharray="16 7" stroke-linecap="round"/>`;
    return s;
  }
  function body(o) {
    if (o.boy) return `<path d="M36 200 Q40 164 76 156 L100 166 L124 156 Q160 164 164 200Z" fill="${o.cloth || '#3f4a7a'}" ${st}/>
      <path d="M82 158 L100 182 L118 158 L112 154 L100 168 L88 154Z" fill="#fff" ${st}/><path d="M96 170 L104 170 L106 200 L94 200Z" fill="#ff5a4e" ${st}/>`;
    return `<path d="M38 200 Q42 166 76 158 L100 170 L124 158 Q158 166 162 200Z" fill="${o.cloth || '#3f4a7a'}" ${st}/>
      <path d="M70 158 L100 192 L130 158 L142 166 L100 200 L58 166Z" fill="#fff" ${st}/><path d="M68 164 L100 198 L132 164" stroke="${o.accent || '#ff5a4e'}" stroke-width="2.5" fill="none"/>
      <g fill="#ff5a4e" ${st}><path d="M100 184 L84 176 L86 194Z"/><path d="M100 184 L116 176 L114 194Z"/></g>`;
  }
  function charG(o) {
    const ex = o.ex || 'smile';
    return `${backHair(o)}${body(o)}<rect x="91" y="140" width="18" height="22" fill="${SKIN2}" ${st}/>
      <path d="M48 84 C48 128 72 148 100 152 C128 148 152 128 152 84 C152 50 128 34 100 34 C72 34 48 50 48 84Z" fill="${SKIN}" ${st}/>
      ${eye(76, -1, Object.assign({}, o, { ex }))}${eye(124, 1, Object.assign({}, o, { ex }))}
      <path d="M100 116 l-2 5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      ${MOUTH()[ex] || MOUTH().smile}
      ${ex === 'blush' || ex === 'happy' || ex === 'smile' ? blushMarks : ''}
      ${ex === 'cry' ? `<path d="M68 118 Q62 146 70 170" stroke="#7cc4ff" stroke-width="7" fill="none" opacity=".85" stroke-linecap="round"/><path d="M132 118 Q138 146 130 170" stroke="#7cc4ff" stroke-width="7" fill="none" opacity=".85" stroke-linecap="round"/>` : ''}
      ${frontHair(o)}
      ${ex === 'angry' ? `<g transform="translate(150 44)" stroke="#e03131" stroke-width="4" fill="none" stroke-linecap="round"><path d="M-10 -4 Q-4 -4 -4 -10"/><path d="M4 -10 Q4 -4 10 -4"/><path d="M10 4 Q4 4 4 10"/><path d="M-4 10 Q-4 4 -10 4"/></g>` : ''}
      ${ex === 'shock' || o.sweat ? `<path d="M158 70 Q150 86 158 92 Q166 86 158 70Z" fill="#cdeaff" ${st}/>` : ''}`;
  }
  window.animeSVG = (o, cls) => `<svg class="${cls || 'anime'}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${charG(o)}</svg>`;

  // ---------- 연출 ----------
  function focusLines(cx, cy, r0, seed, w, h) {
    const R = rnd(seed); let s = '';
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2 + R() * .05, r = r0 + R() * 40, wd = .008 + R() * .014;
      s += `<path d="M${cx + Math.cos(a - wd) * 600} ${cy + Math.sin(a - wd) * 600} L${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} L${cx + Math.cos(a + wd) * 600} ${cy + Math.sin(a + wd) * 600}Z" fill="${INK}"/>`;
    }
    return s;
  }
  const FX = {
    hearts: (c) => [[40, 60, 1], [250, 90, .8], [30, 170, .6], [262, 190, .7]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6 C-4 -16 -20 -14 -20 -2 C-20 8 -8 14 0 22 C8 14 20 8 20 -2 C20 -14 4 -16 0 -6Z" fill="${c}" ${st}/>`).join(''),
    sparkle: () => [[44, 70, 1], [256, 80, .8], [36, 180, .6], [264, 170, .9]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -18 Q3 -3 18 0 Q3 3 0 18 Q-3 3 -18 0 Q-3 -3 0 -18Z" fill="#fff" ${st}/>`).join(''),
    stars: (c) => [[40, 64, 1], [258, 74, .8], [30, 170, .7], [266, 180, .6]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -14 L4 -5 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -5Z" fill="${c}" ${st}/>`).join(''),
    sweat: () => [[54, 80, 1.2], [246, 96, 1], [262, 130, .7]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -14 Q-10 2 0 8 Q10 2 0 -14Z" fill="#cdeaff" ${st}/>`).join(''),
    flowers: (c) => [[46, 70, 22], [258, 84, 18], [36, 176, 14], [262, 176, 16]].map(([x, y, r]) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" ${st}/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="${-r * .45}" rx="${r * .22}" ry="${r * .36}" fill="${shade(c, .55)}" transform="rotate(${a})"/>`).join('')}<circle r="${r * .2}" fill="#ffd84d"/></g>`).join(''),
    gloom: () => [...Array(26)].map((_, i) => `<line x1="${14 + i * 11}" y1="0" x2="${14 + i * 11}" y2="${60 + (i * 37) % 70}" stroke="${INK}" stroke-width="2.4" opacity=".55"/>`).join(''),
    bolt: () => `<path d="M150 40 L132 92 L156 92 L138 150" stroke="#ffd43b" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M150 40 L132 92 L156 92 L138 150" stroke="${INK}" stroke-width="3" fill="none" stroke-linejoin="round"/>`,
  };

  function inset(test, x, y, w, h, id) {
    let art = '';
    if (window.ART && ART[test.id]) art = ART[test.id](test.color);
    else if (window.ARTS && ARTS[test.id]) art = ARTS[test.id](test.color)[0];
    else if (test.sym && window.SYMS && SYMS[test.sym]) art = `<rect width="200" height="200" fill="${test.color}"/><g transform="translate(100 104) scale(.8)">${SYMS[test.sym]}</g>`;
    else if (test.id === 'burnout') art = `<rect x="30" y="66" width="130" height="70" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="160" y="88" width="14" height="26" rx="4" fill="${INK}"/><rect x="42" y="78" width="24" height="46" rx="4" fill="#ff5a4e"/>`;
    else { const r = Object.values(test.results)[0]; art = mascotG(r.color, r.look); }
    const sc = Math.min(w, h) / 200;
    return `<g transform="translate(${x} ${y}) rotate(3)"><rect width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <rect x="4" y="4" width="${w - 8}" height="${h - 8}" fill="url(#tone${id})" opacity=".35"/>
      <g transform="translate(${(w - 200 * sc) / 2} ${(h - 200 * sc) / 2}) scale(${sc})">${art}</g></g>`;
  }

  function titleLines(t) {
    if (t.ct) return t.ct;
    const s = t.title.trim(); if (s.length <= 8) return [s];
    const w = s.split(' '); let best = [s], bm = 99;
    for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(a.length, b.length); if (m < bm) { bm = m; best = [a, b]; } }
    return best;
  }

  // ==============================
  //  화풍(테마) — 검사마다 완전히 다른 그림체·색감
  //  manga 흑백만화 | neon 네온 사이버 | shoujo 순정만화 | retro 80s 시티팝 | pop 팝아트
  //  sticker 스티커 | water 수채화 | noir 누아르 | shonen 소년만화 액션 | vapor 베이퍼웨이브 | ukiyo 우키요에
  // ==============================
  const R0 = (n) => rnd(n);
  const tt = (x, y, s, o) => `<text x="${x}" y="${y}" ${o || ''}>${esc(s)}</text>`;
  const sun = (cx, cy, r, id, c1, c2, bg) => `<defs><linearGradient id="sun${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#sun${id})"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${cx - r}" y="${cy + r * .15 + i * r * .17}" width="${r * 2}" height="${3 + i * 2.2}" fill="${bg}"/>`).join('')}`;
  const grid = (W, H, hy, col, op) => {
    let s = '';
    for (let i = 0; i < 9; i++) { const y = hy + Math.pow(i / 8, 1.8) * (H - hy); s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`; }
    for (let i = -8; i <= 8; i++) s += `<line x1="${W / 2 + i * 8}" y1="${hy}" x2="${W / 2 + i * 70}" y2="${H}"/>`;
    return `<g stroke="${col}" stroke-width="1.6" opacity="${op}">${s}</g>`;
  };
  const burst = (cx, cy, n, r1, r2, f) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, r = i % 2 ? r1 : r2; p += `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r} `; } return `<polygon points="${p}" fill="${f}"/>`; };
  const rays = (cx, cy, n, c1, c2) => { let s = `<rect width="600" height="600" x="-100" y="-100" fill="${c1}"/>`; for (let i = 0; i < n; i += 2) { const a1 = i / n * Math.PI * 2, a2 = (i + 1) / n * Math.PI * 2; s += `<path d="M${cx} ${cy} L${cx + Math.cos(a1) * 700} ${cy + Math.sin(a1) * 700} L${cx + Math.cos(a2) * 700} ${cy + Math.sin(a2) * 700}Z" fill="${c2}"/>`; } return s; };
  const FILTERS = (id, k, c) => ({
    glow: `<filter id="f${id}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feFlood flood-color="${c}"/><feComposite in2="d" operator="in"/><feGaussianBlur stdDeviation="6" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
    outline: `<filter id="f${id}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feOffset in="d" dx="5" dy="7" result="o"/><feFlood flood-color="#000" flood-opacity=".25"/><feComposite in2="o" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
    gray: `<filter id="f${id}"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.35" intercept="-.12"/><feFuncG type="linear" slope="1.35" intercept="-.12"/><feFuncB type="linear" slope="1.35" intercept="-.12"/></feComponentTransfer></filter>`,
    water: `<filter id="f${id}"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/><feColorMatrix type="saturate" values=".72"/></filter>`,
    sepia: `<filter id="f${id}"><feColorMatrix type="matrix" values=".55 .4 .15 0 .04  .35 .55 .12 0 .02  .2 .3 .4 0 0  0 0 0 1 0"/></filter>`,
    glitch: `<filter id="f${id}" x="-10%" width="120%"><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/><feOffset in="r" dx="-6" result="r2"/><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="gb"/><feOffset in="gb" dx="6" result="g2"/><feBlend in="r2" in2="g2" mode="screen"/></filter>`,
    paper: `<filter id="f${id}" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-opacity=".35"/></filter>`,
    riso: `<filter id="f${id}"><feColorMatrix type="saturate" values="0" result="g"/><feComponentTransfer in="g" result="p"><feFuncR type="table" tableValues=".75 1"/><feFuncG type="table" tableValues=".1 .97"/><feFuncB type="table" tableValues=".45 .97"/></feComponentTransfer><feComponentTransfer in="g" result="b"><feFuncR type="table" tableValues="0 1"/><feFuncG type="table" tableValues=".4 1"/><feFuncB type="table" tableValues=".7 1"/></feComponentTransfer><feOffset in="b" dx="4" dy="3" result="b2"/><feBlend in="p" in2="b2" mode="multiply"/></filter>`,
    pencil: `<filter id="f${id}"><feColorMatrix type="saturate" values=".12"/><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0"/><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="3"/><feColorMatrix type="saturate" values=".15"/></filter>`,
    chalk: `<filter id="f${id}"><feColorMatrix type="matrix" values="-.2 -.5 -.1 0 1  -.2 -.5 -.1 0 1  -.2 -.5 -.1 0 .95  -.15 -.4 -.1 1 0"/><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="1" result="n"/><feDisplacementMap in2="n" scale="0"/><feTurbulence type="fractalNoise" baseFrequency=".08" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="2.5"/><feColorMatrix type="matrix" values="-.2 -.5 -.1 0 1  -.2 -.5 -.1 0 1  -.2 -.5 -.1 0 .95  -.15 -.4 -.1 1 0"/></filter>`,
    textglow: `<filter id="tg${id}" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
  }[k] || '');
  const fitFs = (L, max, wdt) => Math.min(max, Math.floor(wdt / Math.max(...L.map((l) => l.length))));

  // ==============================
  //  그림체 4종: jp(일본 애니) | us(미국 카툰) | uk(영국 플랫 일러스트) | text(타이포 포스터)
  // ==============================
  // ---- 미국 카툰: 굵은 선, 고무호스 팔, 흰 장갑, 파이컷 눈 ----
  function toonG(o) {
    const K = '#111', S = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, c = o.c || '#ffb020', ex = o.ex || 'happy';
    const up = ex === 'happy' || ex === 'fire' || ex === 'shock';
    const arm = (sx, dir) => { const ex2 = up ? `${sx + dir * 46} 112` : `${sx + dir * 34} 196`, mid = up ? `${sx + dir * 44} 160` : `${sx + dir * 30} 172`; const [gx, gy] = ex2.split(' ').map(Number);
      return `<path d="M${sx} 166 Q${mid} ${ex2}" stroke="${K}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M${sx} 166 Q${mid} ${ex2}" stroke="${o.shirt || '#fff'}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <g transform="translate(${gx} ${gy})"><circle r="15" fill="#fff" ${S}/><path d="M${-dir * 4} -6 v10 M${dir * 3} -8 v11" stroke="${K}" stroke-width="2.5"/><rect x="-11" y="10" width="22" height="7" rx="3" fill="#fff" ${S}/></g>`; };
    const ears = {
      cat: `<path d="M48 58 L42 8 L86 34Z" fill="${c}" ${S}/><path d="M152 58 L158 8 L114 34Z" fill="${c}" ${S}/><path d="M54 44 L50 22 L72 36Z" fill="#ffb3c1"/><path d="M146 44 L150 22 L128 36Z" fill="#ffb3c1"/>`,
      dog: `<path d="M50 50 Q22 40 26 90 Q30 114 50 100Z" fill="${shade(c, -.35)}" ${S}/><path d="M150 50 Q178 40 174 90 Q170 114 150 100Z" fill="${shade(c, -.35)}" ${S}/>`,
      blob: `<path d="M100 32 Q96 14 112 6" stroke="${K}" stroke-width="5" fill="none"/><circle cx="114" cy="6" r="9" fill="#ff4f6d" ${S}/>`,
      kid: '',
    }[o.kind || 'blob'];
    const cap = o.kind === 'kid' ? `<path d="M40 72 Q42 22 100 22 Q158 22 160 72Z" fill="${o.cap || '#e03131'}" ${S}/><path d="M120 66 Q176 60 190 74 Q160 80 120 76Z" fill="${o.cap || '#e03131'}" ${S}/><circle cx="100" cy="24" r="6" fill="#fff" ${S}/>` : '';
    const eyeY = 84, pup = ex === 'shock' ? 4 : 7;
    const eye = (x, d) => ex === 'sleepy' || ex === 'happy' && o.squint
      ? `<path d="M${x - 16} ${eyeY} Q${x} ${eyeY + 12} ${x + 16} ${eyeY}" stroke="${K}" stroke-width="5" fill="none"/>`
      : `<ellipse cx="${x}" cy="${eyeY}" rx="17" ry="${ex === 'shock' ? 26 : 23}" fill="#fff" ${S}/><ellipse cx="${x + d * 4}" cy="${eyeY + 4}" rx="${pup}" ry="${pup * 1.5}" fill="${K}"/><path d="M${x + d * 4} ${eyeY + 4} l${-d * 5} -9 l${d * 3} -2Z" fill="#fff"/>`;
    const brow = ex === 'angry' || ex === 'fire' ? `<path d="M64 52 L94 64 M136 52 L106 64" stroke="${K}" stroke-width="7"/>` : ex === 'cry' ? `<path d="M66 62 L94 54 M134 62 L106 54" stroke="${K}" stroke-width="6"/>` : `<path d="M68 54 Q80 46 92 54 M108 54 Q120 46 132 54" stroke="${K}" stroke-width="5" fill="none"/>`;
    const mouth = {
      happy: `<path d="M64 112 Q100 162 136 112Z" fill="#8b1e2d" ${S}/><path d="M86 136 Q100 128 114 136 Q108 148 92 146Z" fill="#ff7a8a"/><path d="M68 114 H132" stroke="#fff" stroke-width="6"/>`,
      smile: `<path d="M74 116 Q100 138 126 116" stroke="${K}" stroke-width="5" fill="none"/>`,
      blush: `<path d="M80 118 Q100 130 120 118" stroke="${K}" stroke-width="5" fill="none"/>`,
      shock: `<ellipse cx="100" cy="132" rx="16" ry="20" fill="#8b1e2d" ${S}/>`,
      angry: `<rect x="70" y="114" width="60" height="22" rx="8" fill="#fff" ${S}/><path d="M85 114 v22 M100 114 v22 M115 114 v22" stroke="${K}" stroke-width="3"/>`,
      fire: `<path d="M70 114 Q100 134 130 114 L126 124 Q100 140 74 124Z" fill="#fff" ${S}/>`,
      cry: `<path d="M72 128 Q86 114 100 128 Q114 142 128 128" stroke="${K}" stroke-width="5" fill="none"/>`,
      sleepy: `<ellipse cx="100" cy="124" rx="8" ry="10" fill="#8b1e2d" ${S}/>`,
    }[ex] || '';
    return `${arm(70, -1)}${arm(130, 1)}
      <path d="M62 200 Q58 152 100 148 Q142 152 138 200Z" fill="${o.shirt || '#fff'}" ${S}/>${ears}
      <ellipse cx="100" cy="88" rx="66" ry="60" fill="${c}" ${S}/>${cap}
      ${ex === 'blush' || ex === 'happy' ? `<ellipse cx="56" cy="108" rx="11" ry="7" fill="#ff6f91" opacity=".55"/><ellipse cx="144" cy="108" rx="11" ry="7" fill="#ff6f91" opacity=".55"/>` : ''}
      ${brow}${eye(82, 1)}${eye(118, -1)}${o.kind === 'cat' || o.kind === 'dog' ? `<ellipse cx="100" cy="106" rx="8" ry="5.5" fill="${K}"/>` : ''}${mouth}
      ${ex === 'cry' ? `<path d="M66 104 q-8 30 -4 70 M134 104 q8 30 4 70" stroke="#4dc6ff" stroke-width="10" fill="none" stroke-linecap="round"/>` : ''}
      ${ex === 'shock' ? `<path d="M168 40 Q158 58 168 64 Q178 58 168 40Z" fill="#9fdcff" ${S}/>` : ''}
      ${ex === 'fire' ? `<path d="M150 20 Q160 40 150 52 Q172 46 168 22 Q178 34 176 48 Q190 28 172 6 Q170 20 150 20Z" fill="#ff7a1a" ${S}/>` : ''}`;
  }
  // ---- 영국 플랫 일러스트: 선 없이 면, 길쭉한 인물, 모자·우산·찻잔 ----
  function britG(o) {
    const sk = o.skin || '#f2d2b6', coat = o.coat || '#3e5c47', dk = '#2a2a2a';
    const hat = {
      bowler: `<ellipse cx="100" cy="50" rx="30" ry="5" fill="${dk}"/><path d="M80 50 Q80 26 100 26 Q120 26 120 50Z" fill="${dk}"/><rect x="80" y="44" width="40" height="4" fill="#8b1e2d"/>`,
      cap: `<path d="M78 52 Q78 32 100 32 Q122 32 122 52Z" fill="${o.hatc || '#8a6a4f'}"/><path d="M114 50 Q134 48 136 54 H112Z" fill="${shade(o.hatc || '#8a6a4f', -.3)}"/>`,
      bun: `<circle cx="100" cy="30" r="11" fill="${o.hair || '#5a3b2e'}"/><path d="M79 62 Q78 38 100 38 Q122 38 121 62 Q112 48 100 48 Q88 48 79 62Z" fill="${o.hair || '#5a3b2e'}"/>`,
      bob: `<path d="M76 76 Q72 38 100 38 Q128 38 124 76 L118 76 Q118 54 100 52 Q82 54 82 76Z" fill="${o.hair || '#c46a3a'}"/>`,
      beret: `<ellipse cx="96" cy="44" rx="26" ry="10" fill="${o.hatc || '#c0392b'}"/><rect x="99" y="30" width="3" height="6" fill="${dk}"/>`,
    }[o.hat || 'bowler'];
    const prop = {
      umbrella: `<rect x="138" y="96" width="4" height="96" fill="${dk}"/><path d="M140 96 L128 150 L140 158 L152 150Z" fill="${dk}"/><path d="M140 192 q0 8 -8 8" stroke="${dk}" stroke-width="4" fill="none"/>`,
      tea: `<g transform="translate(140 126)"><path d="M-14 0 H14 L10 18 H-10Z" fill="#fff"/><path d="M14 4 q8 0 7 7 q-1 6 -8 6" stroke="#fff" stroke-width="3" fill="none"/><ellipse cy="20" rx="18" ry="3.5" fill="#fff"/><path d="M-4 -6 q-4 -6 0 -12 M4 -6 q-4 -6 0 -12" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/></g>`,
      book: `<g transform="translate(138 128) rotate(-12)"><rect x="-16" y="-12" width="32" height="24" fill="#e8b04a"/><rect x="-2" y="-12" width="3" height="24" fill="#7a5520"/></g>`,
      case: `<g transform="translate(144 168)"><rect x="-20" y="-14" width="40" height="28" rx="3" fill="#7a4a2c"/><path d="M-7 -14 v-6 h14 v6" stroke="#4a2c1a" stroke-width="3" fill="none"/><rect x="-20" y="-3" width="40" height="3" fill="#4a2c1a"/></g>`,
      flower: `<g transform="translate(140 118)"><rect x="-1.5" y="0" width="3" height="30" fill="#3e6b45"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-6" rx="4" ry="7" fill="#e86a6a" transform="rotate(${a})"/>`).join('')}<circle r="3.5" fill="#f2c14e"/></g>`,
      clock: `<g transform="translate(144 128)"><circle r="16" fill="#f4ecd8"/><path d="M0 0 V-10 M0 0 H8" stroke="${dk}" stroke-width="2.5"/><rect x="-3" y="-22" width="6" height="5" fill="${dk}"/></g>`,
      none: '',
    }[o.prop || 'none'];
    return `<rect x="88" y="168" width="9" height="34" fill="${dk}"/><rect x="104" y="168" width="9" height="34" fill="${dk}"/>
      <path d="M74 92 Q100 84 126 92 L140 178 L60 178Z" fill="${coat}"/><path d="M100 90 L90 112 L100 106 L110 112Z" fill="#f4ecd8"/>
      <circle cx="100" cy="124" r="2.5" fill="${shade(coat, -.45)}"/><circle cx="100" cy="142" r="2.5" fill="${shade(coat, -.45)}"/>
      <path d="M74 94 Q60 120 66 150" stroke="${coat}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M126 94 Q140 116 136 136" stroke="${coat}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="66" cy="152" r="6" fill="${sk}"/><circle cx="136" cy="138" r="6" fill="${sk}"/>
      <rect x="95" y="78" width="10" height="12" fill="${shade(sk, -.1)}"/><ellipse cx="100" cy="64" rx="20" ry="22" fill="${sk}"/>
      ${o.hat === 'bob' || o.hat === 'bun' ? '' : `<path d="M81 60 Q82 48 100 46 Q118 48 119 60 Q110 52 100 54 Q90 52 81 60Z" fill="${o.hair || '#5a3b2e'}"/>`}
      ${hat}
      <circle cx="93" cy="64" r="2.2" fill="${dk}"/><circle cx="107" cy="64" r="2.2" fill="${dk}"/><circle cx="89" cy="72" r="4" fill="#e8998d" opacity=".7"/><circle cx="111" cy="72" r="4" fill="#e8998d" opacity=".7"/>
      <path d="M100 64 q-3 6 1 8" stroke="${shade(sk, -.35)}" stroke-width="2" fill="none"/><path d="M96 77 q4 3 8 0" stroke="${dk}" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${o.mous ? `<path d="M92 74 q8 -4 16 0 q-8 3 -16 0Z" fill="${o.hair || '#5a3b2e'}"/>` : ''}${prop}`;
  }
  function pixelG(o) {
    const P = ['....KKKKKKKK....', '..KKHHHHHHHHKK..', '.KHHHHHHHHHHHHK.', '.KHHSSHHHHSSHHK.', 'KHHSSSSSSSSSSHHK', 'KHSSKWSSSSKWSSHK', 'KHSSKKSSSSKKSSHK', 'KSSSSSSSSSSSSSSK', '.KSRSSSSSSSSRSK.', '.KSSSSKKKKSSSSK.', '..KKSSSSSSSSKK..', '...KKKKKKKKKK...', '..KCCCCYYCCCCK..', '.KCCCCCYYCCCCCK.', '.KCCKCCCCCCKCCK.', '.KKKKKKKKKKKKKK.'];
    const col = { K: '#000', H: o.hc || '#ff7a1a', S: '#ffd7b5', W: '#fff', R: '#ff6f91', C: o.cloth || '#2f6bff', Y: '#ffd400' };
    return P.map((row, y) => [...row].map((ch, x) => ch === '.' ? '' : `<rect x="${4 + x * 12}" y="${8 + y * 12}" width="12.5" height="12.5" fill="${col[ch]}"/>`).join('')).join('');
  }
  const charOf = (o, style) => { if ((o.style || style) === 'pixel') return pixelG(o); const s = o.style || style; return s === 'us' ? toonG(o) : s === 'uk' ? britG(o) : charG(o); };

  // ---- 영국식 배경: 50년대 포스터 풍경 ----
  const BRIT_PAL = {
    moor: ['#e9dfc7', '#d9a441', '#6b8f71', '#3e5c47', '#24382c'],
    sea: ['#e6eef0', '#e2725b', '#7fa7b5', '#3f6e86', '#1f3c52'],
    dusk: ['#f2e3d0', '#c8553d', '#d99b6c', '#7d5a50', '#3d2b28'],
    garden: ['#f1ecd9', '#e8b04a', '#a8c686', '#5d8a54', '#2f4f2f'],
    city: ['#ece4d4', '#c0392b', '#9aa6ad', '#56656e', '#2b3238'],
  };
  const THEMES = {
    grid16: {
      ink: '#111', notChar: 1,
      bg: (W, H, c, id, seed, M, test, wide) => { const L = ['ENFP', 'INTJ', 'ESTP', 'ISFJ', 'ENTJ', 'INFP', 'ESFJ', 'ISTP', 'ENFJ', 'INTP', 'ESTJ', 'ISFP', 'ENTP', 'INFJ', 'ESFP', 'ISTJ'], C = ['#ff8a3d', '#364fc7', '#fd7e14', '#66a80f', '#e03131', '#9775fa', '#f783ac', '#868e96', '#ff6f91', '#4dabf7', '#495057', '#20c997', '#ffb020', '#5c7cfa', '#ff5fa2', '#2f3557'];
        const top = wide ? 0 : H * .3, gw = W / 4, gh = (H - top) / 4;
        return `<rect width="${W}" height="${H}" fill="#111"/>` + L.map((t, i) => { const x = (i % 4) * gw, y = top + Math.floor(i / 4) * gh; return `<rect x="${x + 2}" y="${y + 2}" width="${gw - 4}" height="${gh - 4}" rx="6" fill="${C[i]}"/><text x="${x + gw / 2}" y="${y + gh / 2 + gw * .09}" text-anchor="middle" font-family="'Black Han Sans'" font-size="${gw * .26}" fill="#fff">${t}</text>`; }).join('') +
          `<rect x="${gw + 2}" y="${top + gh + 2}" width="${gw - 4}" height="${gh - 4}" rx="6" fill="#fff"/><text x="${gw * 1.5}" y="${top + gh * 1.5 + gw * .14}" text-anchor="middle" font-family="'Black Han Sans'" font-size="${gw * .45}" fill="#111">?</text>`; },
      title: (L, c) => { const fs = fitFs(L, 34, 260); return L.map((l, i) => tt(16, 18 + fs + i * fs * 1.1, l, `font-family="'Black Han Sans'" font-size="${fs}" fill="#fff"`)).join('') + `<text x="284" y="34" text-anchor="end" font-family="'Pretendard'" font-weight="800" font-size="11" fill="#ffd43b">16 TYPES</text>`; },
      frame: () => '', sfx: () => '',
    },
    crayon: {
      ink: '#222', filter: 'water', inset: 0, lift: 10,
      bg: (W, H, c, id) => `<defs><filter id="cr${id}"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter></defs>
        <rect width="${W}" height="${H}" fill="#fffdf6"/><g filter="url(#cr${id})" stroke-linecap="round" fill="none">
        <circle cx="${W * .82}" cy="${H * .16}" r="${H * .07}" fill="#ffd43b" stroke="#ff922b" stroke-width="5"/>${[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<line x1="${W * .82 + Math.cos(a) * H * .1}" y1="${H * .16 + Math.sin(a) * H * .1}" x2="${W * .82 + Math.cos(a) * H * .14}" y2="${H * .16 + Math.sin(a) * H * .14}" stroke="#ff922b" stroke-width="5"/>`; }).join('')}
        <path d="M0 ${H * .78} Q${W * .3} ${H * .72} ${W * .6} ${H * .78} T${W} ${H * .76}" stroke="#51cf66" stroke-width="10"/>${[...Array(12)].map((_, i) => `<path d="M${i * W / 11} ${H * .8} l4 -14 l4 14" stroke="#40c057" stroke-width="4"/>`).join('')}
        <path d="M${W * .08} ${H * .62} q10 -20 20 0 q10 -20 20 0" stroke="#ff6b6b" stroke-width="5"/><g transform="translate(${W * .12} ${H * .55})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-9" rx="6" ry="10" fill="#ff8fab" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#ffd43b"/></g>
        <path d="M${W * .9} ${H * .62} v26 M${W * .9} ${H * .62} m-10 -4 a10 10 0 1 1 20 0 a10 10 0 1 1 -20 0" stroke="#4dabf7" stroke-width="5"/></g>`,
      title: (L, c) => { const fs = fitFs(L, 38, 230), cols = ['#ff6b6b', '#ffa94d', '#51cf66', '#4dabf7', '#9775fa']; let k = 0;
        return L.map((l, i) => { const y = 30 + fs + i * fs * 1.15, chs = [...l], w = fs * .98, x0 = 24; return chs.map((ch, j) => ch === ' ' ? '' : tt(x0 + j * w, y + ((j % 2) ? 3 : -3), ch, `font-family="'Gaegu'" font-weight="700" font-size="${fs}" fill="${cols[(k++) % cols.length]}"`)).join(''); }).join(''); },
      frame: (W, H) => `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="6" fill="none" stroke="#ffa94d" stroke-width="4" stroke-dasharray="14 6 3 6"/>`,
      sfx: (s, x, y) => `<text x="${x + 150}" y="${y + 40}" text-anchor="middle" font-family="'Gaegu'" font-weight="700" font-size="28" fill="#ff6b6b">${esc(s)}</text>`,
    },
    storybook: {
      ink: '#3b2a55', cbox: { x: 40, y: 150, w: 220, h: 190 },
      bg: (W, H, c, id) => `<defs><radialGradient id="sb${id}" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#5f3dc4"/><stop offset="1" stop-color="#1c1240"/></radialGradient></defs>
        <rect width="${W}" height="${H}" fill="#f6ecd4"/><rect x="${W * .1}" y="${H * .34}" width="${W * .8}" height="${H * .54}" rx="${W * .4}" ry="${W * .4}" fill="url(#sb${id})"/>
        ${[...Array(18)].map((_, i) => { const r = R0(i * 19 + 3); return `<path transform="translate(${W * (.16 + r() * .68)} ${H * (.38 + r() * .3)}) scale(${.3 + r() * .4})" d="M0 -12 L3.5 -4 L12 -3.5 L5.5 2 L7.5 10.5 L0 6 L-7.5 10.5 L-5.5 2 L-12 -3.5 L-3.5 -4Z" fill="#ffe066"/>`; }).join('')}
        <circle cx="${W / 2}" cy="${H * .86}" r="${W * .32}" fill="none" stroke="#ffe066" stroke-width="2" stroke-dasharray="4 6" opacity=".8"/>
        <g fill="none" stroke="#b08d57" stroke-width="2"><path d="M${W * .06} ${H * .32} q${W * .44} -${H * .06} ${W * .88} 0"/><path d="M${W * .06} ${H * .92} q${W * .44} ${H * .04} ${W * .88} 0"/></g>`,
      title: (L, c) => { const fs = fitFs(L, 28, 200), cap = fs * 2.2, x = 30 + cap; const first = L[0][0], rest = [L[0].slice(1), ...L.slice(1)];
        return `<rect x="22" y="22" width="${cap}" height="${cap}" fill="#7950f2"/><text x="${22 + cap / 2}" y="${22 + cap * .74}" text-anchor="middle" font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${cap * .78}" fill="#ffe066">${esc(first)}</text>` +
          rest.map((l, i) => tt(x, 22 + fs * .95 + i * fs * 1.2, l, `font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${fs}" fill="#3b2a55"`)).join('') + `<text x="22" y="${22 + cap + 20}" font-family="'Nanum Myeongjo', serif" font-size="12" fill="#8a6d3b">옛날 옛적, 마법학교에…</text>`; },
      frame: (W, H) => `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="none" stroke="#b08d57" stroke-width="3"/>`,
      sfx: () => '',
    },
    candy: {
      ink: '#5a2a3a', inset: 1,
      bg: (W, H, c, id) => `<defs><pattern id="cs${id}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="40" height="40" fill="#ffe3ec"/><rect width="20" height="40" fill="#fff"/></pattern></defs>
        <rect width="${W}" height="${H}" fill="url(#cs${id})"/>${[...Array(30)].map((_, i) => { const r = R0(i * 13 + 11); return `<rect x="${r() * W}" y="${r() * H}" width="10" height="3.5" rx="1.75" fill="${['#ff6b6b', '#4dabf7', '#ffd43b', '#51cf66', '#cc5de8'][i % 5]}" transform="rotate(${r() * 180} ${r() * W} ${r() * H})"/>`; }).join('')}
        <g transform="translate(${W * .14} ${H * .5})"><circle r="${H * .06}" fill="#ff8fab" stroke="#5a2a3a" stroke-width="3"/><path d="M${-H * .06} 0 l-14 -10 v20Z M${H * .06} 0 l14 -10 v20Z" fill="#ff8fab" stroke="#5a2a3a" stroke-width="3"/></g>
        <g transform="translate(${W * .86} ${H * .36})"><circle r="${H * .05}" fill="#fff" stroke="#5a2a3a" stroke-width="3"/><path d="M${-H * .05} 0 A${H * .05} ${H * .05} 0 0 1 ${H * .05} 0" fill="none" stroke="#ff6b6b" stroke-width="6"/><rect x="-2" y="${H * .05}" width="4" height="${H * .1}" fill="#fff" stroke="#5a2a3a" stroke-width="2"/></g>`,
      title: (L, c) => { const fs = fitFs(L, 40, 240); return L.map((l, i) => tt(150, 34 + fs + i * fs * 1.1, l, `text-anchor="middle" font-family="'Jua'" font-size="${fs}" fill="#ff5c8a" stroke="#fff" stroke-width="10" stroke-linejoin="round" paint-order="stroke"`)).join('') + L.map((l, i) => tt(150, 34 + fs + i * fs * 1.1, l, `text-anchor="middle" font-family="'Jua'" font-size="${fs}" fill="none" stroke="#5a2a3a" stroke-width="1.5"`)).join(''); },
      frame: (W, H) => `<rect x="5" y="5" width="${W - 10}" height="${H - 10}" rx="24" fill="none" stroke="#ff8fab" stroke-width="8"/>`,
      sfx: (s, x, y) => `<g transform="translate(${x - 20} ${y + 10}) rotate(-12)"><rect x="-40" y="-18" width="80" height="32" rx="16" fill="#ffd43b" stroke="#5a2a3a" stroke-width="3"/><text y="5" text-anchor="middle" font-family="'Jua'" font-size="16" fill="#5a2a3a">${esc(s)}</text></g>`,
    },
    horror: {
      ink: '#0b0f0a',
      bg: (W, H, c, id) => `<defs><radialGradient id="mn${id}"><stop offset="0" stop-color="#e9fac8"/><stop offset=".5" stop-color="#c0eb75" stop-opacity=".6"/><stop offset="1" stop-color="#c0eb75" stop-opacity="0"/></radialGradient><filter id="fg${id}"><feTurbulence type="fractalNoise" baseFrequency=".012 .04" numOctaves="3"/><feColorMatrix values="0 0 0 0 .6  0 0 0 0 .9  0 0 0 0 .5  0 0 0 .5 -.1"/></filter></defs>
        <rect width="${W}" height="${H}" fill="#0d1a0d"/><circle cx="${W * .75}" cy="${H * .32}" r="${H * .2}" fill="url(#mn${id})"/><circle cx="${W * .75}" cy="${H * .32}" r="${H * .08}" fill="#e9fac8"/>
        ${[[.1, .7], [.28, .74], [.84, .72]].map(([x, y]) => `<path d="M${W * x - 14} ${H} V${H * y} q14 -20 28 0 V${H}Z" fill="#2b3a2b" stroke="#000" stroke-width="2"/><path d="M${W * x} ${H * y + 8} v14 M${W * x - 6} ${H * y + 14} h12" stroke="#000" stroke-width="3"/>`).join('')}
        ${[[.05, .5], [.92, .56]].map(([x, y]) => `<g transform="translate(${W * x} ${H * y})"><path d="M0 0 q-8 30 -4 60 M0 0 q10 28 4 60" stroke="#5c940d" stroke-width="10" stroke-linecap="round" fill="none"/><circle r="8" fill="#5c940d"/></g>`).join('')}
        <rect width="${W}" height="${H}" filter="url(#fg${id})"/>`,
      title: (L, c) => { const fs = fitFs(L, 36, 250); return L.map((l, i) => { const y = 30 + fs + i * fs * 1.25; return tt(150, y, l, `text-anchor="middle" font-family="'Black Han Sans'" font-size="${fs}" fill="#94d82d"`) + [...Array(Math.min(6, l.length))].map((_, j) => { const r = R0(i * 7 + j * 13 + 1); return `<path d="M${150 - l.length * fs * .45 + r() * l.length * fs * .9} ${y + 2} q-3 ${8 + r() * 16} 0 ${12 + r() * 18} q3 -4 3 -${12 + r() * 18}Z" fill="#94d82d"/>`; }).join(''); }).join(''); },
      frame: () => '', sfx: (s, x, y) => `<text x="${x + 130}" y="${y + 70}" text-anchor="middle" font-family="'Black Han Sans'" font-size="22" fill="#ff6b6b" transform="rotate(8 ${x + 130} ${y + 70})">${esc(s)}</text>`,
    },
    phone: {
      ink: '#1b1b1f', cbox: { x: 66, y: 196, w: 168, h: 176 },
      bg: (W, H, c, id, seed, M, test, wide) => `<rect width="${W}" height="${H}" fill="${shade(c, .55)}"/><g transform="translate(0 ${wide ? 0 : H * .05})">
        <rect x="${W * .2}" y="${H * .12}" width="${W * .6}" height="${H * .86}" rx="28" fill="#1b1b1f"/><rect x="${W * .22}" y="${H * .145}" width="${W * .56}" height="${H * .82}" rx="20" fill="#fff"/>
        <rect x="${W * .42}" y="${H * .125}" width="${W * .16}" height="${H * .015}" rx="4" fill="#1b1b1f"/>
        <rect x="${W * .25}" y="${H * .18}" width="${W * .5}" height="${H * .25}" rx="4" fill="#e9fff7" stroke="#1b1b1f" stroke-width="2"/>
        <g transform="translate(${W * .3} ${H * .24})"><rect width="${W * .3}" height="${H * .06}" rx="${H * .03}" fill="#fff" stroke="#1b1b1f" stroke-width="2"/><text x="${W * .15}" y="${H * .04}" text-anchor="middle" font-family="'Jua'" font-size="${H * .028}" fill="#1b1b1f">EP.1</text></g>
        <g fill="#c3fae8" stroke="#1b1b1f" stroke-width="1.5">${[0, 1, 2].map((i) => `<rect x="${W * (.28 + i * .15)}" y="${H * .33}" width="${W * .12}" height="${H * .07}" rx="3"/>`).join('')}</g>
        <rect x="${W * .22}" y="${H * .445}" width="${W * .56}" height="${H * .01}" fill="${c}"/>
        <g transform="translate(${W * .84} ${H * .5})"><circle r="16" fill="#fff" stroke="#1b1b1f" stroke-width="3"/><path d="M0 -6 c-3 -7 -12 -6 -12 1 c0 6 7 9 12 14 c5 -5 12 -8 12 -14 c0 -7 -9 -8 -12 -1Z" transform="scale(.7)" fill="#ff4f6d"/></g>
        <text x="${W * .84}" y="${H * .6}" text-anchor="middle" font-family="'Pretendard'" font-weight="800" font-size="11" fill="#1b1b1f">9.98</text></g>`,
      title: (L, c) => { const fs = fitFs(L, 24, 260); return L.map((l, i) => tt(150, 10 + fs + i * fs * 1.08, l, `text-anchor="middle" font-family="'Black Han Sans'" font-size="${fs}" fill="#1b1b1f"`)).join(''); },
      frame: () => '', sfx: (s, x, y) => `<g transform="translate(64 300) rotate(-12)"><rect x="-38" y="-16" width="76" height="30" rx="8" fill="#ffd43b" stroke="#1b1b1f" stroke-width="3"/><text y="5" text-anchor="middle" font-family="'Black Han Sans'" font-size="15" fill="#1b1b1f">${esc(s)}</text></g>`,
    },
    bounce: {
      ink: '#111', notChar: 1,
      bg: (W, H, c, id) => { const pts = [[.08, .5], [.22, .9], [.38, .62], [.52, .9], [.64, .74], [.76, .9], [.86, .83], [.95, .9]];
        let d = `M${W * pts[0][0]} ${H * pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += ` Q${W * (x0 + x1) / 2} ${H * Math.min(y0, y1) - H * (i % 2 ? .02 : .12)} ${W * x1} ${H * y1}`; }
        return `<rect width="${W}" height="${H}" fill="#e6fcf5"/><rect y="${H * .93}" width="${W}" height="${H * .07}" fill="#0b7285"/>
          <path d="${d}" stroke="#0b7285" stroke-width="3" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>
          ${pts.filter((_, i) => i % 2 === 0).map(([x, y], i) => `<circle cx="${W * x}" cy="${H * y - 14}" r="${14 - i * 2}" fill="${c}" opacity="${1 - i * .18}"/>`).join('')}
          <text x="${W * .06}" y="${H * .82}" font-family="'Black Han Sans'" font-size="${H * .2}" fill="#0b7285" transform="rotate(-6 ${W * .06} ${H * .82})">다시!</text>`; },
      title: (L, c) => { const fs = fitFs(L, 36, 250); return L.map((l, i) => tt(20, 28 + fs + i * fs * 1.1, l, `font-family="'Black Han Sans'" font-size="${fs}" fill="#0b7285"`)).join('') + `<text x="20" y="24" font-family="'Pretendard'" font-weight="800" font-size="11" letter-spacing="2" fill="${c}">RESILIENCE</text>`; },
      frame: () => '', sfx: () => '',
    },
    mirror: {
      ink: '#5a3a2a', cbox: { x: 70, y: 150, w: 160, h: 176 },
      bg: (W, H, c, id) => `<defs><linearGradient id="mr${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e7f5ff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#d0ebff"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="#fff0e6"/>${[...Array(5)].map((_, i) => `<rect x="${i * W / 5}" width="${W / 10}" height="${H}" fill="#ffe3d3"/>`).join('')}
        <ellipse cx="${W / 2}" cy="${H * .6}" rx="${W * .34}" ry="${H * .3}" fill="#d4a373" stroke="#5a3a2a" stroke-width="4"/>${[...Array(16)].map((_, i) => { const a = i / 16 * Math.PI * 2; return `<circle cx="${W / 2 + Math.cos(a) * W * .34}" cy="${H * .6 + Math.sin(a) * H * .3}" r="7" fill="#e9c46a" stroke="#5a3a2a" stroke-width="2"/>`; }).join('')}
        <ellipse cx="${W / 2}" cy="${H * .6}" rx="${W * .27}" ry="${H * .24}" fill="url(#mr${id})" stroke="#5a3a2a" stroke-width="3"/>
        <path d="M${W * .36} ${H * .45} l${W * .06} -${H * .05} M${W * .37} ${H * .5} l${W * .1} -${H * .08}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        <g transform="translate(${W * .86} ${H * .9})"><rect x="-22" y="-30" width="44" height="40" rx="4" fill="#ff6b6b" stroke="#5a3a2a" stroke-width="3"/><rect x="-6" y="-44" width="12" height="16" fill="#fff" stroke="#5a3a2a" stroke-width="3"/><text y="-2" text-anchor="middle" font-family="'Black Han Sans'" font-size="14" fill="#fff">°C</text></g>`,
      title: (L, c) => { const fs = fitFs(L, 28, 240); return L.map((l, i) => tt(150, 22 + fs + i * fs * 1.1, l, `text-anchor="middle" font-family="'Jua'" font-size="${fs}" fill="#5a3a2a"`)).join('') + `<text x="150" y="${36 + L.length * fs * 1.1}" text-anchor="middle" font-family="'Nanum Myeongjo'" font-weight="800" font-size="14" fill="#ff6b6b">거울아 거울아, 나는 몇 도니?</text>`; },
      frame: () => '', sfx: () => '',
    },
    forecast: {
      ink: '#2a2a2a', lift: 0,
      bg: (W, H, c, id) => `<defs><linearGradient id="fc${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4dabf7"/><stop offset="1" stop-color="#a5d8ff"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#fc${id})"/>
        <rect x="${W * .06}" y="${H * .32}" width="${W * .88}" height="${H * .16}" rx="16" fill="#fff" opacity=".3"/>
        ${['☀️', '🌧️', '❄️', '🍃', '🌈'].map((e, i) => `<text x="${W * (.14 + i * .18)}" y="${H * .41}" text-anchor="middle" font-size="${H * .05}">${e}</text><text x="${W * (.14 + i * .18)}" y="${H * .46}" text-anchor="middle" font-family="'Pretendard'" font-weight="700" font-size="${H * .025}" fill="#fff">${['맑음', '소나기', '눈', '바람', '무지개'][i]}</text>`).join('')}
        <g fill="#fff" opacity=".9"><ellipse cx="${W * .2}" cy="${H * .62}" rx="${W * .14}" ry="${H * .04}"/><ellipse cx="${W * .26}" cy="${H * .59}" rx="${W * .08}" ry="${H * .045}"/><ellipse cx="${W * .82}" cy="${H * .7}" rx="${W * .12}" ry="${H * .035}"/></g>
        <path d="M${W * .1} ${H * .95} Q${W * .5} ${H * .6} ${W * .9} ${H * .95}" fill="none" stroke="url(#rb${id})" stroke-width="0"/>
        ${['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'].map((col, i) => `<path d="M${W * .02 + i * 6} ${H} A${W * .48 - i * 6} ${H * .3 - i * 6} 0 0 1 ${W * .98 - i * 6} ${H}" fill="none" stroke="${col}" stroke-width="6" opacity=".7"/>`).join('')}`,
      title: (L, c) => { const fs = fitFs(L, 30, 250); return `<text x="22" y="30" font-family="'Pretendard'" font-weight="600" font-size="12" fill="#fff">📍 내 마음 · 오늘의 날씨</text>` + L.map((l, i) => tt(22, 40 + fs + i * fs * 1.12, l, `font-family="'Pretendard'" font-weight="900" font-size="${fs}" fill="#fff"`)).join(''); },
      frame: () => '', sfx: () => '',
    },
    polaroid: {
      ink: '#3a2a3a', cbox: { x: 46, y: 132, w: 208, h: 196 },
      bg: (W, H, c, id) => `<defs><pattern id="gp${id}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#c9b8a6"/></pattern></defs>
        <rect width="${W}" height="${H}" fill="#f4ead8"/><rect width="${W}" height="${H}" fill="url(#gp${id})"/>
        <g transform="rotate(-4 ${W / 2} ${H * .6})"><rect x="${W * .12}" y="${H * .3}" width="${W * .76}" height="${H * .64}" fill="#fff" filter="url(#ds${id})"/><rect x="${W * .15}" y="${H * .33}" width="${W * .7}" height="${H * .49}" fill="${shade(c, .55)}"/></g>
        <rect x="${W * .4}" y="${H * .27}" width="${W * .2}" height="${H * .06}" fill="#ffe08a" opacity=".85" transform="rotate(6 ${W / 2} ${H * .3})"/>
        <g stroke="#ff4f8b" stroke-width="3" fill="none" stroke-linecap="round"><path d="M${W * .88} ${H * .22} c-10 -14 -28 0 0 18 c28 -18 10 -32 0 -18"/><path d="M${W * .08} ${H * .9} l10 -10 l10 10 l10 -10"/></g>`,
      title: (L, c) => { const fs = fitFs(L, 34, 250); return L.map((l, i) => { const y = 28 + fs + i * fs * 1.15; return `<rect x="${150 - l.length * fs * .48}" y="${y - fs * .45}" width="${l.length * fs * .96}" height="${fs * .55}" fill="#ffe14d" opacity=".8" transform="rotate(-2 150 ${y})"/>` + tt(150, y, l, `text-anchor="middle" font-family="'Jua'" font-size="${fs}" fill="#3a2a3a"`); }).join(''); },
      frame: () => '', sfx: (s, x, y) => `<text x="230" y="120" transform="rotate(10 230 120)" text-anchor="middle" font-family="'Gaegu'" font-weight="700" font-size="24" fill="#ff4f8b">${esc(s)}</text>`,
    },
    tarot: {
      ink: '#2a2140', cbox: { x: 30, y: 140, w: 240, h: 200 },
      bg: (W, H, c, id) => `<rect width="${W}" height="${H}" fill="#1b1d3a"/>${rays(W / 2, H * .55, 48, 'none', '#d4af37').replace('<rect', '<rect opacity="0"').replace(/fill="#d4af37"/g, 'fill="#d4af37" opacity=".12"')}
        <circle cx="${W / 2}" cy="${H * .55}" r="${H * .22}" fill="none" stroke="#d4af37" stroke-width="2"/><circle cx="${W / 2}" cy="${H * .55}" r="${H * .25}" fill="none" stroke="#d4af37" stroke-width="1" stroke-dasharray="3 5"/>
        ${[...Array(24)].map((_, i) => { const r = R0(i * 5 + 2); return `<circle cx="${r() * W}" cy="${r() * H}" r="${r() * 1.5 + .4}" fill="#f5e6b3"/>`; }).join('')}
        <path d="M${W * .14} ${H * .3} a14 14 0 1 0 12 22 a11 11 0 1 1 -12 -22Z" fill="#f5e6b3"/>`,
      title: (L, c) => { const fs = fitFs(L, 26, 220); return `<text x="150" y="44" text-anchor="middle" font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="20" fill="#d4af37">— Ⅵ —</text>` + L.map((l, i) => tt(150, 60 + fs + i * fs * 1.2, l, `text-anchor="middle" font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${fs}" fill="#f5e6b3" letter-spacing="2"`)).join(''); },
      frame: (W, H) => `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="10" fill="none" stroke="#d4af37" stroke-width="3"/><rect x="17" y="17" width="${W - 34}" height="${H - 34}" rx="6" fill="none" stroke="#d4af37" stroke-width="1"/>${[[17, 17], [W - 17, 17], [17, H - 17], [W - 17, H - 17]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -8 L3 -3 L8 0 L3 3 L0 8 L-3 3 L-8 0 L-3 -3Z" fill="#d4af37"/>`).join('')}`,
      sfx: () => '',
    },
    glitch: {
      ink: '#111', filter: 'glitch',
      bg: (W, H, c, id) => `<rect width="${W}" height="${H}" fill="#0a0a0f"/><g opacity=".9">${[...Array(14)].map((_, i) => { const r = R0(i * 17 + 4); return `<rect x="${r() * W - 30}" y="${r() * H}" width="${40 + r() * 140}" height="${2 + r() * 10}" fill="${['#ff0055', '#00f0ff', '#f5ff00', '#fff'][i % 4]}" opacity="${.3 + r() * .5}"/>`; }).join('')}</g>
        <g transform="translate(${W * .52} ${H * .34})"><rect width="${W * .42}" height="${H * .14}" fill="#c0c0c0" stroke="#fff" stroke-width="2"/><rect width="${W * .42}" height="${H * .035}" fill="#000080"/><text x="6" y="${H * .1}" font-family="monospace" font-weight="700" font-size="${H * .032}" fill="#000">ERROR: 과부하</text></g>
        <rect width="${W}" height="${H}" fill="url(#scan${id})"/>`,
      title: (L, c) => { const fs = fitFs(L, 38, 250); return `<g font-family="'Black Han Sans'" font-size="${fs}" text-anchor="middle">` + L.map((l, i) => { const y = 32 + fs + i * fs * 1.1; return tt(146, y, l, `fill="#ff0055"`) + tt(154, y + 2, l, `fill="#00f0ff"`) + tt(150, y, l, `fill="#fff"`); }).join('') + '</g>'; },
      frame: () => '', sfx: (s, x, y) => `<text x="${x}" y="${y + 6}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="24" fill="#f5ff00">${esc(s)}</text>`,
    },
    holo: {
      ink: '#2b2350', inset: 1,
      bg: (W, H, c, id) => `<defs><filter id="bl${id}"><feGaussianBlur stdDeviation="28"/></filter></defs><rect width="${W}" height="${H}" fill="#f6f1ff"/>
        <g filter="url(#bl${id})"><circle cx="${W * .2}" cy="${H * .3}" r="${H * .25}" fill="#ff7ad9"/><circle cx="${W * .85}" cy="${H * .45}" r="${H * .26}" fill="#5ee7ff"/><circle cx="${W * .45}" cy="${H * .9}" r="${H * .25}" fill="#fff36b"/><circle cx="${W * .7}" cy="${H * .1}" r="${H * .16}" fill="#9b8cff"/></g>
        <rect x="${W * .06}" y="${H * .04}" width="${W * .88}" height="${H * .92}" rx="26" fill="#fff" opacity=".28" stroke="#fff" stroke-width="2"/>`,
      title: (L, c) => { const fs = fitFs(L, 34, 240); return L.map((l, i) => tt(36, 40 + fs + i * fs * 1.12, l, `font-family="'Pretendard',sans-serif" font-weight="900" font-size="${fs}" fill="#2b2350" letter-spacing="-1"`)).join('') + `<text x="36" y="36" font-family="'Pretendard',sans-serif" font-size="11" font-weight="700" fill="#6b5bd2">✦ 컬러 심리</text>`; },
      frame: () => '',
      sfx: (s, x, y) => `<g transform="translate(${x + 120} ${y - 26})"><rect x="-34" y="-16" width="68" height="30" rx="15" fill="#2b2350"/><text y="5" text-anchor="middle" font-family="'Pretendard'" font-weight="800" font-size="14" fill="#fff">${esc(s)}</text></g>`,
    },
    arcade: {
      ink: '#000', style: 'pixel',
      bg: (W, H, c, id) => `<rect width="${W}" height="${H}" fill="#120c2c"/>${[...Array(30)].map((_, i) => { const r = R0(i * 23 + 7); return `<rect x="${Math.floor(r() * W / 6) * 6}" y="${Math.floor(r() * H * .7 / 6) * 6}" width="${r() > .8 ? 6 : 3}" height="${r() > .8 ? 6 : 3}" fill="#fff"/>`; }).join('')}
        ${grid(W, H, H * .78, '#ff2bd6', .9)}
        ${[[.14, .55], [.82, .5], [.88, .68], [.1, .74]].map(([x, y]) => `<g transform="translate(${W * x} ${H * y})"><rect x="-9" y="-12" width="18" height="24" fill="#ffd400"/><rect x="-12" y="-9" width="24" height="18" fill="#ffd400"/><rect x="-3" y="-6" width="6" height="12" fill="#c98a00"/></g>`).join('')}
        <text x="${W * .05}" y="${H * .96}" font-family="monospace" font-weight="700" font-size="${H * .035}" fill="#00f0ff">1UP  SCORE 004500</text>`,
      title: (L, c) => { const fs = fitFs(L, 30, 250); return `<text x="150" y="30" text-anchor="middle" font-family="monospace" font-weight="700" font-size="12" fill="#ff2bd6">▶ INSERT COIN ◀</text><g font-family="'Black Han Sans'" font-size="${fs}" text-anchor="middle">` + L.map((l, i) => { const y = 44 + fs + i * fs * 1.15; return tt(153, y + 3, l, `fill="#ff2bd6"`) + tt(150, y, l, `fill="#ffd400"`); }).join('') + '</g>'; },
      frame: (W, H) => `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" fill="none" stroke="#00f0ff" stroke-width="6" stroke-dasharray="12 6"/>`,
      sfx: (s, x, y) => `<text x="${x + 150}" y="${y}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="18" fill="#fff">+${esc(s)}</text>`,
    },
    papercut: {
      ink: '#3d2b22', filter: 'paper',
      bg: (W, H, c, id) => `<defs><filter id="ps${id}"><feDropShadow dx="0" dy="-4" stdDeviation="4" flood-opacity=".3"/></filter></defs><rect width="${W}" height="${H}" fill="#ffe3c4"/><circle cx="${W * .5}" cy="${H * .45}" r="${H * .17}" fill="#ffb15e" filter="url(#ps${id})"/>
        ${['#ff9f6b', '#f2784b', '#d9583b', '#a8402e'].map((f, i) => `<path d="M0 ${H * (.52 + i * .1)} Q${W * (.2 + i * .1)} ${H * (.42 + i * .1)} ${W * .5} ${H * (.54 + i * .1)} T${W} ${H * (.5 + i * .1)} V${H} H0Z" fill="${f}" filter="url(#ps${id})"/>`).join('')}`,
      title: (L, c) => { const fs = fitFs(L, 32, 230), h = L.length * fs * 1.15 + 26; return `<rect x="34" y="22" width="232" height="${h}" rx="6" fill="#fffaf2" filter="url(#ps0)" style="filter:drop-shadow(0 5px 6px rgba(0,0,0,.25))"/>` + L.map((l, i) => tt(150, 22 + 13 + fs * .9 + i * fs * 1.15, l, `text-anchor="middle" font-family="'Do Hyeon'" font-size="${fs}" fill="#a8402e"`)).join(''); },
      frame: () => '', sfx: () => '',
    },
    riso: {
      ink: '#222', filter: 'riso',
      bg: (W, H, c, id) => `<defs><filter id="gr${id}"><feTurbulence baseFrequency=".9" numOctaves="1"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .35 -.05"/></filter></defs>
        <rect width="${W}" height="${H}" fill="#f7f1e6"/><g style="mix-blend-mode:multiply"><circle cx="${W * .36}" cy="${H * .58}" r="${H * .26}" fill="#ff48b0" opacity=".85"/><circle cx="${W * .66}" cy="${H * .62}" r="${H * .24}" fill="#0078bf" opacity=".7"/></g>
        <rect width="${W}" height="${H}" filter="url(#gr${id})"/>`,
      title: (L, c) => { const fs = fitFs(L, 38, 250); return `<g font-family="'Black Han Sans'" font-size="${fs}" style="mix-blend-mode:multiply">` + L.map((l, i) => { const y = 34 + fs + i * fs * 1.08; return tt(24, y, l, `fill="#ff48b0"`) + tt(27, y + 3, l, `fill="#0078bf" opacity=".75"`); }).join('') + '</g>'; },
      frame: () => '', sfx: (s, x, y) => `<text x="${x + 150}" y="${y - 10}" text-anchor="middle" font-family="'Jua'" font-size="22" fill="#0078bf">${esc(s)}</text>`,
    },
    sketch: {
      ink: '#333', filter: 'pencil',
      bg: (W, H, c, id) => `<defs><pattern id="gp${id}" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0 H0 V14" fill="none" stroke="#b9d3ea" stroke-width="1"/></pattern></defs><rect width="${W}" height="${H}" fill="#fdfcf7"/><rect width="${W}" height="${H}" fill="url(#gp${id})"/>
        <g stroke="#555" stroke-width="1.2" opacity=".45">${[...Array(18)].map((_, i) => `<line x1="${W * .55 + i * 7}" y1="${H * .42}" x2="${W * .55 + i * 7 - 30}" y2="${H * .58}"/>`).join('')}</g>
        <g transform="translate(${W * .86} ${H * .25}) rotate(35)"><rect x="-6" y="-46" width="12" height="80" fill="#ffc531"/><path d="M-6 34 L0 50 L6 34Z" fill="#f2d2b6"/><path d="M-2 44 L0 50 L2 44Z" fill="#333"/><rect x="-6" y="-54" width="12" height="9" fill="#ff8fa3"/></g>
        <rect x="${W * .06}" y="${H * .04}" width="${W * .22}" height="${H * .05}" fill="#a8e6cf" opacity=".8" transform="rotate(-8 ${W * .17} ${H * .06})"/>`,
      title: (L, c) => { const fs = fitFs(L, 36, 240); return L.map((l, i) => tt(26, 40 + fs + i * fs * 1.1, l, `font-family="'Gaegu'" font-weight="700" font-size="${fs}" fill="#333"`)).join('') + `<path d="M26 ${50 + L.length * fs * 1.1} q60 -8 120 0 t100 -2" stroke="#ff5a4e" stroke-width="3" fill="none"/>`; },
      frame: () => '', sfx: () => '',
    },
    bauhaus: {
      ink: '#111',
      bg: (W, H, c, id) => `<rect width="${W}" height="${H}" fill="#f1e9d8"/><path d="M0 ${H} V${H * .45} A${W * .55} ${W * .55} 0 0 1 ${W * 1.1} ${H}Z" fill="#1d4e9e"/>
        <circle cx="${W * .8}" cy="${H * .34}" r="${H * .1}" fill="#e63b2e"/><path d="M${W * .05} ${H * .62} L${W * .25} ${H * .3} L${W * .45} ${H * .62}Z" fill="#f2b705"/>
        <rect x="0" y="${H * .86}" width="${W}" height="${H * .14}" fill="#111"/><rect x="${W * .62}" y="${H * .52}" width="${W * .06}" height="${H * .34}" fill="#111"/>`,
      title: (L, c) => { const fs = fitFs(L, 32, 250); return L.map((l, i) => tt(20, 26 + fs + i * fs * 1.05, l, `font-family="'Black Han Sans'" font-size="${fs}" fill="#111"`)).join('') + `<rect x="20" y="${36 + L.length * fs * 1.05}" width="40" height="8" fill="#e63b2e"/><rect x="64" y="${36 + L.length * fs * 1.05}" width="20" height="8" fill="#1d4e9e"/>`; },
      frame: () => '', sfx: () => '',
    },
    news: {
      ink: '#222', filter: 'gray', cbox: { x: 22, y: 168, w: 160, h: 190 },
      bg: (W, H, c, id) => `<rect width="${W}" height="${H}" fill="#ece6d6"/>
        <text x="${W / 2}" y="${H * .085}" text-anchor="middle" font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${H * .055}" fill="#222">마음 일보</text>
        <line x1="${W * .06}" y1="${H * .11}" x2="${W * .94}" y2="${H * .11}" stroke="#222" stroke-width="2"/><line x1="${W * .06}" y1="${H * .12}" x2="${W * .94}" y2="${H * .12}" stroke="#222" stroke-width="1"/>
        <text x="${W * .06}" y="${H * .15}" font-family="'Nanum Myeongjo', serif" font-size="${H * .022}" fill="#555">2026년 · 경제면 · 특집</text>
        <rect x="${W * .07}" y="${H * .42}" width="${W * .54}" height="${H * .48}" fill="#d8d2c2" stroke="#222"/>
        ${[...Array(14)].map((_, i) => `<rect x="${W * .65}" y="${H * .43 + i * H * .033}" width="${W * (.22 + (i % 3) * .03)}" height="${H * .01}" fill="#9a9488"/>`).join('')}`,
      title: (L, c) => { const fs = fitFs(L, 30, 250); return L.map((l, i) => tt(22, 74 + fs + i * fs * 1.12, l, `font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${fs}" fill="#111"`)).join(''); },
      frame: () => '', sfx: (s, x, y) => `<text x="250" y="380" text-anchor="middle" font-family="'Nanum Myeongjo'" font-weight="800" font-size="14" fill="#b02a1e">${esc(s)}</text>`,
    },
    chalk: {
      ink: '#222', filter: 'chalk',
      bg: (W, H, c, id) => `<defs><filter id="sm${id}"><feTurbulence type="fractalNoise" baseFrequency=".015" numOctaves="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .12 0"/></filter></defs>
        <rect width="${W}" height="${H}" fill="#2f4a3a"/><rect width="${W}" height="${H}" filter="url(#sm${id})"/>
        <g stroke="#f5f5e8" stroke-width="2.5" fill="none" opacity=".8" stroke-linecap="round"><path d="M${W * .78} ${H * .3} l14 10 l-14 10 M${W * .7} ${H * .4} h22"/><path d="M${W * .12} ${H * .36} l8 -14 l8 14 l-16 -8 h16z"/><circle cx="${W * .84}" cy="${H * .55}" r="12"/></g>
        <rect x="0" y="${H - 16}" width="${W}" height="16" fill="#8b5a2b"/><rect x="${W * .2}" y="${H - 24}" width="26" height="8" rx="3" fill="#fff"/><rect x="${W * .3}" y="${H - 24}" width="20" height="8" rx="3" fill="#ffd1dc"/>`,
      title: (L, c) => { const fs = fitFs(L, 36, 250); return L.map((l, i) => tt(150, 36 + fs + i * fs * 1.1, l, `text-anchor="middle" font-family="'Gaegu'" font-weight="700" font-size="${fs}" fill="#f5f5e8"`)).join(''); },
      frame: (W, H) => `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#8b5a2b" stroke-width="14"/>`,
      sfx: (s, x, y) => `<text x="${x + 140}" y="${y}" text-anchor="middle" font-family="'Gaegu'" font-weight="700" font-size="24" fill="#ffe08a">${esc(s)}</text>`,
    },
    battery: {
      ink: '#111', notChar: 1,
      bg: (W, H, c, id) => `<rect width="${W}" height="${H}" fill="#151517"/>
        <g transform="translate(${W * .14} ${H * .44})"><rect width="${W * .62}" height="${H * .28}" rx="18" fill="none" stroke="#f1f1f1" stroke-width="10"/><rect x="${W * .62 + 6}" y="${H * .09}" width="${W * .06}" height="${H * .1}" rx="5" fill="#f1f1f1"/><rect x="14" y="14" width="${W * .08}" height="${H * .28 - 28}" rx="6" fill="#ff3b30"/></g>
        <text x="${W * .9}" y="${H * .9}" text-anchor="end" font-family="'Black Han Sans'" font-size="${H * .16}" fill="#ff3b30">3%</text>`,
      title: (L, c) => { const fs = fitFs(L, 40, 250); return L.map((l, i) => tt(24, 40 + fs + i * fs * 1.08, l, `font-family="'Black Han Sans'" font-size="${fs}" fill="#f1f1f1"`)).join('') + `<text x="24" y="34" font-family="'Pretendard'" font-size="11" font-weight="800" letter-spacing="2" fill="#ff3b30">LOW BATTERY</text>`; },
      frame: () => '', sfx: () => '',
    },
    ransom: {
      ink: '#111', notChar: 1,
      bg: (W, H, c, id) => `<rect width="${W}" height="${H}" fill="#f9d5e0"/><defs><pattern id="ln${id}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="#fff" opacity=".35"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#ln${id})"/>
        <g transform="translate(${W / 2} ${H * .7}) rotate(-8)"><path transform="scale(${H / 140})" d="M0 -6 C-4 -16 -20 -14 -20 -2 C-20 8 -8 14 0 22 C8 14 20 8 20 -2 C20 -14 4 -16 0 -6Z" fill="#e0245e" stroke="#fff" stroke-width="2" style="filter:drop-shadow(3px 4px 0 rgba(0,0,0,.25))"/></g>`,
      title: (L, c) => { const fs = fitFs(L, 34, 240), F = ["'Black Han Sans'", "'Nanum Myeongjo'", "'Jua'", "'Do Hyeon'", "'Gaegu'"], P = [['#111', '#fff'], ['#fff', '#111'], ['#ffe14d', '#111'], ['#2f6bff', '#fff'], ['#fff', '#e0245e'], ['#e8e0cf', '#111']];
        let k = 0; return L.map((l, i) => { const chs = [...l], w = fs * 1.02, x0 = 150 - (chs.length * w) / 2, y = 40 + i * fs * 1.45;
          return chs.map((ch, j) => { if (ch === ' ') return ''; k++; const r = R0(k * 31 + 7), p = P[k % P.length], rot = (r() - .5) * 16; const x = x0 + j * w;
            return `<g transform="rotate(${rot} ${x + w / 2} ${y + fs / 2})"><rect x="${x + 1}" y="${y - 2}" width="${w - 2}" height="${fs * 1.2}" fill="${p[0]}" style="filter:drop-shadow(1px 2px 0 rgba(0,0,0,.25))"/><text x="${x + w / 2}" y="${y + fs * .92}" text-anchor="middle" font-family="${F[k % F.length]}" font-weight="800" font-size="${fs * .9}" fill="${p[1]}">${esc(ch)}</text></g>`; }).join(''); }).join(''); },
      frame: () => '', sfx: () => '',
    },
    lp: {
      ink: '#111', notChar: 1,
      bg: (W, H, c, id) => `<rect width="${W}" height="${H}" fill="#ff7a45"/>
        <g transform="translate(${W * .62} ${H * .66})"><circle r="${H * .3}" fill="#111"/>${[.27, .23, .19, .15].map((k) => `<circle r="${H * k}" fill="none" stroke="#333" stroke-width="1.5"/>`).join('')}<circle r="${H * .1}" fill="${c}"/><circle r="4" fill="#111"/><path d="M${-H * .2} ${-H * .18} A${H * .27} ${H * .27} 0 0 1 ${H * .05} ${-H * .26}" stroke="#fff" stroke-width="3" opacity=".25" fill="none"/></g>
        <rect x="${W * .06}" y="${H * .4}" width="${W * .5}" height="${W * .5}" fill="#fff3e0" style="filter:drop-shadow(4px 4px 0 rgba(0,0,0,.25))"/>
        <text x="${W * .1}" y="${H * .47}" font-family="monospace" font-weight="700" font-size="${H * .028}" fill="#111">SIDE A</text>${[0, 1, 2, 3, 4].map((i) => `<rect x="${W * .1}" y="${H * .5 + i * H * .035}" width="${W * (.3 - (i % 2) * .08)}" height="${H * .012}" fill="#111" opacity=".6"/>`).join('')}`,
      title: (L, c) => { const fs = fitFs(L, 36, 250); return L.map((l, i) => tt(22, 34 + fs + i * fs * 1.08, l, `font-family="'Black Han Sans'" font-size="${fs}" fill="#111"`)).join('') + `<text x="22" y="30" font-family="monospace" font-size="11" font-weight="700" fill="#111">♪ TRACK 01</text>`; },
      frame: () => '', sfx: () => '',
    },
    toon: {
      ink: '#111', inset: 1,
      bg: (W, H, c, id) => `<defs><linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3ff"/><stop offset="1" stop-color="#b8ecff"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#bg${id})"/>${rays(W / 2, H * .62, 24, 'none', '#fff').replace('<rect', '<rect opacity="0"').replace(/fill="#fff"/g, 'fill="#fff" opacity=".18"')}
        ${[[W * .18, H * .2, 1], [W * .82, H * .32, .8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 10 Q-44 -12 -22 -12 Q-18 -32 4 -26 Q20 -40 34 -20 Q52 -18 46 10Z" fill="#fff" stroke="#111" stroke-width="4"/></g>`).join('')}
        <path d="M0 ${H * .8} Q${W * .5} ${H * .7} ${W} ${H * .8} V${H} H0Z" fill="#5ad16b" stroke="#111" stroke-width="5"/>`,
      title: (L, c) => { const fs = fitFs(L, 40, 250); return `<g font-family="'Black Han Sans'" font-size="${fs}" text-anchor="middle">` + L.map((l, i) => { const y = 30 + fs + i * fs * 1.08; return tt(154, y + 5, l, `fill="#111" stroke="#111" stroke-width="7" stroke-linejoin="round"`) + tt(150, y, l, `fill="#ffe14d" stroke="#111" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`); }).join('') + '</g>'; },
      frame: (W, H) => `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="18" fill="none" stroke="#111" stroke-width="8"/>`,
      sfx: (s, x, y) => `<g transform="rotate(-10 ${x} ${y})">${burst(x, y - 10, 9, 24, 40, '#fff')}<text x="${x}" y="${y}" text-anchor="middle" font-family="'Black Han Sans'" font-size="${s.length > 3 ? 17 : 22}" fill="#ff3b5c" stroke="#111" stroke-width="1.5">${esc(s)}</text></g>`,
    },
    brit: {
      ink: '#2a2a2a', sfx: () => '',
      bg: (W, H, c, id, seed, M) => { const p = BRIT_PAL[M.pal || 'moor']; return `<rect width="${W}" height="${H}" fill="${p[0]}"/><circle cx="${W * .72}" cy="${H * .42}" r="${H * .13}" fill="${p[1]}"/>
        ${[0, 1, 2].map((i) => `<rect x="${W * (.12 + i * .22)}" y="${H * (.3 + (i % 2) * .05)}" width="${W * .16}" height="${H * .022}" rx="${H * .011}" fill="#fff" opacity=".8"/>`).join('')}
        <path d="M0 ${H * .62} Q${W * .3} ${H * .5} ${W * .6} ${H * .6} T${W} ${H * .56} V${H} H0Z" fill="${p[2]}"/>
        <path d="M0 ${H * .74} Q${W * .4} ${H * .64} ${W} ${H * .76} V${H} H0Z" fill="${p[3]}"/>
        ${[...Array(6)].map((_, i) => `<g transform="translate(${W * (.06 + i * .18)} ${H * (.7 - (i % 2) * .03)})"><rect x="-1.5" y="0" width="3" height="${H * .06}" fill="${p[4]}"/><ellipse cy="0" rx="${H * .025}" ry="${H * .045}" fill="${p[4]}"/></g>`).join('')}
        <rect y="${H * .88}" width="${W}" height="${H * .12}" fill="${p[4]}"/>`; },
      title: (L, c, id, M) => { const p = BRIT_PAL[M.pal || 'moor'], fs = fitFs(L, 30, 240), h = L.length * fs * 1.25 + 48;
        return `<rect x="0" y="0" width="300" height="${h + 18}" fill="${p[4]}"/><text x="150" y="30" text-anchor="middle" font-family="'Nanum Myeongjo', serif" font-size="11" letter-spacing="4" fill="${p[1]}">— A MIND TEST · No.${String(M.no || 1).padStart(2, '0')} —</text>` +
          L.map((l, i) => tt(150, 44 + fs + i * fs * 1.25, l, `text-anchor="middle" font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${fs}" fill="${p[0]}"`)).join('') + `<rect x="0" y="${h + 18}" width="300" height="5" fill="${p[1]}"/>`; },
      frame: (W, H, c, id, M) => `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="${BRIT_PAL[M.pal || 'moor'][0]}" stroke-width="14"/>`,
    },
    text: {
      ink: '#111', notChar: 1,
      bg: (W, H, c, id, seed, M, test, wide) => {
        const v = M.v || 'swiss', w = M.word || '?';
        if (v === 'swiss') return `<rect width="${W}" height="${H}" fill="#f2efe8"/><circle cx="${W * .74}" cy="${H * .58}" r="${H * .3}" fill="${c}"/>
          <g stroke="#111" stroke-width="1" opacity=".25">${[1, 2, 3, 4, 5].map((i) => `<line x1="${i * W / 6}" y1="0" x2="${i * W / 6}" y2="${H}"/>`).join('')}</g>
          <text x="${W * .06}" y="${H * .94}" font-family="'Black Han Sans'" font-size="${Math.min(H * .62, W * 1.6 / w.length)}" fill="#111" letter-spacing="-4">${esc(w)}</text>
          <rect x="${W * .06}" y="${H * (wide ? .08 : .36)}" width="${W * .1}" height="6" fill="${c}"/>`;
        if (v === 'word') return `<rect width="${W}" height="${H}" fill="${c}"/>${[...Array(9)].map((_, i) => `<text x="${(i % 2) * -40 - 10}" y="${i * H / 7.5 + 10}" font-family="'Black Han Sans'" font-size="${H / 6.5}" fill="none" stroke="#fff" stroke-width="2" opacity="${i === 4 ? 1 : .5}">${esc((w + ' ').repeat(10))}</text>`).join('')}
          <text x="${W / 2}" y="${H * .6}" text-anchor="middle" font-family="'Black Han Sans'" font-size="${H / 4.5}" fill="#fff" stroke="#111" stroke-width="5" paint-order="stroke">${esc(w)}</text>`;
        return `<rect width="${W}" height="${H}" fill="#fbf7ef"/><text x="${W * .04}" y="${H * (wide ? .55 : .66)}" font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${H * .42}" fill="${c}" opacity=".85">“</text>
          <foreignObject x="${W * .1}" y="${H * (wide ? .3 : .5)}" width="${W * .82}" height="${H * .36}"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:'Nanum Myeongjo',serif;font-weight:800;font-size:${wide ? 22 : 21}px;line-height:1.5;color:#222;word-break:keep-all">${esc(M.quote || '')}</div></foreignObject>
          <rect x="${W * .1}" y="${H * (wide ? .86 : .3)}" width="${W * .3}" height="3" fill="#111"/>`;
      },
      title: (L, c, id, M) => { const v = M.v || 'swiss', fs = fitFs(L, 30, 250);
        if (v === 'swiss') return `<text x="18" y="30" font-family="'Pretendard',sans-serif" font-size="11" font-weight="800" letter-spacing="2" fill="#111">${esc(M.kick || 'MIND TEST')}</text>` + L.map((l, i) => tt(18, 50 + fs + i * fs * 1.12, l, `font-family="'Black Han Sans'" font-size="${fs}" fill="#111"`)).join('');
        if (v === 'word') return `<rect x="0" y="0" width="300" height="${L.length * fs * 1.12 + 34}" fill="#111"/>` + L.map((l, i) => tt(150, 16 + fs + i * fs * 1.12, l, `text-anchor="middle" font-family="'Black Han Sans'" font-size="${fs}" fill="#fff"`)).join('');
        return `<text x="30" y="34" font-family="'Pretendard',sans-serif" font-size="11" font-weight="800" letter-spacing="2" fill="${c}">${esc(M.kick || 'MIND TEST')}</text>` + L.map((l, i) => tt(30, 62 + fs * .8 + i * fs * .9, l, `font-family="'Black Han Sans'" font-size="${fs * .8}" fill="#111"`)).join(''); },
      frame: () => '', sfx: () => '',
    },
    manga: {
      ink: '#1b1b1f', fx: 1, inset: 1,
      bg: (W, H, c, id, seed) => `<rect width="${W}" height="${H}" fill="#fff"/><rect y="${H * .35}" width="${W}" height="${H * .65}" fill="url(#tone${id})" opacity=".45"/>${focusLines(W / 2, H * .62, H * .3, seed)}`,
      title: (L, c) => { const fs = fitFs(L, 38, 250), th = L.length * fs * 1.1 + 22; return `<rect x="14" y="14" width="272" height="${th}" fill="${shade(c, .7)}" stroke="${INK}" stroke-width="4"/>` + L.map((l, i) => tt(150, 14 + 14 + fs * .9 + i * fs * 1.1, l, `text-anchor="middle" font-family="'Black Han Sans'" font-size="${fs}" fill="${INK}"`)).join(''); },
      frame: (W, H) => `<rect x="5" y="5" width="${W - 10}" height="${H - 10}" fill="none" stroke="${INK}" stroke-width="6"/>`,
    },
    neon: {
      ink: '#140a2a', filter: 'glow', glow: '#00e5ff', inset: 1,
      bg: (W, H, c, id) => `<defs><radialGradient id="rg${id}"><stop offset="0" stop-color="#ff2bd6" stop-opacity=".55"/><stop offset="1" stop-color="#ff2bd6" stop-opacity="0"/></radialGradient></defs>
        <rect width="${W}" height="${H}" fill="#0b0618"/>${[...Array(40)].map((_, i) => { const r = R0(i * 7 + 3); return `<circle cx="${r() * W}" cy="${r() * H * .6}" r="${r() * 1.6 + .3}" fill="#fff" opacity="${r() * .8}"/>`; }).join('')}
        <circle cx="${W / 2}" cy="${H * .55}" r="${H * .45}" fill="url(#rg${id})"/>${grid(W, H, H * .66, '#ff2bd6', .7)}
        <circle cx="${W / 2}" cy="${H * .56}" r="${H * .3}" fill="none" stroke="#00e5ff" stroke-width="3" filter="url(#tg${id})"/>`,
      title: (L, c, id) => { const fs = fitFs(L, 40, 260); return `<g filter="url(#tg${id})" font-family="'Black Han Sans'" font-size="${fs}" text-anchor="middle">` + L.map((l, i) => tt(150, 30 + fs + i * fs * 1.12, l, `fill="#fff" stroke="${i % 2 ? '#00e5ff' : '#ff2bd6'}" stroke-width="2.5" paint-order="stroke"`)).join('') + '</g>'; },
      frame: (W, H, c, id) => `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="14" fill="none" stroke="#ff2bd6" stroke-width="3" filter="url(#tg${id})"/>`,
      sfx: (s, x, y) => `<text x="${x}" y="${y}" transform="rotate(-10 ${x} ${y})" text-anchor="middle" font-family="'Black Han Sans'" font-size="28" fill="#fff35c" stroke="#ff2bd6" stroke-width="2" paint-order="stroke">${esc(s)}</text>`,
    },
    shoujo: {
      ink: '#6b3a5a', fx: 1,
      bg: (W, H, c, id) => `<defs><linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd1ea"/><stop offset=".55" stop-color="#f3d9ff"/><stop offset="1" stop-color="#cfe3ff"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#bg${id})"/>${[...Array(14)].map((_, i) => { const r = R0(i * 13 + 5); return `<circle cx="${r() * W}" cy="${r() * H}" r="${10 + r() * 34}" fill="#fff" opacity="${.2 + r() * .35}"/>`; }).join('')}
        ${[...Array(10)].map((_, i) => { const r = R0(i * 29 + 1), x = r() * W, y = r() * H, s = .5 + r() * .8; return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -16 Q2 -2 16 0 Q2 2 0 16 Q-2 2 -16 0 Q-2 -2 0 -16Z" fill="#fff"/>`; }).join('')}
        ${[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 1, 2].map((k) => `<circle cx="${(x ? -1 : 1) * (14 + k * 22)}" cy="${(y ? -1 : 1) * (30 - k * 8)}" r="${16 - k * 3}" fill="${['#ff8fb8', '#ffb3d1', '#ffd6e7'][k]}" stroke="#fff" stroke-width="3"/>`).join('')}</g>`).join('')}`,
      title: (L, c) => { const fs = fitFs(L, 40, 250); return `<g font-family="'Jua'" font-size="${fs}" text-anchor="middle">` + L.map((l, i) => tt(150, 34 + fs + i * fs * 1.1, l, `fill="#ff4f9a" stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`)).join('') + `</g><path d="M90 ${42 + L.length * fs * 1.1} Q150 ${56 + L.length * fs * 1.1} 210 ${42 + L.length * fs * 1.1}" stroke="#ff8fb8" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 9"/>`; },
      frame: (W, H) => `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="22" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="1 12" stroke-linecap="round"/>`,
      sfx: (s, x, y) => `<text x="${x}" y="${y}" transform="rotate(-8 ${x} ${y})" text-anchor="middle" font-family="'Gaegu'" font-weight="700" font-size="30" fill="#ff4f9a" stroke="#fff" stroke-width="6" paint-order="stroke">${esc(s)}</text>`,
    },
    retro: {
      ink: '#2b1630', inset: 1,
      bg: (W, H, c, id) => `<defs><linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b5e"/><stop offset=".5" stop-color="#e2489a"/><stop offset=".8" stop-color="#ff9e5e"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#bg${id})"/>${sun(W / 2, H * .5, H * .26, id, '#ffe66d', '#ff3c8e', '#e2489a')}
        <path d="M0 ${H * .74} ${[...Array(12)].map((_, i) => { const x = i * W / 11, h = 20 + ((i * 53) % 50); return `L${x} ${H * .74 - h} L${x + W / 22} ${H * .74 - h}`; }).join(' ')} L${W} ${H * .74} V${H} H0Z" fill="#1d1238" opacity=".85"/>
        <g opacity=".85">${['#ffe66d', '#ff9e5e', '#ff3c8e', '#36c5f0'].map((col, i) => `<rect x="${W - 60 + i * 12}" y="0" width="12" height="${H}" fill="${col}"/>`).join('')}</g>`,
      title: (L, c) => { const fs = fitFs(L, 40, 220); return `<g font-family="'Black Han Sans'" font-size="${fs}" transform="skewX(-10)">` + L.map((l, i) => { const y = 30 + fs + i * fs * 1.08; return tt(34 + 3, y + 4, l, `fill="#ff3c8e"`) + tt(34, y, l, `fill="#fff3c4" stroke="#2b1630" stroke-width="2"`); }).join('') + '</g>'; },
      frame: (W, H) => `<rect x="5" y="5" width="${W - 10}" height="${H - 10}" fill="none" stroke="#fff3c4" stroke-width="10"/>`,
      sfx: (s, x, y) => `<text x="${x + 40}" y="${y}" transform="rotate(-6 ${x} ${y}) skewX(-10)" text-anchor="middle" font-family="'Do Hyeon'" font-size="28" fill="#36c5f0" stroke="#2b1630" stroke-width="6" paint-order="stroke">${esc(s)}</text>`,
    },
    pop: {
      ink: '#000', inset: 1,
      bg: (W, H, c, id) => `<defs><pattern id="dot${id}" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.6" fill="#ff1f4b"/></pattern></defs>
        <rect width="${W}" height="${H}" fill="#ffe600"/><rect width="${W}" height="${H}" fill="url(#dot${id})" opacity=".5"/>
        ${burst(W / 2, H * .62, 14, H * .26, H * .4, '#fff')}${burst(W / 2, H * .62, 14, H * .22, H * .34, '#4dc6ff')}`,
      title: (L, c) => { const fs = fitFs(L, 36, 230), h = L.length * fs * 1.1 + 26; return `<path d="M22 18 H278 V${18 + h} H120 L84 ${18 + h + 26} L92 ${18 + h} H22Z" fill="#fff" stroke="#000" stroke-width="5" stroke-linejoin="round"/>` + L.map((l, i) => tt(150, 18 + 14 + fs * .9 + i * fs * 1.1, l, `text-anchor="middle" font-family="'Black Han Sans'" font-size="${fs}" fill="#000"`)).join(''); },
      frame: (W, H) => `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" fill="none" stroke="#000" stroke-width="8"/>`,
      sfx: (s, x, y) => `<g transform="rotate(-12 ${x} ${y})">${burst(x, y - 10, 10, 26, 44, '#ff1f4b')}<text x="${x}" y="${y}" text-anchor="middle" font-family="'Black Han Sans'" font-size="${s.length > 3 ? 18 : 24}" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">${esc(s)}</text></g>`,
    },
    sticker: {
      ink: '#22223b', filter: 'outline', lift: 54,
      bg: (W, H, c, id) => `<defs><pattern id="pt${id}" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><path d="M12 6 L14.5 11 L20 11.5 L16 15 L17 20.5 L12 17.5 L7 20.5 L8 15 L4 11.5 L9.5 11Z" fill="#fff"/><circle cx="34" cy="34" r="5" fill="#fff"/></pattern></defs>
        <rect width="${W}" height="${H}" fill="${c}"/><rect width="${W}" height="${H}" fill="url(#pt${id})" opacity=".28"/>`,
      titleBottom: 1,
      title: (L, c) => { const fs = fitFs(L, 34, 220), h = L.length * fs * 1.1 + 24, y0 = 400 - 22 - h; return `<g transform="rotate(-4 150 ${y0 + h / 2})"><rect x="30" y="${y0 + 6}" width="240" height="${h}" rx="18" fill="#22223b"/><rect x="30" y="${y0}" width="240" height="${h}" rx="18" fill="#fff" stroke="#22223b" stroke-width="4"/>` + L.map((l, i) => tt(150, y0 + 12 + fs * .9 + i * fs * 1.1, l, `text-anchor="middle" font-family="'Jua'" font-size="${fs}" fill="#22223b"`)).join('') + '</g>'; },
      frame: () => '',
      sfx: (s, x, y) => `<g transform="rotate(8 ${x + 120} ${y - 120})"><rect x="${x + 60}" y="${y - 150}" width="${s.length * 22 + 30}" height="44" rx="22" fill="#fff" stroke="#22223b" stroke-width="4"/><text x="${x + 75 + (s.length * 22) / 2}" y="${y - 119}" text-anchor="middle" font-family="'Jua'" font-size="24" fill="#22223b">${esc(s)}</text></g>`,
    },
    water: {
      ink: '#5b4636', filter: 'water', fx: 1,
      bg: (W, H, c, id) => `<defs><filter id="wb${id}"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="40"/><feGaussianBlur stdDeviation="6"/></filter>
        <filter id="pp${id}"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 .32  0 0 0 0 .2  0 0 0 .12 0"/></filter></defs>
        <rect width="${W}" height="${H}" fill="#fbf6ec"/><g filter="url(#wb${id})" opacity=".75"><circle cx="${W * .3}" cy="${H * .62}" r="${H * .24}" fill="${shade(c, .45)}"/><circle cx="${W * .74}" cy="${H * .48}" r="${H * .2}" fill="#a5d8ff"/><circle cx="${W * .6}" cy="${H * .84}" r="${H * .2}" fill="#ffd8a8"/></g>
        <rect width="${W}" height="${H}" filter="url(#pp${id})"/>`,
      title: (L, c) => { const fs = fitFs(L, 32, 240); return `<g font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${fs}" fill="#4a3a2c">` + L.map((l, i) => tt(28, 30 + fs + i * fs * 1.2, l)).join('') + `</g><line x1="28" y1="${44 + L.length * fs * 1.2}" x2="110" y2="${44 + L.length * fs * 1.2}" stroke="${shade(c, -.1)}" stroke-width="3"/><text x="28" y="${66 + L.length * fs * 1.2}" font-family="'Nanum Myeongjo', serif" font-size="12" fill="#8a7563">테스트 할래말래 · 수채 에디션</text>`; },
      frame: () => '',
      sfx: (s, x, y) => `<text x="${x + 150}" y="${y + 20}" text-anchor="middle" font-family="'Gaegu'" font-weight="700" font-size="26" fill="${INK}" opacity=".8">${esc(s)}</text>`,
    },
    noir: {
      ink: '#000', filter: 'gray',
      bg: (W, H, c, id) => `<defs><radialGradient id="sp${id}" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
        <rect width="${W}" height="${H}" fill="#0e0e10"/><path d="M${W * .2} 0 L${W * .8} 0 L${W} ${H} L0 ${H}Z" fill="url(#sp${id})"/>
        <g stroke="#fff" stroke-width="1.2" opacity=".22">${[...Array(46)].map((_, i) => { const r = R0(i * 11 + 9), x = r() * W * 1.2, y = r() * H; return `<line x1="${x}" y1="${y}" x2="${x - 10}" y2="${y + 30 + r() * 30}"/>`; }).join('')}</g>`,
      title: (L, c) => { const fs = fitFs(L, 40, 250); return `<rect x="24" y="${34 + L.length * fs * 1.1}" width="70" height="6" fill="#e03131"/>` + L.map((l, i) => tt(24, 26 + fs + i * fs * 1.1, l, `font-family="'Black Han Sans'" font-size="${fs}" fill="#f1f1f1"`)).join(''); },
      frame: (W, H) => `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#000" stroke-width="16"/>`,
      sfx: (s, x, y) => `<text x="${x + 150}" y="${y + 30}" text-anchor="middle" font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="22" fill="#e03131">${esc(s)}</text>`,
    },
    shonen: {
      ink: '#111', fx: 0, inset: 1,
      bg: (W, H, c, id) => `${rays(W / 2, H * .6, 36, '#ff3b1f', '#ffb800')}<circle cx="${W / 2}" cy="${H * .6}" r="${H * .2}" fill="#fff4c2" opacity=".7"/>
        <g stroke="#111" stroke-width="3" opacity=".75">${[...Array(16)].map((_, i) => `<line x1="${-20 + i * 22}" y1="${H}" x2="${-120 + i * 22}" y2="${H - 90 - (i * 37) % 60}"/>`).join('')}</g>`,
      title: (L, c) => { const fs = fitFs(L, 38, 240), h = L.length * fs * 1.08 + 24; return `<g transform="rotate(-5 150 ${20 + h / 2})"><path d="M2 14 H298 L286 ${14 + h} H-10Z" fill="#111"/>` + L.map((l, i) => tt(150, 14 + 14 + fs * .9 + i * fs * 1.08, l, `text-anchor="middle" font-family="'Black Han Sans'" font-size="${fs}" fill="#fff" stroke="#ff3b1f" stroke-width="1.5"`)).join('') + '</g>'; },
      frame: (W, H) => `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" fill="none" stroke="#111" stroke-width="8"/>`,
      sfx: (s, x, y) => `<text x="${x - 10}" y="${y + 20}" transform="rotate(-14 ${x} ${y})" text-anchor="middle" font-family="'Black Han Sans'" font-size="${s.length > 4 ? 30 : 40}" fill="#fff35c" stroke="#111" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${esc(s)}</text>`,
    },
    vapor: {
      ink: '#2a1b4a', inset: 1,
      bg: (W, H, c, id) => `<defs><linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ef3ff"/><stop offset=".6" stop-color="#ffb6e6"/><stop offset="1" stop-color="#c79bff"/></linearGradient>
        <pattern id="ck${id}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#2a1b4a"/><rect x="20" y="20" width="20" height="20" fill="#2a1b4a"/></pattern></defs>
        <rect width="${W}" height="${H}" fill="url(#bg${id})"/><g transform="translate(0 ${H * .72}) skewX(-20)"><rect x="-200" width="${W + 400}" height="${H}" fill="url(#ck${id})" opacity=".35"/></g>
        <g transform="translate(${W * .12} ${H * .3})"><rect width="${W * .76}" height="${H * .5}" fill="#e9e3f7" stroke="#2a1b4a" stroke-width="3"/><rect width="${W * .76}" height="20" fill="#7b5cff" stroke="#2a1b4a" stroke-width="3"/><text x="8" y="15" font-family="monospace" font-size="12" font-weight="700" fill="#fff">mind.exe</text>
        ${[0, 1, 2].map((i) => `<rect x="${W * .76 - 18 - i * 16}" y="4" width="12" height="12" fill="#e9e3f7" stroke="#2a1b4a" stroke-width="2"/>`).join('')}</g>`,
      title: (L, c, id) => { const fs = fitFs(L, 38, 250); return `<defs><linearGradient id="ch${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#b9c6ff"/><stop offset=".5" stop-color="#5b3fa8"/><stop offset="1" stop-color="#ffd0f0"/></linearGradient></defs><g font-family="'Black Han Sans'" font-size="${fs}" text-anchor="middle" transform="skewX(-8)">` + L.map((l, i) => tt(166, 26 + fs + i * fs * 1.08, l, `fill="url(#ch${id})" stroke="#2a1b4a" stroke-width="2.5" paint-order="stroke"`)).join('') + '</g>'; },
      frame: (W, H) => `<rect x="5" y="5" width="${W - 10}" height="${H - 10}" fill="none" stroke="#2a1b4a" stroke-width="4"/>`,
      sfx: (s, x, y) => `<text x="${x}" y="${y + 10}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="22" fill="#ff4fd8" stroke="#2a1b4a" stroke-width="5" paint-order="stroke">${esc(s)}</text>`,
    },
    ukiyo: {
      ink: '#1d2a44', filter: 'sepia', dx: -34,
      bg: (W, H, c, id) => `<defs><pattern id="wv${id}" width="40" height="20" patternUnits="userSpaceOnUse">${[18, 12, 6].map((r) => `<circle cx="20" cy="20" r="${r}" fill="none" stroke="#f3e6c9" stroke-width="2.5"/><circle cx="0" cy="10" r="${r}" fill="none" stroke="#f3e6c9" stroke-width="2.5"/><circle cx="40" cy="10" r="${r}" fill="none" stroke="#f3e6c9" stroke-width="2.5"/>`).join('')}</pattern></defs>
        <rect width="${W}" height="${H}" fill="#f1e2c0"/><circle cx="${W * .3}" cy="${H * .34}" r="${H * .2}" fill="#d9483b"/>
        <path d="M0 ${H * .68} Q${W * .25} ${H * .6} ${W * .5} ${H * .7} T${W} ${H * .66} V${H} H0Z" fill="#2c4a7a"/><path d="M0 ${H * .68} Q${W * .25} ${H * .6} ${W * .5} ${H * .7} T${W} ${H * .66} V${H} H0Z" fill="url(#wv${id})" opacity=".6"/>`,
      title: (L, c) => { const cols = L.map((l) => l.replace(/\s/g, '')), n = Math.max(...cols.map((l) => l.length)), fs = Math.min(34, Math.floor(330 / n)); return `<rect x="${300 - 22 - cols.length * (fs + 8)}" y="18" width="${cols.length * (fs + 8) + 8}" height="${n * fs * 1.05 + 20}" fill="#f8efd9" stroke="#1d2a44" stroke-width="2"/>` + cols.map((l, i) => [...l].map((ch, j) => tt(300 - 18 - fs / 2 - 4 - i * (fs + 8), 28 + fs * .9 + j * fs * 1.05, ch, `text-anchor="middle" font-family="'Nanum Myeongjo', serif" font-weight="800" font-size="${fs}" fill="#1d2a44"`)).join('')).join('') + `<rect x="${300 - 22 - cols.length * (fs + 8) - 26}" y="${28 + n * fs * 1.05 - 18}" width="22" height="22" fill="#d9483b"/><text x="${300 - 22 - cols.length * (fs + 8) - 15}" y="${28 + n * fs * 1.05 - 2}" text-anchor="middle" font-family="'Nanum Myeongjo'" font-weight="800" font-size="14" fill="#fff">心</text>`; },
      frame: (W, H) => `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="#1d2a44" stroke-width="4"/><rect x="13" y="13" width="${W - 26}" height="${H - 26}" fill="none" stroke="#1d2a44" stroke-width="1.5"/>`,
      sfx: () => '',
    },
  };

  function place(M, W, H, s, lift, dx, fid) {
    const f = fid ? ` filter="url(#${fid})"` : '';
    if (!M.two) return `<g${f}><g transform="translate(${(W - 200 * s) / 2 + dx} ${H - 200 * s - lift}) scale(${s})">${charOf(M)}</g></g>`;
    const s2 = s * .78, y = H - 200 * s2 - lift;
    return `<g${f}><g transform="translate(${W / 2 - 200 * s2 + 22 + dx} ${y}) scale(${s2})">${charOf(M)}</g><g transform="translate(${W / 2 - 22 + dx} ${y + 8}) scale(${s2})">${charOf(M.two, M.style)}</g></g>`;
  }
  function render(test, W, H, wide) {
    const M = MANGA[test.id], Th = THEMES[M.th] || THEMES.manga, c = test.color, id = test.id.replace(/\W/g, '') + (wide ? 'w' : 'c') + (++seq);
    setInk(Th.ink);
    const glowCol = Th.glow || '#00e5ff';
    const defs = `<defs><pattern id="tone${id}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.4" fill="${Th.ink}"/></pattern>${Th.filter ? FILTERS(id, Th.filter, glowCol) : ''}${FILTERS(id, 'textglow')}<pattern id="scan${id}" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000" opacity=".35"/></pattern><filter id="ds${id}" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".25"/></filter><clipPath id="cl${id}"><rect width="${W}" height="${H}"/></clipPath></defs>`;
    const s = wide ? 1.12 : 1.3, lift = wide ? 0 : (Th.lift || 0), dx = (wide ? 0 : (Th.dx || 0));
    const sx = wide ? W / 2 - 40 : 82, sy = wide ? 60 : 168;
    let out = defs + `<g clip-path="url(#cl${id})">` + Th.bg(W, H, c, id, test.id.length * 97 + 13, M, test, wide);
    if (Th.fx && M.fx && M.fx !== 'gloom') out += `<g transform="translate(${(W - 300) / 2} ${wide ? -30 : 100})">${FX[M.fx](c)}</g>`;
    if (M.fx === 'gloom' && M.th === 'manga') out += FX.gloom();
    if (!Th.notChar) {
      const fid = Th.filter ? 'f' + id : '';
      if (Th.cbox && !wide) { const b = Th.cbox; out += `<clipPath id="cb${id}"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}"/></clipPath><g clip-path="url(#cb${id})"><g transform="translate(${b.x} 0)">${place(M, b.w, b.y + b.h, b.w / 200 * (M.style === 'uk' ? 1.45 : M.two ? 1.05 : .95), 0, 0, fid)}</g></g>`; }
      else out += place(M, W, H, M.style === 'uk' ? s * 1.05 : s, lift, dx, fid);
    }
    out += '</g>';
    if (!wide) out += Th.title(titleLines(test), c, id, M);
    if (Th.inset && !M.two && M.style !== 'text') out += wide ? inset(test, W - 120, 24, 96, 96, id) : inset(test, 198, 280, 84, 84, id);
    if (M.sfx) out += (Th.sfx || ((t, x, y) => `<text x="${x}" y="${y}" text-anchor="middle" transform="rotate(-10 ${x} ${y})" font-family="'Black Han Sans'" font-size="${t.length > 4 ? 26 : 32}" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${esc(t)}</text>`))(M.sfx, sx, sy);
    out += Th.frame(W, H, c, id, M);
    setInk('#1b1b1f');
    return out;
  }
  window.mangaCover = (test) => `<svg class="cover-svg" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(test.title)}">${render(test, 300, 400)}</svg>`;
  window.mangaWide = (test) => `<svg class="thumb-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${render(test, 400, 260, true)}</svg>`;
  window.MANGA_THEMES = Object.keys(THEMES);

  // ---------- 테스트별 캐릭터 설정 ----------
  const boy = (o) => Object.assign({ boy: 1, hair: 'spiky', cloth: '#2f3557' }, o);
  window.MANGA = {
    bigfive: { th: 'vapor', hair: 'bob', hc: '#a77bf3', ec: '#5f3dc4', ex: 'smile', cloth: '#3f4a7a', sfx: '분석 중!', fx: 'sparkle' },
    attach: { th: 'shoujo', hair: 'long', hc: '#ff8fb8', ec: '#c2255c', ex: 'blush', cloth: '#5c7cfa', sfx: '두근…', fx: 'hearts', two: boy({ hc: '#343a40', ec: '#364fc7', ex: 'sleepy' }) },
    riasec: { th: 'pop', hair: 'pony', hc: '#ff9f43', ec: '#d9480f', ex: 'happy', cloth: '#2f9e44', sfx: '찾았다!', fx: 'stars' },
    animal: { th: 'sticker', hair: 'twin', hc: '#ffd45c', ec: '#e67700', ex: 'happy', cloth: '#ff8a4c', ears: 'cat', sfx: '냥?', fx: 'sparkle' },
    love: { th: 'retro', hair: 'long', hc: '#8a5a3c', ec: '#c2255c', ex: 'blush', cloth: '#f06595', sfx: '두근두근', fx: 'hearts', two: boy({ hc: '#ff9f43', ec: '#d9480f', ex: 'smile' }) },
    color: { th: 'pop', hair: 'bob', hc: '#ff5a4e', ec: '#1c7ed6', ex: 'happy', cloth: '#ffd43b', sfx: '반짝!', fx: 'stars' },
    office: boy({ th: 'manga', hc: '#343a40', ec: '#495057', ex: 'shock', sfx: '야근?!', fx: 'sweat' }),
    friend: { th: 'sticker', hair: 'pony', hc: '#ff9f43', ec: '#d9480f', ex: 'happy', cloth: '#20c997', sfx: '찐친!', fx: 'stars', two: { hair: 'bob', hc: '#4dabf7', ec: '#1864ab', ex: 'happy', cloth: '#ff8787' } },
    travel: { th: 'retro', hair: 'long', hc: '#4fc3f7', ec: '#1971c2', ex: 'happy', cloth: '#ffa94d', sfx: '출발!', fx: 'sparkle' },
    family: { th: 'water', hair: 'bob', hc: '#8a5a3c', ec: '#5c3d2e', ex: 'smile', cloth: '#ffa94d', sfx: '다녀왔어~', fx: 'flowers' },
    fandom: { th: 'neon', hair: 'twin', hc: '#c77dff', ec: '#862e9c', ex: 'blush', cloth: '#f783ac', sfx: '꺄아!', fx: 'hearts' },
    idol: { th: 'neon', hair: 'pony', hc: '#ff5fa2', ec: '#a61e4d', ex: 'happy', cloth: '#7048e8', sfx: '센터!', fx: 'stars' },
    drama: { th: 'noir', hair: 'long', hc: '#343a40', ec: '#364fc7', ex: 'cry', cloth: '#5c7cfa', sfx: '흑…', fx: 'flowers' },
    stress: boy({ th: 'shonen', hc: '#26b5a0', ec: '#087f5b', ex: 'angry', sfx: '으아악!', fx: 'gloom' }),
    money: { th: 'sticker', hair: 'bob', hc: '#20c997', ec: '#087f5b', ex: 'happy', cloth: '#fab005', sfx: '월급날!', fx: 'sparkle' },
    lovelang: { th: 'water', hair: 'long', hc: '#ff7aa2', ec: '#a61e4d', ex: 'blush', cloth: '#ffffff', accent: '#ff7aa2', sfx: '좋아해', fx: 'hearts' },
    hobby: { th: 'ukiyo', hair: 'pony', hc: '#51cf66', ec: '#2b8a3e', ex: 'smile', cloth: '#ffd43b', sfx: '힐링~', fx: 'flowers' },
    chat: { th: 'manga', hair: 'bob', hc: '#4dabf7', ec: '#1864ab', ex: 'shock', cloth: '#ff8787', sfx: '읽씹?!', fx: 'sweat' },
    triangle: { th: 'shoujo', hair: 'long', hc: '#ff5f7e', ec: '#a61e4d', ex: 'blush', cloth: '#ffd43b', sfx: '사랑일까?', fx: 'hearts', two: boy({ hc: '#343a40', ec: '#364fc7', ex: 'smile' }) },
    gottman: { th: 'shonen', hair: 'long', hc: '#ff3b5c', ec: '#a61e4d', ex: 'angry', cloth: '#5c7cfa', sfx: '쾅!', fx: 'bolt', two: boy({ hc: '#495057', ec: '#212529', ex: 'angry' }) },
    satir: { th: 'manga', hair: 'bob', hc: '#ff9f43', ec: '#d9480f', ex: 'shock', cloth: '#5c7cfa', sfx: '우리 집은…', fx: 'sweat' },
    hsp: { th: 'water', hair: 'long', hc: '#c9b2ff', ec: '#7048e8', ex: 'blush', cloth: '#ffffff', accent: '#9775fa', sfx: '사락…', fx: 'flowers' },
    chrono: boy({ th: 'ukiyo', hc: '#ff9f43', ec: '#d9480f', ex: 'sleepy', sfx: 'Zzz…', fx: 'stars' }),
    burnout: { th: 'noir', hair: 'long', hc: '#adb5bd', ec: '#495057', ex: 'sleepy', cloth: '#495057', sfx: '방전…', fx: 'gloom', sweat: 1 },
    mindset: { th: 'shonen', hair: 'pony', hc: '#4f7cff', ec: '#1c3faa', ex: 'fire', cloth: '#ff6b6b', sfx: '할 수 있어!', fx: 'stars' },
    money2: boy({ th: 'retro', hc: '#ffd45c', ec: '#e67700', ex: 'shock', sfx: '텅장…', fx: 'sweat' }),
    fanlevel: { th: 'vapor', hair: 'twin', hc: '#ff8fb8', ec: '#c2255c', ex: 'happy', cloth: '#9775fa', sfx: '최애다!!', fx: 'hearts' },
    music: { th: 'neon', hair: 'bob', hc: '#343a40', ec: '#d6336c', ex: 'happy', cloth: '#ff3b8b', sfx: '♪♬', fx: 'stars' },
    humor: boy({ th: 'pop', hc: '#ffb020', ec: '#e67700', ex: 'happy', sfx: 'ㅋㅋㅋ', fx: 'sparkle' }),
    empathy: { th: 'shoujo', hair: 'long', hc: '#2fc4b2', ec: '#087f5b', ex: 'cry', cloth: '#5c7cfa', sfx: '토닥토닥', fx: 'flowers', two: { hair: 'bob', hc: '#ff8fb8', ec: '#c2255c', ex: 'smile', cloth: '#ffd43b' } },
  };

  // ---- 그림체 배정 ----
  const SET = {
    // 일본 애니 (배경 모두 다름)
    attach: { th: 'shoujo' }, fandom: { th: 'neon' }, drama: { th: 'noir' }, chat: { th: 'manga' }, fanlevel: { th: 'vapor' },
    idol: { th: 'polaroid' }, empathy: { th: 'water' }, triangle: { th: 'tarot' }, stress: { th: 'glitch' }, animal: { th: 'ukiyo' },
    // 미국 카툰
    office: { style: 'us', th: 'toon', kind: 'kid', c: '#ffd7b5', cap: '#4f7cff', ex: 'shock', shirt: '#fff' },
    gottman: { style: 'us', th: 'shonen', kind: 'kid', c: '#ffd7b5', cap: '#e03131', ex: 'angry', shirt: '#fff', two: { style: 'us', kind: 'blob', c: '#a5e36b', ex: 'angry', shirt: '#ffd43b' } },
    humor: { style: 'us', th: 'pop', kind: 'blob', c: '#ffb020', ex: 'happy', shirt: '#4dc6ff', two: null },
    friend: { style: 'us', th: 'sticker', kind: 'cat', c: '#ff8a4c', ex: 'happy', shirt: '#fff', two: { style: 'us', kind: 'blob', c: '#7ad3ff', ex: 'happy', shirt: '#ffe14d' } },
    mindset: { style: 'us', th: 'retro', kind: 'cat', c: '#9b6cf0', ex: 'fire', shirt: '#ffe14d' },
    color: { style: 'us', th: 'holo', kind: 'blob', c: '#ff6fae', ex: 'happy', shirt: '#ffe14d', two: null },
    // 픽셀 게임
    money: { style: 'pixel', th: 'arcade', hc: '#ff7a1a', cloth: '#2fb344', two: null },
    // 영국 플랫 일러스트
    travel: { style: 'uk', th: 'brit', pal: 'sea', hat: 'beret', hatc: '#e2725b', coat: '#f2c14e', prop: 'case', hair: '#3b2a20', no: 3, two: null },
    family: { style: 'uk', th: 'papercut', hat: 'bun', coat: '#c8553d', prop: 'tea', hair: '#6d4c3d', two: { style: 'uk', hat: 'cap', hatc: '#5d6d7e', coat: '#3f6e86', prop: 'book', mous: 1, hair: '#8a8a8a' } },
    lovelang: { style: 'uk', th: 'riso', hat: 'bob', coat: '#d99b6c', prop: 'flower', hair: '#7d3c2a', two: { style: 'uk', hat: 'bowler', coat: '#3d2b28', prop: 'none', hair: '#3d2b28' } },
    hobby: { style: 'uk', th: 'sketch', hat: 'cap', hatc: '#a8c686', coat: '#e8b04a', prop: 'book', hair: '#5a3b2e', two: null },
    chrono: { style: 'uk', th: 'bauhaus', hat: 'bowler', coat: '#56656e', prop: 'clock', mous: 1, two: null },
    money2: { style: 'uk', th: 'news', hat: 'bowler', coat: '#3e5c47', prop: 'umbrella', two: null },
    satir: { style: 'uk', th: 'chalk', hat: 'bun', coat: '#9aa6ad', prop: 'tea', hair: '#2b3238', two: { style: 'uk', hat: 'cap', coat: '#56656e', prop: 'book', mous: 1 } },
    // 글자 포스터
    bigfive: { style: 'text', th: 'text', v: 'swiss', word: 'OCEAN', kick: 'BIG FIVE · 성격 5요인' },
    riasec: { style: 'text', th: 'text', v: 'word', word: 'RIASEC' },
    hsp: { style: 'text', th: 'text', v: 'quote', quote: '남들은 못 느끼는 작은 소리와 표정 변화가 하루 종일 마음에 남아요.', kick: 'HIGHLY SENSITIVE' },
    burnout: { style: 'text', th: 'battery' },
    love: { style: 'text', th: 'ransom' },
    music: { style: 'text', th: 'lp' },
  };
  Object.assign(MANGA, {
    mbti: { style: 'text', th: 'grid16' },
    kidanimal: { style: 'us', th: 'crayon', kind: 'dog', c: '#f4c27a', ex: 'happy', shirt: '#ff6b6b', sfx: '멍멍!', two: { style: 'us', kind: 'cat', c: '#ffd8a8', ex: 'happy', shirt: '#4dabf7' } },
    kidmagic: { th: 'storybook', hair: 'twin', hc: '#9775fa', ec: '#5f3dc4', ex: 'happy', cloth: '#3b2a55', accent: '#ffe066' },
    kidsnack: { style: 'us', th: 'candy', kind: 'blob', c: '#ffc9de', ex: 'happy', shirt: '#ffd43b', sfx: '냠냠!' },
    zombie: { th: 'horror', hair: 'spiky', boy: 1, hc: '#495057', ec: '#2b8a3e', ex: 'shock', cloth: '#5c940d', sfx: '끄아악…' },
    webtoon: { th: 'phone', hair: 'pony', hc: '#12b886', ec: '#087f5b', ex: 'blush', cloth: '#343a40', sfx: '다음 화?!' },
    resilience: { style: 'text', th: 'bounce' },
    selfesteem: { th: 'mirror', hair: 'bob', hc: '#e8590c', ec: '#a61e4d', ex: 'smile', cloth: '#ff8787' },
    weather: { style: 'uk', th: 'forecast', hat: 'bowler', coat: '#f2c14e', prop: 'umbrella', hair: '#3b2a20' },
  });
  Object.entries(SET).forEach(([k, v]) => { if (MANGA[k]) { if (v.two === null) delete MANGA[k].two; Object.assign(MANGA[k], v); if (v.two === null) delete MANGA[k].two; } });
})();
