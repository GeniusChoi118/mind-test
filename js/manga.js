// ==============================
//  일본 만화 스타일 표지 — 2등신 캐릭터 + 집중선 + 스크린톤 + 효과음
//  MANGA[id] = { hair, hc(머리색), ec(눈색), ex(표정), cloth, boy, ears, sfx(효과음), fx(연출), two(두 번째 인물) }
//  hair: long | bob | twin | pony | spiky     ex: smile | happy | blush | cry | angry | fire | sleepy | shock
//  fx: hearts | sparkle | sweat | flowers | gloom | stars | bolt
// ==============================
(function () {
  const INK = '#1b1b1f', SKIN = '#fff1e6', SKIN2 = '#f7d9c6';
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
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
  const MOUTH = {
    smile: `<path d="M93 127 Q100 135 107 127" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M88 125 Q100 143 112 125Z" fill="#c0392b" ${st}/><path d="M93 135 Q100 140 107 135" fill="#ff8a8a"/>`,
    blush: `<ellipse cx="100" cy="130" rx="4" ry="3.5" fill="#c0392b" ${st}/>`,
    cry: `<path d="M88 134 Q94 126 100 132 Q106 138 112 130" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    angry: `<path d="M86 126 Q100 146 114 126Z" fill="#c0392b" ${st}/><rect x="90" y="126" width="20" height="5" fill="#fff"/>`,
    fire: `<path d="M90 128 Q100 136 110 126" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    sleepy: `<ellipse cx="100" cy="131" rx="3.5" ry="4.5" fill="#c0392b" ${st}/>`,
    shock: `<ellipse cx="100" cy="133" rx="7" ry="9" fill="#c0392b" ${st}/>`,
  };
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
      ${MOUTH[ex] || MOUTH.smile}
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

  // ---------- 세로 표지 300x400 ----------
  window.mangaCover = function (test) {
    const M = MANGA[test.id], id = test.id.replace(/\W/g, '') + (++seq);
    const L = titleLines(test), max = Math.max(...L.map((l) => l.length));
    const fs = Math.min(38, Math.floor(250 / max)), lh = fs * 1.1, th = L.length * lh + 24;
    const py = 14 + th + 6, ph = 386 - py;
    const two = !!M.two;
    const chars = two
      ? `<g transform="translate(-14 ${386 - 200 * 1.02}) scale(1.02)">${charG(M)}</g><g transform="translate(110 ${386 - 200 * 1.02 + 10}) scale(1.02)">${charG(M.two)}</g>`
      : `<g transform="translate(12 ${386 - 200 * 1.3}) scale(1.3)">${charG(M)}</g>`;
    return `<svg class="cover-svg" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(test.title)}">
      <defs><clipPath id="cp${id}"><rect x="14" y="${py}" width="272" height="${ph}"/></clipPath>
        <pattern id="tone${id}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.4" fill="${INK}"/></pattern>
        <linearGradient id="fade${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
        <mask id="mk${id}"><rect x="14" y="${py}" width="272" height="${ph}" fill="url(#fade${id})"/></mask></defs>
      <rect width="300" height="400" fill="#fff"/>
      <rect x="14" y="14" width="272" height="${th}" fill="${shade(test.color, .7)}" stroke="${INK}" stroke-width="4"/>
      ${L.map((l, i) => `<text x="150" y="${14 + 16 + fs * .9 + i * lh}" text-anchor="middle" font-family="'Black Han Sans', sans-serif" font-size="${fs}" fill="${INK}">${esc(l)}</text>`).join('')}
      <g clip-path="url(#cp${id})">
        <rect x="14" y="${py}" width="272" height="${ph}" fill="#fff"/>
        <rect x="14" y="${py}" width="272" height="${ph}" fill="url(#tone${id})" mask="url(#mk${id})" opacity=".55"/>
        ${M.fx === 'gloom' ? `<g transform="translate(0 ${py})">${FX.gloom()}</g>` : focusLines(150, py + ph * .5, 118, test.id.length * 97 + 13, 300, 400)}
        <g transform="translate(0 ${py - 40})">${M.fx && M.fx !== 'gloom' ? FX[M.fx](test.color) : ''}</g>
        ${chars}
        ${two && M.fx === 'bolt' ? `<g transform="translate(0 ${py - 20})">${FX.bolt()}</g>` : ''}
      </g>
      <rect x="14" y="${py}" width="272" height="${ph}" fill="none" stroke="${INK}" stroke-width="4"/>
      ${two ? '' : inset(test, 198, py + ph - 108, 84, 84, id)}
      ${M.sfx ? `<text x="${two ? 150 : 82}" y="${py + 44}" text-anchor="middle" transform="rotate(-10 ${two ? 150 : 82} ${py + 44})" font-family="'Black Han Sans', sans-serif" font-size="${M.sfx.length > 4 ? 26 : 32}" fill="${test.color}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${esc(M.sfx)}</text>` : ''}
    </svg>`;
  };

  // ---------- 가로 배너 400x260 ----------
  window.mangaWide = function (test) {
    const M = MANGA[test.id], id = test.id.replace(/\W/g, '') + 'w' + (++seq);
    const chars = M.two
      ? `<g transform="translate(20 60) scale(1)">${charG(M)}</g><g transform="translate(150 66) scale(1)">${charG(M.two)}</g>`
      : `<g transform="translate(40 30) scale(1.15)">${charG(M)}</g>`;
    return `<svg class="thumb-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><pattern id="tone${id}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.4" fill="${INK}"/></pattern><clipPath id="cw${id}"><rect x="8" y="8" width="384" height="244"/></clipPath></defs>
      <rect width="400" height="260" fill="${shade(test.color, .75)}"/>
      <g clip-path="url(#cw${id})"><rect x="8" y="8" width="384" height="244" fill="#fff"/>
        ${M.fx === 'gloom' ? FX.gloom() : focusLines(M.two ? 180 : 155, 140, 105, test.id.length * 71 + 5, 400, 260)}
        <rect x="8" y="190" width="384" height="62" fill="url(#tone${id})" opacity=".3"/>
        ${M.fx && M.fx !== 'gloom' ? FX[M.fx](test.color) : ''}${chars}</g>
      <rect x="8" y="8" width="384" height="244" fill="none" stroke="${INK}" stroke-width="5"/>
      ${M.two ? '' : inset(test, 268, 30, 108, 108, id)}
      ${M.sfx ? `<text x="${M.two ? 330 : 320}" y="${M.two ? 70 : 214}" text-anchor="middle" transform="rotate(-8 320 200)" font-family="'Black Han Sans', sans-serif" font-size="34" fill="${test.color}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${esc(M.sfx)}</text>` : ''}
    </svg>`;
  };

  // ---------- 테스트별 캐릭터 설정 ----------
  const boy = (o) => Object.assign({ boy: 1, hair: 'spiky', cloth: '#2f3557' }, o);
  window.MANGA = {
    bigfive: { hair: 'bob', hc: '#a77bf3', ec: '#5f3dc4', ex: 'smile', cloth: '#3f4a7a', sfx: '분석 중!', fx: 'sparkle' },
    attach: { hair: 'long', hc: '#ff8fb8', ec: '#c2255c', ex: 'blush', cloth: '#5c7cfa', sfx: '두근…', fx: 'hearts', two: boy({ hc: '#343a40', ec: '#364fc7', ex: 'sleepy' }) },
    riasec: { hair: 'pony', hc: '#ff9f43', ec: '#d9480f', ex: 'happy', cloth: '#2f9e44', sfx: '찾았다!', fx: 'stars' },
    animal: { hair: 'twin', hc: '#ffd45c', ec: '#e67700', ex: 'happy', cloth: '#ff8a4c', ears: 'cat', sfx: '냥?', fx: 'sparkle' },
    love: { hair: 'long', hc: '#8a5a3c', ec: '#c2255c', ex: 'blush', cloth: '#f06595', sfx: '두근두근', fx: 'hearts', two: boy({ hc: '#ff9f43', ec: '#d9480f', ex: 'smile' }) },
    color: { hair: 'bob', hc: '#ff5a4e', ec: '#1c7ed6', ex: 'happy', cloth: '#ffd43b', sfx: '반짝!', fx: 'stars' },
    office: boy({ hc: '#343a40', ec: '#495057', ex: 'shock', sfx: '야근?!', fx: 'sweat' }),
    friend: { hair: 'pony', hc: '#ff9f43', ec: '#d9480f', ex: 'happy', cloth: '#20c997', sfx: '찐친!', fx: 'stars', two: { hair: 'bob', hc: '#4dabf7', ec: '#1864ab', ex: 'happy', cloth: '#ff8787' } },
    travel: { hair: 'long', hc: '#4fc3f7', ec: '#1971c2', ex: 'happy', cloth: '#ffa94d', sfx: '출발!', fx: 'sparkle' },
    family: { hair: 'bob', hc: '#8a5a3c', ec: '#5c3d2e', ex: 'smile', cloth: '#ffa94d', sfx: '다녀왔어~', fx: 'flowers' },
    fandom: { hair: 'twin', hc: '#c77dff', ec: '#862e9c', ex: 'blush', cloth: '#f783ac', sfx: '꺄아!', fx: 'hearts' },
    idol: { hair: 'pony', hc: '#ff5fa2', ec: '#a61e4d', ex: 'happy', cloth: '#7048e8', sfx: '센터!', fx: 'stars' },
    drama: { hair: 'long', hc: '#343a40', ec: '#364fc7', ex: 'cry', cloth: '#5c7cfa', sfx: '흑…', fx: 'flowers' },
    stress: boy({ hc: '#26b5a0', ec: '#087f5b', ex: 'angry', sfx: '으아악!', fx: 'gloom' }),
    money: { hair: 'bob', hc: '#20c997', ec: '#087f5b', ex: 'happy', cloth: '#fab005', sfx: '월급날!', fx: 'sparkle' },
    lovelang: { hair: 'long', hc: '#ff7aa2', ec: '#a61e4d', ex: 'blush', cloth: '#ffffff', accent: '#ff7aa2', sfx: '좋아해', fx: 'hearts' },
    hobby: { hair: 'pony', hc: '#51cf66', ec: '#2b8a3e', ex: 'smile', cloth: '#ffd43b', sfx: '힐링~', fx: 'flowers' },
    chat: { hair: 'bob', hc: '#4dabf7', ec: '#1864ab', ex: 'shock', cloth: '#ff8787', sfx: '읽씹?!', fx: 'sweat' },
    triangle: { hair: 'long', hc: '#ff5f7e', ec: '#a61e4d', ex: 'blush', cloth: '#ffd43b', sfx: '사랑일까?', fx: 'hearts', two: boy({ hc: '#343a40', ec: '#364fc7', ex: 'smile' }) },
    gottman: { hair: 'long', hc: '#ff3b5c', ec: '#a61e4d', ex: 'angry', cloth: '#5c7cfa', sfx: '쾅!', fx: 'bolt', two: boy({ hc: '#495057', ec: '#212529', ex: 'angry' }) },
    satir: { hair: 'bob', hc: '#ff9f43', ec: '#d9480f', ex: 'shock', cloth: '#5c7cfa', sfx: '우리 집은…', fx: 'sweat' },
    hsp: { hair: 'long', hc: '#c9b2ff', ec: '#7048e8', ex: 'blush', cloth: '#ffffff', accent: '#9775fa', sfx: '사락…', fx: 'flowers' },
    chrono: boy({ hc: '#ff9f43', ec: '#d9480f', ex: 'sleepy', sfx: 'Zzz…', fx: 'stars' }),
    burnout: { hair: 'long', hc: '#adb5bd', ec: '#495057', ex: 'sleepy', cloth: '#495057', sfx: '방전…', fx: 'gloom', sweat: 1 },
    mindset: { hair: 'pony', hc: '#4f7cff', ec: '#1c3faa', ex: 'fire', cloth: '#ff6b6b', sfx: '할 수 있어!', fx: 'stars' },
    money2: boy({ hc: '#ffd45c', ec: '#e67700', ex: 'shock', sfx: '텅장…', fx: 'sweat' }),
    fanlevel: { hair: 'twin', hc: '#ff8fb8', ec: '#c2255c', ex: 'happy', cloth: '#9775fa', sfx: '최애다!!', fx: 'hearts' },
    music: { hair: 'bob', hc: '#343a40', ec: '#d6336c', ex: 'happy', cloth: '#ff3b8b', sfx: '♪♬', fx: 'stars' },
    humor: boy({ hc: '#ffb020', ec: '#e67700', ex: 'happy', sfx: 'ㅋㅋㅋ', fx: 'sparkle' }),
    empathy: { hair: 'long', hc: '#2fc4b2', ec: '#087f5b', ex: 'cry', cloth: '#5c7cfa', sfx: '토닥토닥', fx: 'flowers', two: { hair: 'bob', hc: '#ff8fb8', ec: '#c2255c', ex: 'smile', cloth: '#ffd43b' } },
  };
})();
