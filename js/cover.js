// ==============================
//  세로형 포스터 썸네일 (300x400) — 테스트마다 다른 스타일
//  test.style: bubble | neon | gradient | comic | paper | retro | night | gauge | split | sticker
//  test.ct: ['첫 줄', '둘째 줄'] (표지 제목, 없으면 자동)   test.sym: gradient 스타일의 큰 기호
// ==============================
(function () {
  const STYLES = ['bubble', 'neon', 'gradient', 'comic', 'paper', 'retro', 'night', 'sticker']; // gauge·split 은 직접 지정할 때만
  const F = {
    bold: "'Black Han Sans', 'Pretendard Variable', sans-serif",
    round: "'Jua', 'Pretendard Variable', sans-serif",
    hand: "'Gaegu', 'Pretendard Variable', sans-serif",
    clean: "'Do Hyeon', 'Pretendard Variable', sans-serif",
    serif: "'Nanum Myeongjo', serif",
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

  function lines(t) {
    if (t.ct) return t.ct;
    const s = t.title.trim();
    if (s.length <= 8) return [s];
    const w = s.split(' ');
    let best = [s], bm = 99;
    for (let i = 1; i < w.length; i++) {
      const a = w.slice(0, i).join(' '), b = w.slice(i).join(' ');
      const m = Math.max(a.length, b.length);
      if (m < bm) { bm = m; best = [a, b]; }
    }
    return best;
  }
  function title(t, o) {
    const L = lines(t);
    const max = Math.max(...L.map((l) => l.length));
    const fs = Math.min(o.max || 44, Math.floor((o.w || 260) / max));
    const lh = fs * 1.12;
    return L.map((l, i) => `<text x="${o.x || 150}" y="${o.y + i * lh}" text-anchor="${o.anchor || 'middle'}" font-family="${o.f}" font-size="${fs}" fill="${o.fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 8}" stroke-linejoin="round" paint-order="stroke"` : ''}${o.extra || ''}>${esc(l)}</text>`).join('') + `<!--h:${L.length * lh}-->`;
  }
  const hOf = (s) => +(/<!--h:([\d.]+)-->/.exec(s) || [0, 0])[1];
  const pick = (t) => { const v = Object.values(t.results); const f = t.coverKey && t.results[t.coverKey]; return f ? [f].concat(v.filter((x) => x !== f)) : v; };
  const mg = (r, x, y, s, extra) => `<g transform="translate(${x} ${y}) scale(${s})">${mascotG(r.color, Object.assign({}, r.look, extra || {}))}</g>`;
  const sub = (t, y, fill, bg) => `<g transform="translate(150 ${y})"><rect x="-${t.length * 6.2 + 14}" y="-15" width="${t.length * 12.4 + 28}" height="26" rx="13" fill="${bg}"/><text y="4" text-anchor="middle" font-family="${F.clean}" font-size="14" fill="${fill}">${esc(t)}</text></g>`;
  const SYM = {
    hash: '<path d="M-40 -70h22l-6 40h30l6-40h22l-6 40h28v22h-31l-5 32h28v22h-31l-6 40h-22l6-40h-30l-6 40h-22l6-40h-28v-22h31l5-32h-28v-22h31z M-5 -8l-5 32h30l5-32z" fill="#fff"/>',
    heart: '<path d="M0 60 C-90 0 -70 -80 -20 -70 C-5 -66 0 -55 0 -50 C0 -55 5 -66 20 -70 C70 -80 90 0 0 60Z" fill="#fff"/>',
    percent: '<g fill="#fff"><circle cx="-38" cy="-40" r="24"/><circle cx="38" cy="40" r="24"/><rect x="-10" y="-80" width="20" height="160" rx="10" transform="rotate(35)"/></g>',
    bolt: '<path d="M10 -80 L-40 10 L-5 10 L-15 80 L40 -15 L5 -15Z" fill="#fff"/>',
    moon: '<path d="M20 -70 A70 70 0 1 0 60 40 A56 56 0 1 1 20 -70Z" fill="#fff"/>',
    note: '<g fill="#fff"><rect x="10" y="-70" width="12" height="110" rx="4"/><path d="M22 -70 Q60 -50 52 -10 Q44 -40 22 -40Z"/><ellipse cx="-4" cy="44" rx="30" ry="22"/></g>',
    tri: '<path d="M0 -75 L72 55 L-72 55Z" fill="none" stroke="#fff" stroke-width="16" stroke-linejoin="round"/>',
    sun: '<g fill="#fff"><circle r="38"/>' + [...Array(10)].map((_, i) => `<rect x="-6" y="-80" width="12" height="26" rx="6" transform="rotate(${i * 36})"/>`).join('') + '</g>',
    brain: '<path d="M-10 -60 C-50 -64 -70 -30 -60 -8 C-80 10 -66 46 -36 46 C-30 64 -4 64 -2 50 L-2 -58 Z M10 -60 C50 -64 70 -30 60 -8 C80 10 66 46 36 46 C30 64 4 64 2 50 L2 -58Z" fill="#fff"/>',
    flame: '<path d="M0 -80 Q60 -20 44 30 Q36 70 0 70 Q-44 70 -46 28 Q-48 -8 -18 -30 Q-20 0 0 4 Q-10 -40 0 -80Z" fill="#fff"/>',
  };

  const S = {
    bubble(t, id) {
      const r = pick(t);
      const ttl = title(t, { y: 72, f: F.round, fill: shade(t.color, -0.25), stroke: '#fff', sw: 10, max: 46 });
      return `<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(t.color, .8)}"/><stop offset="1" stop-color="${shade(t.color, .55)}"/></linearGradient></defs>
        <rect width="300" height="400" fill="url(#g${id})"/>
        ${[[30, 150, 1], [262, 120, .8], [250, 250, 1.2], [40, 300, .7]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6 C0 -2 10 -4 12 3 C14 -4 24 -2 24 6 C24 14 12 22 12 22 C12 22 0 14 0 6Z" fill="#fff" opacity=".7"/>`).join('')}
        ${ttl}${t.cs ? sub(t.cs, 72 + hOf(ttl), '#fff', shade(t.color, -0.2)) : ''}
        ${mg(r[0], 40, 170, 1.1)}`;
    },
    neon(t, id) {
      const r = pick(t);
      const glow = `<filter id="n${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
      const ttl = title(t, { y: 70, f: F.bold, fill: '#ff3b5c', max: 42, extra: ` filter="url(#n${id})"` });
      return `<defs>${glow}</defs><rect width="300" height="400" fill="#0c0c10"/>
        <g stroke="#fff" opacity=".06">${[...Array(12)].map((_, i) => `<line x1="0" y1="${i * 36}" x2="300" y2="${i * 36}"/>`).join('')}</g>
        ${ttl}
        ${t.cs ? `<text x="150" y="${78 + hOf(ttl)}" text-anchor="middle" font-family="${F.clean}" font-size="15" fill="#fff" text-decoration="underline">${esc(t.cs)}</text>` : ''}
        ${mg(r[0], 50, 180, 1.0, { sketch: true })}`;
    },
    gradient(t, id) {
      const g = t.grad || [shade(t.color, -0.05), shade(t.color, .35), '#ffe36e'];
      const ttl = title(t, { y: 76, f: F.clean, fill: '#fff', max: 42 });
      return `<defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">${g.map((c, i) => `<stop offset="${i / (g.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>
        <rect width="300" height="400" fill="url(#g${id})"/>
        ${ttl}
        <g transform="translate(150 ${150 + hOf(ttl) / 2 + 90})" opacity=".95">${SYM[t.sym] || SYM.hash}</g>`;
    },
    comic(t, id) {
      const r = pick(t);
      const ttl = title(t, { y: 92, f: F.bold, fill: '#17171c', max: 38, w: 220, extra: '' });
      const shadow = ttl.replace(/fill="#17171c"/g, 'fill="#ff4d4d"').replace(/x="150"/g, 'x="153"').replace(/y="([\d.]+)"/g, (m, y) => `y="${+y + 3}"`);
      const burst = [...Array(16)].map((_, i) => { const a = i * Math.PI / 8, R = i % 2 ? 98 : 124; return `${150 + Math.cos(a) * R * 1.2},${100 + Math.sin(a) * R * .62}`; }).join(' ');
      return `<defs><pattern id="d${id}" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.6" fill="#f2b705"/></pattern></defs>
        <rect width="300" height="400" fill="#ffe14d"/><rect width="300" height="400" fill="url(#d${id})"/>
        <polygon points="${burst}" fill="#fff" stroke="#17171c" stroke-width="3"/>
        ${shadow}${ttl}
        ${mg(r[0], 20, 200, .9)}${r[1] ? mg(r[1], 160, 220, .7) : ''}`;
    },
    paper(t, id) {
      const r = pick(t);
      const ttl = title(t, { y: 64, f: F.hand, fill: '#3a2f25', max: 44, extra: ' font-weight="700"' });
      const py = 64 + hOf(ttl);
      return `<rect width="300" height="400" fill="#f4ecdc"/>
        <g stroke="#e3d6bd">${[...Array(14)].map((_, i) => `<line x1="0" y1="${i * 30 + 10}" x2="300" y2="${i * 30 + 10}"/>`).join('')}</g>
        ${ttl}
        <g transform="translate(150 ${py + 120}) rotate(-4)">
          <rect x="-98" y="-104" width="196" height="222" fill="#000" opacity=".12" transform="translate(4 6)"/>
          <rect x="-98" y="-104" width="196" height="222" fill="#fff"/>
          <rect x="-86" y="-92" width="172" height="164" fill="${shade(t.color, .6)}"/>
          ${mg(r[0], -70, -88, .7)}
          <text y="100" text-anchor="middle" font-family="${F.hand}" font-size="18" font-weight="700" fill="#6b5a48">${esc(t.cs || '나는 누구일까?')}</text>
        </g>
        <rect x="112" y="${py + 6}" width="76" height="22" fill="${shade(t.color, .3)}" opacity=".75" transform="rotate(-6 150 ${py + 16})"/>`;
    },
    retro(t, id) {
      const r = pick(t);
      const rays = [...Array(18)].map((_, i) => { const a1 = Math.PI + i * Math.PI / 18, a2 = a1 + Math.PI / 36; return `<path d="M150 330 L${150 + Math.cos(a1) * 420} ${330 + Math.sin(a1) * 420} L${150 + Math.cos(a2) * 420} ${330 + Math.sin(a2) * 420}Z" fill="${shade(t.color, .25)}"/>`; }).join('');
      const ttl = title(t, { y: 70, f: F.bold, fill: '#fff6e0', stroke: '#2a2030', sw: 9, max: 42 });
      return `<rect width="300" height="400" fill="${t.color}"/>${rays}
        <rect y="330" width="300" height="70" fill="#2a2030"/>
        ${ttl}${mg(r[0], 60, 170, .95)}`;
    },
    night(t, id) {
      const r = pick(t);
      const h = hash(t.id);
      const stars = [...Array(26)].map((_, i) => `<circle cx="${(h * (i + 3) * 37) % 300}" cy="${(h * (i + 7) * 53) % 260}" r="${i % 4 ? 1.2 : 2.2}" fill="#fff" opacity="${.4 + (i % 3) * .2}"/>`).join('');
      const ttl = title(t, { y: 74, f: F.serif, fill: '#fff', max: 38, extra: ' font-weight="800"' });
      return `<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a3c"/><stop offset="1" stop-color="${shade(t.color, -0.45)}"/></linearGradient>
        <radialGradient id="r${id}"><stop offset="0" stop-color="${t.color}" stop-opacity=".55"/><stop offset="1" stop-color="${t.color}" stop-opacity="0"/></radialGradient></defs>
        <rect width="300" height="400" fill="url(#g${id})"/>${stars}
        <circle cx="236" cy="58" r="24" fill="#ffe7a3"/><circle cx="246" cy="52" r="22" fill="#141a3c"/>
        ${ttl}
        <circle cx="150" cy="290" r="120" fill="url(#r${id})"/>${mg(r[0], 60, 200, .9)}`;
    },
    gauge(t, id) {
      const ttl = title(t, { y: 70, f: F.clean, fill: '#17171c', max: 40 });
      const cy = 270, R = 100;
      const seg = ['#3dbb7d', '#ffc531', '#ff9f43', '#ff5a4e'].map((c, i) => { const a1 = Math.PI + i * Math.PI / 4, a2 = a1 + Math.PI / 4 - .04; return `<path d="M${150 + Math.cos(a1) * R} ${cy + Math.sin(a1) * R} A${R} ${R} 0 0 1 ${150 + Math.cos(a2) * R} ${cy + Math.sin(a2) * R}" stroke="${c}" stroke-width="26" fill="none"/>`; }).join('');
      const na = Math.PI + Math.PI * .78;
      return `<rect width="300" height="400" fill="${shade(t.color, .82)}"/>
        <circle cx="270" cy="30" r="70" fill="${shade(t.color, .55)}"/>
        ${ttl}${seg}
        <line x1="150" y1="${cy}" x2="${150 + Math.cos(na) * 84}" y2="${cy + Math.sin(na) * 84}" stroke="#17171c" stroke-width="7" stroke-linecap="round"/>
        <circle cx="150" cy="${cy}" r="12" fill="#17171c"/>
        <text x="150" y="${cy + 70}" text-anchor="middle" font-family="${F.bold}" font-size="52" fill="${shade(t.color, -0.3)}">??%</text>`;
    },
    split(t, id) {
      const r = pick(t);
      const c2 = r[1] ? r[1].color : shade(t.color, -0.3);
      const ttl = title(t, { y: 66, f: F.bold, fill: '#fff', stroke: '#17171c', sw: 8, max: 40 });
      return `<rect width="300" height="400" fill="${shade(r[0].color, .15)}"/><path d="M300 120 L300 400 L0 400 L0 330Z" fill="${shade(c2, .15)}"/>
        ${ttl}
        ${mg(r[0], 6, 170, .72)}${r[1] ? mg(r[1], 150, 236, .72) : ''}
        <circle cx="150" cy="268" r="24" fill="#17171c"/><text x="150" y="277" text-anchor="middle" font-family="${F.bold}" font-size="22" fill="#fff">VS</text>`;
    },
    sticker(t, id) {
      const r = pick(t);
      const ttl = title(t, { y: 70, f: F.round, fill: '#17171c', max: 42 });
      const hl = hOf(ttl);
      return `<defs><pattern id="p${id}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${shade(t.color, .6)}"/></pattern></defs>
        <rect width="300" height="400" fill="#fff"/><rect width="300" height="400" fill="url(#p${id})"/>
        <rect x="30" y="${44 + hl * .3}" width="240" height="${hl * .55}" fill="${shade(t.color, .45)}" opacity=".8" rx="4"/>
        ${ttl}
        ${r.slice(0, 4).map((x, i) => { const P = [[30, 150, -8], [160, 160, 6], [40, 270, 5], [170, 280, -6]][i]; return `<g transform="translate(${P[0] + 50} ${P[1] + 50}) rotate(${P[2]})"><circle r="56" fill="#fff" stroke="${shade(x.color, .4)}" stroke-width="3"/><g transform="translate(-46 -48) scale(.46)">${mascotG(x.color, x.look)}</g></g>`; }).join('')}`;
    },
    dialectmap(t, id) {
      const rk = t.id.replace('dialect-', '');
      const hi = t.color, lo = '#c5c9d8', bg = shade(t.color, 0.9), dark = shade(t.color, -0.3);
      // 한반도 외곽선 (남한 단순화)
      const outer = `M 95,48 L 218,48 L 243,90 L 250,135 L 245,170 L 240,210 L 215,265 L 190,280 L 158,282 L 112,282 L 84,260 L 58,210 L 60,170 L 65,105 Z`;
      const P = {
        sl: `M 95,48 L 218,48 L 243,90 L 65,105 Z`,
        cc: `M 65,105 L 243,90 L 250,135 L 245,170 L 60,170 Z`,
        gs: `M 162,170 L 245,170 L 240,210 L 215,265 L 190,280 L 158,282 Z`,
        jl: `M 60,170 L 162,170 L 158,282 L 112,282 L 84,260 L 58,210 Z`,
      };
      const rFill = (k, p) => `<path d="${p}" fill="${rk === k ? hi : lo}"/>`;
      const borders = [`M 65,105 L 243,90`, `M 60,170 L 245,170`, `M 162,170 L 158,282`]
        .map((d) => `<path d="${d}" stroke="#fff" stroke-width="1.8" fill="none" opacity=".7"/>`).join('');
      const jeju = `<ellipse cx="148" cy="308" rx="43" ry="21" fill="${rk === 'jj' ? hi : lo}"/>`;
      const jejuRing = `<ellipse cx="148" cy="308" rx="43" ry="21" fill="none" stroke="${dark}" stroke-width="1.8"/>`;
      const centers = { sl: [152, 80], cc: [152, 138], gs: [200, 224], jl: [108, 224], jj: [148, 308] };
      const labels = { sl: '서울', cc: '충청도', gs: '경상도', jl: '전라도', jj: '제주도' };
      const [cx, cy] = centers[rk] || [150, 165];
      const seoulMark = rk === 'sl'
        ? `<circle cx="${cx}" cy="${cy}" r="20" fill="${hi}" opacity=".9"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${F.clean}" font-size="11" fill="#fff" font-weight="800">서울</text>`
        : `<circle cx="${cx}" cy="${cy}" r="5" fill="#fff" opacity=".55"/>`;
      const regionLbl = rk !== 'sl'
        ? `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${F.clean}" font-size="${rk === 'jj' ? 10 : 11}" fill="#fff" font-weight="800" opacity=".9">${labels[rk]}</text>`
        : '';
      const ttl = title(t, { y: 347, f: F.bold, fill: dark, max: 32 });
      return `<rect width="300" height="400" fill="${bg}"/>
        <circle cx="265" cy="42" r="55" fill="${hi}" opacity=".2"/>
        ${rFill('sl', P.sl)}${rFill('cc', P.cc)}${rFill('gs', P.gs)}${rFill('jl', P.jl)}
        ${jeju}${borders}
        <path d="${outer}" fill="none" stroke="${dark}" stroke-width="2.2" stroke-linejoin="round"/>
        ${jejuRing}${seoulMark}${regionLbl}
        <text x="150" y="22" text-anchor="middle" font-family="${F.round}" font-size="14" fill="${dark}" opacity=".65">한반도 사투리 테스트</text>
        ${ttl}`;
    },
  };

  let seq = 0;
  window.SYMS = SYM;
  window.coverSVG = function (test) {
    if (window.mangaCover && window.MANGA && MANGA[test.id]) return mangaCover(test);
    const st = test.style || STYLES[hash(test.id) % STYLES.length];
    const id = test.id.replace(/[^a-z0-9]/gi, '') + (++seq); // 같은 표지가 여러 번 그려져도 id 가 겹치지 않게
    return `<svg class="cover-svg" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(test.title)}">${(S[st] || S.bubble)(test, id)}</svg>`;
  };
})();
