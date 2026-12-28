// Boneco animado: cada exercício tem duas poses (a, b) e o app interpola entre elas.
// Vista lateral: h = quadril, t = ângulo do tronco (90 = em pé), w = mão, f = pé, A/L = ângulos de braço/perna (0 = direita, 90 = cima).
// Vista frontal (v:'f'): valores do lado direito, espelhados no esquerdo.
const Rig = (() => {
  const TO = 40, UA = 20, TH = 30, R = Math.PI / 180;
  const stand = { h: [98, 82.2], t: 90, f: [98, 142] };
  const bench = { k: 'bench', x: 42, y: 106, w: 84 };
  const S = (a, b, o = {}) => ({ v: 's', a, b, ...o });
  const F = (a, b, o = {}) => ({ v: 'f', a, b, ...o });
  const on = (p, o) => ({ ...p, ...o });
  const lie = { h: [112, 98], t: 180, f: [138, 142] };
  const inc = { h: [108, 112], t: 138, f: [142, 142] };
  const seat = { h: [82, 104], t: 92, f: [118, 142] };
  const fs = { y: 84, f: [9, 142] };          // frontal em pé
  const ss = { y: 104, f: [15, 142] };        // frontal sentado
  const box = { k: 'box', x: 80, y: 112, w: 40, h: 32 };
  const pushA = { h: [94.2, 121], t: 19, w: [134, 144], f: [37, 140] }, pushB = { h: [95.5, 133], t: 6, w: [136, 144], f: [37, 140] };
  const M = {
    bench: S(on(lie, { w: [72, 59] }), on(lie, { w: [80, 85] }), { p: [bench], g: 'bar' }),
    benchdb: S(on(lie, { w: [72, 59] }), on(lie, { w: [80, 87] }), { p: [bench], g: 'db' }),
    flydb: F(on(fs, { y: 104, f: [15, 142], w: [5, 30] }), on(fs, { y: 104, f: [15, 142], w: [51, 58] }), { p: [box], g: 'db' }),
    chestpress: S(on(seat, { w: [88, 82] }), on(seat, { w: [118, 74] }), { p: [{ k: 'seat', x: 66, y: 110 }], g: 'lever' }),
    pushup: S(pushA, pushB),
    pushupdec: S({ h: [94, 112], t: 2, w: [134, 144], f: [36, 112] }, { h: [93, 120], t: -12, w: [134, 144], f: [36, 112] }, { p: [{ k: 'box', x: 16, y: 118, w: 34, h: 26 }] }),
    incline: S(on(inc, { w: [84, 47] }), on(inc, { w: [92, 76] }), { p: [{ k: 'inc' }], g: 'db' }),
    inclinebar: S(on(inc, { w: [84, 47] }), on(inc, { w: [92, 76] }), { p: [{ k: 'inc' }], g: 'bar' }),
    pecdeck: F(on(ss, { w: [50, 58] }), on(ss, { w: [5, 62] }), { p: [box], g: 'pad' }),
    crossover: F(on(fs, { w: [46, 28] }), on(fs, { w: [6, 80] }), { cable: [92, 8] }),
    press: F(on(ss, { w: [27, 48] }), on(ss, { w: [16, 25] }), { p: [box], g: 'db' }),
    pressm: F(on(ss, { w: [28, 50] }), on(ss, { w: [24, 27] }), { p: [box], g: 'fbar' }),
    pressbar: F(on(fs, { w: [24, 40] }), on(fs, { w: [22, 6] }), { g: 'fbar' }),
    pike: S({ h: [88, 86], t: -38, w: [134, 144], f: [56, 140] }, { h: [88, 88], t: -56, w: [134, 144], f: [56, 140] }),
    lateral: F(on(fs, { A: [-80, -76] }), on(fs, { A: [2, -4] }), { g: 'db' }),
    lateralcable: F(on(fs, { A: [-80, -76] }), on(fs, { A: [2, -4] }), { cable: [92, 140], cr: 1 }),
    frontraise: S(on(stand, { A: [-82, -78] }), on(stand, { A: [2, 4] }), { g: 'db' }),
    superman: S({ h: [84, 136], t: 0, A: [-8, -2], f: [26, 140] }, { h: [84, 136], t: 16, A: [14, 14], f: [28, 122] }),
    reardelt: F(on(ss, { w: [6, 62] }), on(ss, { w: [50, 60] }), { p: [box], g: 'pad' }),
    bentfly: F({ y: 90, su: -22, f: [10, 142], w: [7, 104] }, { y: 90, su: -22, f: [10, 142], w: [50, 66] }, { g: 'db' }),
    facepull: S(on(stand, { t: 92, w: [134, 42] }), on(stand, { t: 97, w: [108, 34] }), { cable: [186, 38], out: 1 }),
    pushdown: S(on(stand, { t: 84, A: [-96, 28] }), on(stand, { t: 84, A: [-92, -84] }), { cable: [134, 8] }),
    skull: S(on(lie, { A: [92, 92] }), on(lie, { A: [98, 190] }), { p: [bench], g: 'bar' }),
    overhead: S(on(seat, { A: [96, 215] }), on(seat, { A: [90, 88] }), { p: [{ k: 'seat', x: 66, y: 110 }], g: 'db' }),
    kickback: S({ h: [80, 90], t: 22, f: [98, 142], A: [196, 280] }, { h: [80, 90], t: 22, f: [98, 142], A: [196, 192] }, { g: 'db' }),
    benchdip: S({ h: [92, 104], t: 94, w: [76, 102], f: [146, 142] }, { h: [96, 124], t: 97, w: [76, 102], f: [146, 142] }, { p: [{ k: 'box', x: 40, y: 104, w: 40, h: 40 }] }),
    dip: S({ h: [97, 96], t: 84, w: [104, 94], f: [74, 134] }, { h: [92, 114], t: 70, w: [104, 94], f: [66, 144] }, { p: [{ k: 'rail', y: 95 }] }),
    pulldown: F(on(ss, { w: [31, 31] }), on(ss, { w: [27, 60] }), { p: [box], g: 'fbar', cable: [0, 4] }),
    pulldownclose: F(on(ss, { w: [6, 27] }), on(ss, { w: [5, 62] }), { p: [box], cable: [0, 4] }),
    pullup: F({ y: 88, w: [30, 14], f: [6, 142] }, { y: 62, w: [30, 14], f: [6, 118] }, { p: [{ k: 'bar', y: 13 }] }),
    hangraise: S({ h: [98, 90], t: 90, w: [100, 12], L: [-90, -92] }, { h: [96, 90], t: 94, w: [100, 12], L: [2, -4] }, { p: [{ k: 'barpt', x: 100, y: 10 }] }),
    straightpull: S({ h: [92, 86], t: 70, f: [98, 142], A: [28, 22] }, { h: [94, 85], t: 78, f: [98, 142], A: [-84, -78] }, { cable: [184, 10] }),
    pullover: S(on(lie, { A: [88, 84] }), on(lie, { A: [168, 178] }), { p: [bench], g: 'db' }),
    bentrow: S({ h: [80, 92], t: 28, f: [98, 142], w: [116, 112] }, { h: [80, 92], t: 28, f: [98, 142], w: [98, 90] }, { g: 'bar' }),
    cablerow: S({ h: [70, 118], t: 84, f: [126, 120], w: [112, 92] }, { h: [70, 118], t: 94, f: [126, 120], w: [82, 98] }, { p: [{ k: 'box', x: 40, y: 125, w: 48, h: 19 }], cable: [190, 100] }),
    machinerow: S(on(seat, { w: [120, 78] }), on(seat, { w: [92, 86] }), { p: [{ k: 'chest' }, { k: 'box', x: 64, y: 111, w: 34, h: 33 }], g: 'lever' }),
    onerow: S({ h: [80, 88], t: 18, f: [92, 142], w: [114, 114], w2: [134, 110] }, { h: [80, 88], t: 18, f: [92, 142], w: [96, 88], w2: [134, 110] }, { p: [{ k: 'box', x: 118, y: 112, w: 66, h: 32 }], g: 'db' }),
    invrow: S({ h: [98, 124], t: 158, w: [66, 71], f: [154, 140] }, { h: [100, 110], t: 148, w: [66, 71], f: [154, 140] }, { p: [{ k: 'barpt', x: 66, y: 69 }] }),
    curl: S(on(stand, { A: [-92, -82] }), on(stand, { A: [-84, 58] }), { g: 'db' }),
    curlbar: S(on(stand, { A: [-92, -82] }), on(stand, { A: [-84, 58] }), { g: 'bar' }),
    curlcable: S(on(stand, { t: 93, A: [-88, -66] }), on(stand, { t: 93, A: [-84, 58] }), { cable: [168, 138] }),
    preacher: S(on(seat, { t: 72, A: [-36, -34] }), on(seat, { t: 72, A: [-36, 78] }), { p: [{ k: 'pad' }, { k: 'box', x: 64, y: 111, w: 34, h: 33 }], g: 'bar' }),
    wrist: S(on(seat, { t: 70, A: [-70, -14] }), on(seat, { t: 70, A: [-70, 6] }), { p: [{ k: 'box', x: 64, y: 111, w: 34, h: 33 }], g: 'db' }),
    squat: S(on(stand, { rel: [6, 2] }), { h: [76, 112], t: 58, f: [98, 142], rel: [6, 2] }, { g: 'barback' }),
    goblet: S(on(stand, { rel: [14, 10] }), { h: [76, 112], t: 64, f: [98, 142], rel: [14, 10] }, { g: 'db' }),
    airsquat: S(on(stand, { A: [-80, -70] }), { h: [76, 112], t: 62, f: [98, 142], A: [6, 8] }),
    legpress: S({ h: [70, 120], t: 140, L: [42, 28], A: [-60, -40] }, { h: [70, 120], t: 140, L: [78, -4], A: [-60, -40] }, { p: [{ k: 'press' }], g: 'plate' }),
    hack: S({ h: [84, 92], t: 104, f: [116, 140], rel: [8, 6] }, { h: [78, 118], t: 104, f: [116, 140], rel: [8, 6] }, { p: [{ k: 'hack' }] }),
    lunge: S({ h: [94, 88], t: 90, f: [120, 142], f2: [70, 140], A: [-92, -88] }, { h: [94, 112], t: 90, f: [120, 142], f2: [58, 138], A: [-92, -88] }),
    lungedb: S({ h: [94, 88], t: 90, f: [120, 142], f2: [70, 140], A: [-92, -88] }, { h: [94, 112], t: 90, f: [120, 142], f2: [58, 138], A: [-92, -88] }, { g: 'db' }),
    bulgarian: S({ h: [94, 88], t: 86, f: [108, 142], f2: [54, 112], A: [-92, -88] }, { h: [90, 110], t: 78, f: [108, 142], f2: [50, 112], A: [-92, -88] }, { g: 'db', p: [{ k: 'box', x: 26, y: 116, w: 34, h: 28 }] }),
    legext: S({ h: [80, 100], t: 98, L: [0, -96], A: [-96, -60] }, { h: [80, 100], t: 98, L: [0, -4], A: [-96, -60] }, { p: [{ k: 'seat', x: 64, y: 106 }], g: 'roll' }),
    wallsit: S({ h: [78, 112], t: 90, L: [0, -90], A: [-80, -40] }, { h: [78, 113], t: 90, L: [0, -90], A: [-80, -40] }, { p: [{ k: 'wall' }] }),
    rdl: S(on(stand, { w: [102, 84] }), { h: [78, 90], t: 14, f: [98, 142], w: [110, 119] }, { g: 'bar' }),
    rdldb: S(on(stand, { w: [102, 84] }), { h: [78, 90], t: 14, f: [98, 142], w: [110, 119] }, { g: 'db' }),
    deadlift: S({ h: [70, 108], t: 40, f: [98, 142], w: [104, 121] }, on(stand, { w: [102, 84] }), { g: 'bar' }),
    goodmorning: S(on(stand, { rel: [2, -10] }), { h: [78, 90], t: 14, f: [98, 142], rel: [-6, -8] }),
    legcurl: S({ h: [92, 98], t: 0, L: [180, 180], A: [-70, -20] }, { h: [92, 98], t: 0, L: [180, 82], A: [-70, -20] }, { p: [{ k: 'bench', x: 56, y: 106, w: 84 }], g: 'roll' }),
    seatedcurl: S({ h: [80, 100], t: 104, L: [0, -4], A: [-90, -50] }, { h: [80, 100], t: 104, L: [0, -104], A: [-90, -50] }, { p: [{ k: 'seat', x: 64, y: 106 }], g: 'roll' }),
    hipthrust: S({ h: [90, 126], t: 134, f: [134, 142], w: [88, 114] }, { h: [100, 98], t: 180, f: [134, 142], w: [92, 88] }, { p: [{ k: 'box', x: 30, y: 104, w: 34, h: 40 }], g: 'barhip' }),
    bridge: S({ h: [100, 138], t: 180, f: [136, 142], A: [-4, 0] }, { h: [97, 118], t: 208, f: [136, 142], A: [-4, 0] }),
    glutekick: S({ h: [98, 84], t: 72, f: [100, 142], w: [138, 66], L2: [-88, -92] }, { h: [98, 84], t: 66, f: [100, 142], w: [138, 66], L2: [-140, -146] }, { p: [{ k: 'post', x: 140 }] }),
    abductor: F(on(ss, { f: [7, 142], kn: 1, w: [22, 100] }), on(ss, { f: [38, 138], w: [22, 100] }), { p: [box] }),
    adductor: F(on(ss, { f: [38, 138], w: [22, 100] }), on(ss, { f: [7, 142], w: [22, 100] }), { p: [box] }),
    calf: S(on(stand, { f: [98, 140], h: [98, 82], A: [-88, -84], o: [109, 137] }), on(stand, { f: [101, 126], h: [101, 68], A: [-88, -84], o: [109, 137] }), { p: [{ k: 'box', x: 102, y: 139, w: 26, h: 5 }] }),
    calfdb: S(on(stand, { f: [98, 140], h: [98, 82], A: [-88, -84], o: [109, 137] }), on(stand, { f: [101, 126], h: [101, 68], A: [-88, -84], o: [109, 137] }), { p: [{ k: 'box', x: 102, y: 139, w: 26, h: 5 }], g: 'db' }),
    plank: S({ h: [91, 126], t: 13, A: [-92, 0], f: [36, 140] }, { h: [91, 124.5], t: 12, A: [-92, 0], f: [36, 140] }),
    crunch: S({ h: [96, 137], t: 180, f: [134, 142], rel: [-6, -9] }, { h: [96, 137], t: 146, f: [134, 142], rel: [-2, -10] }),
    cablecrunch: S({ h: [84, 108], t: 74, L: [-88, 182], rel: [10, -10] }, { h: [82, 108], t: 12, L: [-84, 182], rel: [12, 2] }, { cable: [150, 6] }),
    legraise: S({ h: [96, 137], t: 180, L: [3, 1], A: [-2, 0] }, { h: [96, 137], t: 180, L: [84, 88], A: [-2, 0] }),
    bicycle: S({ h: [96, 137], t: 152, L: [112, 10], L2: [14, 10], rel: [-2, -10] }, { h: [96, 137], t: 152, L: [14, 10], L2: [112, 10], rel: [-2, -10] }),
    backext: S({ h: [96, 88], t: -58, L: [222, 222], rel: [4, 9] }, { h: [96, 88], t: 40, L: [222, 222], rel: [8, 9] }, { p: [{ k: 'roman' }] }),
    shrug: F(on(fs, { A: [-84, -82] }), on(fs, { A: [-84, -82], su: 7 }), { g: 'db' }),
    uprow: F(on(fs, { w: [9, 82] }), on(fs, { w: [9, 50] }), { cable: [0, 140], g: 'fbar' }),
    run: S({ h: [98, 80], t: 82, L: [-52, -104], L2: [-112, -168], A: [-140, -50], A2: [-46, 40] }, { h: [98, 80], t: 82, L: [-112, -168], L2: [-52, -104], A: [-46, 40], A2: [-140, -50] }, { fast: 1 }),
    bike: S({ h: [78, 78], t: 58, f: [104, 128], f2: [98, 104], w: [130, 70] }, { h: [78, 78], t: 58, f: [98, 104], f2: [104, 128], w: [130, 70] }, { p: [{ k: 'bike' }], fast: 1 }),
    jack: F(on(fs, { A: [-78, -80], f: [6, 142] }), { y: 80, A: [50, 72], f: [30, 138] }, { fast: 1 }),
    burpee: S({ h: [98, 78], t: 90, w: [101, 8], f: [98, 136] }, pushA),
    climber: S({ h: [94.2, 118], t: 19, w: [134, 144], f: [40, 140], f2: [104, 140] }, { h: [94.2, 118], t: 19, w: [134, 144], f: [104, 140], f2: [40, 140] }, { fast: 1 })
  };

  const pol = (p, a, l) => [p[0] + l * Math.cos(a * R), p[1] - l * Math.sin(a * R)];
  function ik(p, q, l, side) {
    let dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1;
    if (d > 2 * l - .1) { const k = (2 * l - .1) / d; dx *= k; dy *= k; d = 2 * l - .1; q = [p[0] + dx, p[1] + dy]; }
    const h = Math.sqrt(l * l - d * d / 4), mk = s => [p[0] + dx / 2 + s * h * dy / d, p[1] + dy / 2 - s * h * dx / d];
    if (side === 'out') { const a = mk(1), b = mk(-1); return [a[0] > b[0] ? a : b, q]; }
    return [mk(side), q];
  }
  const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], k)) : typeof a === 'number' ? a + (b - a) * k : a;
  function blend(a, b, k) { const o = {}; for (const x in a) o[x] = x in b ? mix(a[x], b[x], k) : a[x]; return o; }
  const ln = (c, pts, w) => `<polyline class="${c}" points="${pts.map(p => p.map(n => n.toFixed(1)).join()).join(' ')}"${w ? ` stroke-width="${w}"` : ''}/>`;

  function prop(p) {
    const r = (x, y, w, h, c = 'eq') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5"/>`;
    switch (p.k) {
      case 'bench': return r(p.x, p.y, p.w, 7) + r(p.x + 12, p.y + 7, 5, 144 - p.y - 7) + r(p.x + p.w - 20, p.y + 7, 5, 144 - p.y - 7);
      case 'box': return r(p.x, p.y, p.w, p.h);
      case 'seat': return r(p.x, p.y, 40, 7) + r(p.x + 16, p.y + 7, 7, 137 - p.y) + `<line class="eqs" x1="${p.x + 2}" y1="${p.y}" x2="${p.x - 1}" y2="${p.y - 52}"/>`;
      case 'inc': return `<line class="eqs" x1="112" y1="121" x2="66" y2="80"/>` + r(100, 119, 28, 7) + r(110, 126, 6, 18);
      case 'rail': return r(60, p.y, 86, 4) + r(134, p.y, 5, 144 - p.y);
      case 'bar': return r(44, p.y - 2, 112, 4) + r(44, p.y, 4, 130) + r(152, p.y, 4, 130);
      case 'barpt': return `<circle class="eq" cx="${p.x}" cy="${p.y}" r="4.5"/>`;
      case 'chest': return r(100, 66, 7, 34) + r(101, 100, 5, 44);
      case 'pad': return `<line class="eqs" x1="104" y1="82" x2="126" y2="98"/>` + r(116, 96, 5, 48);
      case 'press': return `<line class="eqs" x1="76" y1="131" x2="34" y2="96"/>` + r(56, 130, 34, 6) + r(66, 136, 6, 8);
      case 'hack': return `<line class="eqs" x1="70" y1="134" x2="50" y2="28"/><line class="eqs" x1="106" y1="146" x2="136" y2="138"/>`;
      case 'wall': return r(58, 20, 8, 124);
      case 'post': return r(p.x, 30, 5, 114) + r(p.x - 6, 62, 8, 5);
      case 'roman': return r(78, 94, 24, 8) + `<line class="eqs" x1="88" y1="100" x2="72" y2="144"/>`;
      case 'bike': return r(62, 84, 30, 6) + `<path class="eqs" d="M78 90 L92 118 L126 118 L134 72 M124 72 h14" fill="none"/><circle class="eqs" cx="132" cy="126" r="16" fill="none"/><circle class="eq" cx="101" cy="117" r="5"/>`;
    }
    return '';
  }
  const db = (p, a = 0) => `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${a})"><rect class="ir" x="-8" y="-1.8" width="16" height="3.6"/><rect class="pl" x="-10" y="-5.5" width="5" height="11" rx="1.5"/><rect class="pl" x="5" y="-5.5" width="5" height="11" rx="1.5"/></g>`;
  const disc = (p, r = 13) => `<circle class="pl" cx="${p[0]}" cy="${p[1]}" r="${r}"/><circle class="plin" cx="${p[0]}" cy="${p[1]}" r="${r * .62}"/><circle class="ir" cx="${p[0]}" cy="${p[1]}" r="2.6"/>`;

  function side(m, q, hl) {
    const h = q.h, s = pol(h, q.t, TO), hd = pol(s, q.t, 14.5);
    const arm = (w, A) => { if (q.rel && !A) w = [s[0] + q.rel[0], s[1] + q.rel[1]]; if (A) { const e = pol(s, A[0], UA); return [s, e, pol(e, A[1], UA)]; } const [e, x] = ik(s, w, UA, m.out ? 1 : -1); return [s, e, x]; };
    const leg = (f, L) => { if (L) { const k = pol(h, L[0], TH); return [h, k, pol(k, L[1], TH)]; } const [k, x] = ik(h, f, TH, 1); return [h, k, x]; };
    const toe = (k, f, o) => { if (o) return o; const d = Math.hypot(f[0] - k[0], f[1] - k[1]) || 1; return [f[0] + 11 * (f[1] - k[1]) / d, f[1] - 11 * (f[0] - k[0]) / d]; };
    const a1 = arm(q.w, q.A), a2 = q.w2 || q.A2 ? arm(q.w2, q.A2) : null;
    const l1 = leg(q.f, q.L), l2 = q.f2 || q.L2 ? leg(q.f2, q.L2) : null;
    const c = x => hl.includes(x) ? ' hi' : '', H = a1[2], An = l1[2];
    let o = '';
    if (m.cable) o += ln('cb', [m.cable, H]);
    if (m.g === 'plate') { const d = [An[0] - l1[1][0], An[1] - l1[1][1]], n = Math.hypot(...d), u = [-d[1] / n, d[0] / n], ce = [An[0] + d[0] / n * 6, An[1] + d[1] / n * 6]; o += ln('eqs', [[ce[0] + u[0] * 18, ce[1] + u[1] * 18], [ce[0] - u[0] * 18, ce[1] - u[1] * 18]]); }
    if (l2) o += ln('bk' + c('sh'), [l2[1], l2[2]]) + ln('bk' + c('th'), [l2[0], l2[1]], 11) + ln('shoe bko', [l2[2], toe(l2[1], l2[2])]);
    if (a2) o += ln('bk', a2, 7);
    o += ln('sk' + c('sh'), [l1[1], An]) + ln('shoe', [An, toe(l1[1], An, q.o)]) + ln('st' + c('th'), [h, l1[1]], 12.5);
    o += ln('ts' + c('to'), [h, s], 17) + `<circle class="st f${c('gl')}" cx="${h[0]}" cy="${h[1]}" r="8.2"/><circle class="hd" cx="${hd[0]}" cy="${hd[1]}" r="8.5"/>`;
    if (m.g === 'bar') o += disc(H);
    if (m.g === 'barback') o += disc([s[0] - 3, s[1] - 1]);
    if (m.g === 'barhip') o += disc([h[0] - 4, h[1] - 11], 11);
    if (m.g === 'lever') o += ln('ir2', [[H[0], H[1] - 7], [H[0], H[1] + 7]]);
    if (m.g === 'roll') o += `<circle class="pl" cx="${An[0]}" cy="${An[1] - 1}" r="5.5"/>`;
    o += ln('sk' + c('fa'), [a1[1], H], 7) + ln('sk' + c('ua'), [s, a1[1]], 8.5) + (hl.includes('de') ? `<circle class="sk f hi" cx="${s[0]}" cy="${s[1]}" r="6.5"/>` : '');
    if (m.g === 'db') o += db(H, 0);
    return o;
  }
  function front(m, q, hl) {
    const C = 100, su = q.su || 0, sy = q.y - 40 - su, c = x => hl.includes(x) ? ' hi' : '';
    const s = [13, sy], h = [7, q.y];
    let e, w; if (q.A) { e = pol(s, q.A[0], UA); w = pol(e, q.A[1], UA); } else[e, w] = ik(s, q.w, UA, 'out');
    const [k, f] = ik(h, q.f, TH, 'out');
    const both = fn => fn(p => [C + p[0], p[1]], 1) + fn(p => [C - p[0], p[1]], -1);
    let o = '';
    if (m.cable) o += m.cable[0] === 0 ? ln('cb', [[C, m.cable[1]], [C, w[1]]]) : both((M, z) => ln('cb', [M([m.cable[0] * (m.cr ? -1 : 1), m.cable[1]]), M(w)]));
    o += both(M => ln('sk' + c('sh'), [M(k), M(f)]) + ln('shoe', [M(f), M([f[0] + 5, f[1] + 2])]) + ln('st' + c('th'), [M(h), M(k)], 12));
    const top = q.y - 40 - Math.min(0, su);
    o += `<path class="tf${c('to')}" d="M${C - 15} ${sy - 3} Q${C} ${sy - 9} ${C + 15} ${sy - 3} L${C + 11} ${q.y + 3} Q${C} ${q.y + 7} ${C - 11} ${q.y + 3}Z"/><circle class="hd" cx="${C}" cy="${su < 0 ? sy - 9 : sy - 15 + su * .8}" r="8.5"/>`;
    if (hl.includes('tr')) o += `<path class="tf hi" d="M${C - 13} ${sy - 2} L${C - 4} ${sy - 9} L${C + 4} ${sy - 9} L${C + 13} ${sy - 2}Z"/>`;
    if (m.g === 'fbar') o += ln('ir2', [[C - 50, w[1]], [C + 50, w[1]]]) + (m.cable ? '' : `<rect class="pl" x="${C - 52}" y="${w[1] - 11}" width="6" height="22" rx="2"/><rect class="pl" x="${C + 46}" y="${w[1] - 11}" width="6" height="22" rx="2"/>`);
    o += both(M => ln('sk' + c('fa'), [M(e), M(w)], 7) + ln('sk' + c('ua'), [M(s), M(e)], 8.5) + `<circle class="sk f${c('de')}" cx="${M(s)[0]}" cy="${s[1]}" r="6.2"/>` + (m.g === 'db' ? db(M(w), 0) : m.g === 'pad' ? `<rect class="pl" x="${M(w)[0] - 3}" y="${w[1] - 11}" width="6" height="22" rx="3"/>` : ''));
    return o;
  }
  const HL = { peito: ['to'], costas: ['to'], ombros: ['de'], biceps: ['ua'], triceps: ['ua'], quadriceps: ['th'], posterior: ['th'], gluteos: ['gl'], panturrilha: ['sh'], abdomen: ['to'], lombar: ['to'], trapezio: ['tr'], antebraco: ['fa'], cardio: [] };
  function frame(id, mus, k) {
    const m = M[id] || M.airsquat, q = blend(m.a, m.b, k), hl = HL[mus] || [];
    const under = (m.p || []).map(prop).join('');
    return `<line class="gr" x1="14" y1="147" x2="186" y2="147"/>` + under + (m.v === 's' ? side : front)(m, q, hl);
  }
  // Um único laço anima todos os bonecos visíveis na tela
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let last = 0;
  function tick(t) {
    requestAnimationFrame(tick);
    if (t - last < 32 || document.hidden) return; last = t;
    document.querySelectorAll('svg.rig[data-live]').forEach(s => {
      const r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
      const m = M[s.dataset.an] || {}, T = m.fast ? 900 : 3000, x = (t % T) / T;
      let k = m.fast ? (1 - Math.cos(x * 2 * Math.PI)) / 2 : x < .12 ? 0 : x < .42 ? (1 - Math.cos((x - .12) / .3 * Math.PI)) / 2 : x < .52 ? 1 : (1 + Math.cos((x - .52) / .48 * Math.PI)) / 2;
      s.innerHTML = frame(s.dataset.an, s.dataset.m, k);
    });
  }
  if (!still.matches) requestAnimationFrame(tick);
  const svg = (e, live, cls = '') => `<svg class="rig ${cls}" viewBox="10 0 180 152" data-an="${e.an}" data-m="${e.m}" ${live ? 'data-live' : ''} role="img" aria-label="Demonstração: ${e.n}">${frame(e.an, e.m, live ? 0 : .85)}</svg>`;
  return { svg, frame, M };
})();
