{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : null; };
const fmt = (n, d = 1) => n == null ? '–' : (+n).toLocaleString('pt-BR', { maximumFractionDigits: d });
const p2 = n => String(n).padStart(2, '0');
const iso = (d = new Date()) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const br = s => dt(s).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '');
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const monday = (d = new Date()) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); return addD(x, -((x.getDay() + 6) % 7)); };
const mmss = s => `${Math.floor(s / 60)}:${p2(Math.floor(s % 60))}`;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const I = {
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', gym: 'M2 12h20M6 6v12M18 6v12M3 9v6M21 9v6', up: 'M3 17l6-6 4 4 8-9M15 6h6v6', body: 'M12 7a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM5 10h14M12 10v6M8 22l4-6 4 6', me: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  food: 'M7 3v7M4 3v5a3 3 0 006 0V3M7 11v10M17 3c-2 1-3 4-3 7v3h3zM17 3v18', l: 'M15 5l-7 7 7 7', r: 'M9 5l7 7-7 7', x: 'M6 6l12 12M18 6L6 18', pen: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4', ok: 'M5 12l5 5 9-10', plus: 'M12 5v14M5 12h14', dn: 'M6 9l6 6 6-6', cam: 'M3 8h4l2-3h6l2 3h4v12H3zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7z', swap: 'M4 8h14l-4-4M20 16H6l4 4', trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14', flip: 'M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5', a: 'M12 19V5M6 11l6-6 6 6', play: 'M7 4l13 8-13 8z', chat: 'M4 4h16v12H10l-6 5z', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const icb = (n, act, lab) => `<button class="ic" data-do="${act}" aria-label="${lab}">${ic(n)}</button>`;

// ---------- dados ----------
const { D } = Store;
const P = () => D.get('profile'), PL = () => D.get('plan');
const custom = () => Store.all('x-').map(x => ({ s: [], lv: 1, ca: '', pre: '', exe: x.nota || '', err: '', an: AN_BY[x.m] || 'airsquat', g: G_BY[x.m] || 'core', ...x, mine: true }));
const AN_BY = { peito: 'benchdb', costas: 'cablerow', ombros: 'press', biceps: 'curl', triceps: 'pushdown', quadriceps: 'squat', posterior: 'rdl', gluteos: 'hipthrust', panturrilha: 'calf', abdomen: 'crunch', lombar: 'backext', trapezio: 'shrug', antebraco: 'wrist', cardio: 'run' };
const G_BY = { peito: 'sup', costas: 'rem', ombros: 'lat', biceps: 'bic', triceps: 'tri', quadriceps: 'quad', posterior: 'ham', gluteos: 'glu', panturrilha: 'calf', abdomen: 'core', lombar: 'low', trapezio: 'trap', antebraco: 'fore', cardio: 'cardio' };
const allEx = () => [...EXS, ...custom()];
const exOf = id => EXS.find(e => e.id === id) || custom().find(e => e.id === id) || { id, n: 'Exercício removido', m: 'abdomen', s: [], g: 'core', eq: 'corpo', lv: 1, an: 'airsquat', ca: '', pre: '', exe: '', err: '' };
const sessions = () => Store.all('s-').sort((a, b) => a.t0 - b.t0);
const weights = () => Store.all('w-').sort((a, b) => a.d < b.d ? -1 : 1);
const measures = () => Store.all('m-').sort((a, b) => a.d < b.d ? -1 : 1);
const photos = () => Store.all('p-').filter(p => /^data:image\/(jpeg|png|webp);base64,/.test(p.img)).sort((a, b) => a.t - b.t);
const curKg = () => weights().at(-1)?.kg ?? P()?.kg;
const isTime = id => TIMED[id];
const bodyw = e => e.eq === 'corpo' || e.eq === 'fixa';
const e1 = s => s.kg ? s.kg * (1 + Math.min(s.r, 15) / 30) : 0;

// Peso ideal: faixa de 2 kg dentro do saudável, a mais próxima do peso atual
function ideal(kg, lo, hi, goal) {
  const L = Math.ceil(lo), H = Math.floor(hi), k = Math.round(kg);
  let a = kg > hi ? H - 2 : kg < lo ? L : goal === 'massa' ? k : goal === 'perder' ? k - 2 : k - 1;
  a = Math.max(L, Math.min(H - 2, a)); return [a, a + 2];
}
const falta = c => c.kg > c.ib + .5 ? `Faltam ${fmt(c.kg - c.ib)} kg para chegar lá.` + (c.kg > c.ib * 1.12 ? ` Comece por uma primeira meta: ${fmt(c.kg * .95, 0)} kg.` : '') : c.kg < c.ia - .5 ? `Faltam ${fmt(c.ia - c.kg)} kg para chegar lá.` : 'Você já está no seu peso ideal.';
function calc() {
  const p = P(), kg = curKg(), h = p.h, m = h / 100;
  const b = dt(p.birth), now = new Date(); let age = now.getFullYear() - b.getFullYear(); if (now < new Date(now.getFullYear(), b.getMonth(), b.getDate())) age--;
  const old = age >= 60, lo = (old ? 22 : 18.5) * m * m, hi = (old ? 27 : 24.9) * m * m, bmi = kg / (m * m);
  const M = p.sex === 'm';
  const [ia, ib] = ideal(kg, lo, hi, p.goal);
  const bmr = 10 * kg + 6.25 * h - 5 * age + (M ? 5 : -161), tdee = bmr * [1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7][p.days.length];
  const care = !!p.alert || age < 18; let adj = 0;
  if (!care) adj = p.goal === 'perder' && bmi > (old ? 22 : 18.5) + 1 ? -.17 : bmi < 18.5 || p.goal === 'massa' && bmi < 25 ? .1 : 0;
  const kcal = Math.round(Math.max(M ? 1500 : 1200, tdee * (1 + adj)) / 10) * 10;
  const pk = bmi > 30 ? hi : kg, prot = Math.round(pk * (p.goal === 'perder' ? 2 : p.goal === 'saude' ? 1.5 : 1.8)), fat = Math.round(pk * .85), carb = Math.max(0, Math.round((kcal - prot * 4 - fat * 9) / 4));
  const lab = old ? (bmi < 22 ? 'Abaixo da faixa' : bmi <= 27 ? 'Na faixa saudável' : 'Acima da faixa') : bmi < 18.5 ? 'Abaixo do peso' : bmi < 25 ? 'Na faixa saudável' : bmi < 30 ? 'Sobrepeso' : bmi < 35 ? 'Obesidade grau 1' : bmi < 40 ? 'Obesidade grau 2' : 'Obesidade grau 3';
  return { age, old, kg, lo, hi, ia, ib, bmi, bmr, tdee, kcal, prot, fat, carb, adj, care, minor: age < 18, lab, water: Math.round(kg * 35 / 250) * 250 };
}

// ---------- montagem do treino ----------
const okEx = (e, p) => ENV[p.place].includes(e.eq) && !(p.care || []).some(c => e.ca.includes(c));
function pickFor(g, p, used, day) {
  const c = EXS.filter(e => e.g === g && okEx(e, p) && e.lv <= Math.max(p.lv, 1) && !day.includes(e.id));
  const c2 = c.length ? c : EXS.filter(e => e.g === g && okEx(e, p) && e.lv <= p.lv + 1 && !day.includes(e.id));
  if (!c2.length) return null;
  if (p.place === 'halteres') c2.sort((a, b) => (a.eq === 'corpo') - (b.eq === 'corpo'));
  const e = [...c2].sort((a, b) => (used[a.id] || 0) - (used[b.id] || 0) || REAL.has(b.id) - REAL.has(a.id))[0]; used[e.id] = (used[e.id] || 0) + 1; return e;
}
// Descanso entre séries. Base: ACSM 2009 (carga alta: 3 a 5 min; 6 a 12 repetições: 1 a 2 min) e Singer 2024 (mais de 60 s
// favorece o ganho de músculo; acima de 90 s a diferença é pequena). O valor por exercício é uma aplicação nossa dessas faixas.
const HEAVY = new Set(['agachamento-livre', 'agachamento-smith', 'leg-press', 'hack', 'terra', 'stiff', 'bom-dia', 'hip-thrust', 'bulgaro', 'supino-barra', 'supino-inclinado-barra', 'desenvolvimento-barra', 'remada-curvada', 'barra-fixa', 'paralelas']);
const SMALL = new Set(['core', 'calf']);
const REST = { forca: [180, 150, 90, 60], massa: [120, 90, 75, 60], perder: [90, 75, 60, 45], saude: [120, 90, 60, 60] };
const kindOf = e => isTime(e.id) || SMALL.has(e.g) || e.m === 'abdomen' ? 3 : HEAVY.has(e.id) ? 0 : COMPOUND.includes(e.g) ? 1 : 2;
const restOf = (e, p) => isTime(e.id) === 'min' ? 60 : (REST[p.goal] || REST.massa)[kindOf(e)];
const RESTWHY = ['Usa muitos músculos e carga alta, por isso pede mais recuperação.', 'Trabalha mais de um músculo: este tempo ajuda a manter as repetições na próxima série.', 'Trabalha um músculo por vez e cansa menos o corpo todo.', 'Recupera rápido, então o descanso pode ser curto.'];
const restTxt = s => s < 60 ? s + ' s' : s % 60 ? Math.floor(s / 60) + ' min ' + s % 60 + ' s' : s / 60 + ' min';
// Fichas antigas: troca só o descanso que ainda era o padrão antigo; o que a pessoa editou fica.
function oldRest(e, p) { const comp = COMPOUND.includes(e.g), t = isTime(e.id); return t === 'min' ? 60 : t ? 45 : bodyw(e) ? 75 : p.goal === 'forca' && comp ? 150 : p.goal === 'perder' ? 60 : comp ? 90 : 60; }
function upRest() { const pl = D.get('plan'), p = P(); if (!pl || !p || pl.rv === 2) return; const q = structuredClone(pl); q.rv = 2; const fix = x => { const e = exOf(x.id); if (x.rest === oldRest(e, p)) x.rest = restOf(e, p); }; q.list.forEach(d => d.ex.forEach(fix)); Store.put('plan', q); if (sess) { sess.ex.forEach(fix); Store.setMeta('active', sess); } }
function dose(e, p) {
  const comp = COMPOUND.includes(e.g), t = isTime(e.id);
  if (t === 'min') return { id: e.id, s: 1, r: p.goal === 'perder' ? [15, 25] : [10, 15], rest: restOf(e, p) };
  if (t) return { id: e.id, s: 3, r: p.lv === 1 ? [20, 40] : [30, 60], rest: restOf(e, p) };
  if (bodyw(e)) return { id: e.id, s: 3, r: p.lv === 1 ? [8, 12] : e.eq === 'fixa' ? [5, 10] : [12, 20], rest: restOf(e, p) };
  if (p.goal === 'forca' && comp) return { id: e.id, s: p.lv === 1 ? 3 : 4, r: p.lv === 1 ? [6, 8] : [4, 6], rest: restOf(e, p) };
  const r = p.goal === 'perder' ? [10, 15] : comp ? [8, 12] : [10, 15];
  return { id: e.id, s: comp && p.lv > 1 ? 4 : 3, r, rest: restOf(e, p) };
}
const minOf = x => Math.round(5 + x.ex.reduce((s, e) => s + (isTime(e.id) === 'min' ? e.r[0] : e.s * ((isTime(e.id) ? e.r[1] : 40) + e.rest) / 60), 0));
function buildPlan(p, splitId) {
  const sp = SPLITS.find(s => s.id === splitId), N = { 30: 4, 45: 5, 60: 7, 75: 8 }[p.min], used = {};
  const list = sp.d.slice(0, Math.max(p.days.length, 1)).map(k => {
    const [n, gs] = DAYS[k], ids = [], cardio = p.goal === 'perder' || p.goal === 'saude', lim = N - (cardio && N > 4 ? 1 : 0);
    for (const g of gs.split(' ')) { if (ids.length >= lim) break; const e = pickFor(g, p, used, ids); if (e) ids.push(e.id); }
    if (cardio && N > 4) { const c = pickFor('cardio', p, used, ids); if (c) ids.push(c.id); }
    const d = { n, ex: ids.map(i => dose(exOf(i), p)) };
    // Ajusta ao tempo disponível: tira acessórios do fim e, se preciso, séries
    for (let k = 0; k < 20 && minOf(d) > p.min * 1.1; k++) {
      if (d.ex.length > 4) d.ex.splice(isTime(d.ex.at(-1).id) === 'min' ? -2 : -1, 1);
      else { const m = Math.max(...d.ex.map(x => x.s)); if (m <= 2) { if (d.ex.length > 3) d.ex.pop(); else break; } else d.ex.findLast(x => x.s === m).s--; }
    }
    return d;
  });
  const week = {}; [...p.days].sort((a, b) => (a + 6) % 7 - (b + 6) % 7).forEach((d, i) => week[d] = i % list.length);
  return { split: splitId, week, list, t: Date.now(), rv: 2 };
}
const TOP = [0, 'full', 'full', 'full', 'ul', 'ulppl', 'ppl', 'ppl'];
const fit = (s, p) => { if (TOP[p.days.length] === s.id) return 99; const n = p.days.length, base = (s.days.includes(n) ? 10 - s.days.indexOf(n) : 0) + (3 - s.lv.indexOf(p.lv) - (s.lv.includes(p.lv) ? 0 : 5)); return base + (s.id === 'glute' ? -4 : 0); };
const bestSplit = p => [...SPLITS].sort((a, b) => fit(b, p) - fit(a, p))[0].id;

// ---------- histórico ----------
function lastSets(id) { for (const s of sessions().reverse()) { const x = s.ex.find(e => e.id === id); if (x) return x.sets; } return null; }
const best1 = (id, skip) => Math.max(0, ...sessions().filter(s => s.id !== skip).flatMap(s => s.ex.filter(e => e.id === id).flatMap(e => e.sets.map(e1))));
function suggest(x) { // progressão dupla: bateu o topo em todas as séries, sobe a carga
  const l = lastSets(x.id), e = exOf(x.id); if (!l || !l.length) return null;
  if (bodyw(e) || isTime(x.id)) return { kg: null, r: Math.min(...l.map(s => s.r)) + 1, up: false };
  const kg = Math.max(...l.map(s => s.kg || 0)), top = l.length >= x.s && l.every(s => s.r >= x.r[1] && s.kg === kg);
  const step = LOWER.includes(e.g) ? 5 : e.eq === 'halter' ? 2 : 2.5;
  return top ? { kg: kg + step, r: x.r[0], up: true } : { kg, r: null, up: false };
}
const weekSess = (mon = monday()) => sessions().filter(s => s.t0 >= +mon && s.t0 < +addD(mon, 7));
function streak() { const need = P().days.length || 1; let n = 0, m = monday(); if (weekSess(m).length >= need) n++; for (m = addD(m, -7); weekSess(m).length >= need; m = addD(m, -7)) n++; return n; }
function volume(from) { const v = {}; sessions().filter(s => s.t0 >= from).forEach(s => s.ex.forEach(x => { const e = exOf(x.id); if (e.m === 'cardio') return; v[e.m] = (v[e.m] || 0) + x.sets.length; e.s.forEach(k => v[k] = (v[k] || 0) + x.sets.length * .5); })); return v; }

// Aparência: guardada só neste aparelho
let modo = 'auto'; try { modo = localStorage.getItem('modo') || 'auto'; } catch { }
function setModo(m) { modo = ['light', 'dark'].includes(m) ? m : 'auto'; if (modo === 'auto') delete document.documentElement.dataset.modo; else document.documentElement.dataset.modo = modo; }
setModo(modo);

// ---------- peças visuais ----------
function weekBar() {
  const mon = monday(), done = new Set(weekSess(mon).map(s => (new Date(s.t0).getDay()))), pl = PL(), t = new Date().getDay();
  let o = '<rect x="6" y="52" width="338" height="10" rx="3" fill="var(--w1)"/><rect x="28" y="44" width="8" height="26" rx="2" fill="var(--on)"/>';
  for (let i = 0; i < 7; i++) {
    const d = (i + 1) % 7, x = 48 + i * 42, tr = d in pl.week, dn = done.has(d), H = tr || dn ? 96 : 34, y = 57 - H / 2;
    o += `<rect x="${x}" y="${y}" width="28" height="${H}" rx="6" fill="${dn ? 'var(--on)' : tr ? 'var(--w2)' : 'var(--w1)'}" ${!dn && tr ? 'stroke="var(--on)" stroke-width="2.5"' : ''}/>`;
    if (dn) o += `<path d="M${x + 8} 58l4.500 5 8-10" fill="none" stroke="var(--br)" stroke-width="3" stroke-linecap="round"/>`;
    o += `<text x="${x + 14}" y="126">${WD[d].slice(0, 3)}</text>` + (d === t ? `<rect x="${x + 2}" y="132" width="24" height="4" rx="2" fill="var(--on)"/>` : '');
  }
  return `<svg class="week" viewBox="0 0 350 140" role="img" aria-label="${done.size} de ${P().days.length} treinos feitos nesta semana">${o}</svg>`;
}
const MAPF = { trapezio: 'M42 34L50 29 58 34 50 38Z', ombros: 'M30 36a8 8 0 018 7l-5 8a8 8 0 01-9-7z|M70 36a8 8 0 00-8 7l5 8a8 8 0 009-7z', peito: 'M39 39h10v15q-10 3-13-5z|M61 39H51v15q10 3 13-5z', biceps: 'M24 53l8 1-2 16-8-1z|M76 53l-8 1 2 16 8-1z', antebraco: 'M21 71l8 1-4 20-6-1z|M79 71l-8 1 4 20 6-1z', abdomen: 'M40 58h20l-2 30H42z', quadriceps: 'M37 94l11 3-1 34h-8z|M63 94l-11 3 1 34h8z', panturrilha: 'M39 140h8l-1 26h-5z|M61 140h-8l1 26h5z' };
const MAPB = { trapezio: 'M38 35L50 28 62 35 50 56Z', ombros: 'M30 36a8 8 0 018 7l-5 8a8 8 0 01-9-7z|M70 36a8 8 0 00-8 7l5 8a8 8 0 009-7z', costas: 'M37 45l12 13v16l-9 2z|M63 45L51 58v16l9 2z', triceps: 'M24 53l8 1-2 16-8-1z|M76 53l-8 1 2 16 8-1z', antebraco: 'M21 71l8 1-4 20-6-1z|M79 71l-8 1 4 20 6-1z', lombar: 'M41 78l18 0 1 9H40z', gluteos: 'M38 89h11v15q-10 2-12-5z|M62 89H51v15q10 2 12-5z', posterior: 'M38 107h10l-1 27h-7z|M62 107H52l1 27h7z', panturrilha: 'M39 139h8l-1 24h-5z|M61 139h-8l1 24h5z' };
function bodyMap(v) {
  const one = (M, t) => `<svg viewBox="10 2 80 186" role="img" aria-label="${t}"><g fill="var(--line)"><circle cx="50" cy="16" r="10"/><rect x="45" y="24" width="10" height="9"/><path d="M33 34h34q10 3 11 16l5 45-6 3-9-36-2 24 2 46-3 46h-10l-3-60-3 60H36l-3-46 2-46-2-24-9 36-6-3 5-45q1-13 10-16z"/></g>` + Object.entries(M).map(([m, d]) => d.split('|').map(x => `<path d="${x}" fill="var(--mk)" fill-opacity="${v[m] ? .25 + .75 * Math.min(1, v[m] / 12) : 0}"/>`).join('')).join('') + '</svg>';
  return `<div class="map">${one(MAPF, 'Músculos treinados, frente')}${one(MAPB, 'Músculos treinados, costas')}</div>`;
}
// Gráfico de linha com leitura por toque ou mouse
const charts = {};
function lineChart(id, pts, o = {}) { charts[id] = { pts, o }; return `<div class="chart" id="c-${id}" data-chart="${id}"><svg role="img" aria-label="${o.label || 'Gráfico'}"></svg></div>`; }
function drawCharts() {
  $$('[data-chart]').forEach(el => {
    const c = charts[el.dataset.chart], svg = $('svg', el), W = el.clientWidth, H = 220; if (!W || !c) return;
    const { pts, o } = c, L = 40, R = 58, T = 14, B = 26; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const xs = pts.map(p => +dt(p.d)), ys = pts.map(p => p.v); let lo = Math.min(...ys), hi = Math.max(...ys); if (o.goal && Math.abs(o.goal - ys.at(-1)) < 12) { lo = Math.min(lo, o.goal); hi = Math.max(hi, o.goal); }
    const pad = Math.max((hi - lo) * .18, 1); lo -= pad; hi += pad;
    const X = x => xs.length < 2 || xs[0] === xs.at(-1) ? L + (W - L - R) / 2 : L + (x - xs[0]) / (xs.at(-1) - xs[0]) * (W - L - R), Y = y => T + (hi - y) / (hi - lo) * (H - T - B);
    let s = ''; const st = [.5, 1, 2, 5, 10, 20, 50].find(k => (hi - lo) / k <= 5) || 100;
    if (o.band) { const a = Y(Math.min(hi, Math.max(lo, o.band[1]))), b = Y(Math.max(lo, Math.min(hi, o.band[0]))); if (b - a > 1) s += `<rect x="${L}" y="${a}" width="${W - L - R}" height="${b - a}" fill="var(--mk)" opacity=".28"/>`; }
    for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) s += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
    if (o.goal && o.goal > lo && o.goal < hi) s += `<line x1="${L}" x2="${W - R}" y1="${Y(o.goal)}" y2="${Y(o.goal)}" stroke="var(--ink)" stroke-dasharray="5 5"/><text class="end" x="${L + 4}" y="${Y(o.goal) - 6}">Meta</text>`;
    s += `<polyline fill="none" stroke="var(--mk)" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p, i) => X(xs[i]).toFixed(1) + ',' + Y(p.v).toFixed(1)).join(' ')}"/>`;
    const l = pts.length - 1; s += `<circle cx="${X(xs[l])}" cy="${Y(ys[l])}" r="5" fill="var(--mk)" stroke="var(--bg)" stroke-width="2"/><text class="end" x="${X(xs[l]) + 9}" y="${Y(ys[l]) + 4}">${fmt(ys[l])}</text>`;
    s += `<text x="${X(xs[0])}" y="${H - 6}" text-anchor="${l ? 'start' : 'middle'}">${br(pts[0].d)}</text>` + (l ? `<text x="${X(xs[l])}" y="${H - 6}" text-anchor="end">${br(pts[l].d)}</text>` : '') + '<g class="cur"></g>';
    svg.innerHTML = s; $('.tip', el)?.remove();
    svg.onpointermove = svg.onpointerdown = ev => { const x = ev.clientX - svg.getBoundingClientRect().left; let i = 0; xs.forEach((v, k) => { if (Math.abs(X(v) - x) < Math.abs(X(xs[i]) - x)) i = k; }); let t = $('.tip', el) || el.appendChild(Object.assign(document.createElement('div'), { className: 'tip' })); t.textContent = `${fmt(ys[i])} ${o.unit || ''} · ${br(pts[i].d)}`; t.style.left = Math.min(W - 70, Math.max(70, X(xs[i]))) + 'px'; t.style.top = Math.max(30, Y(ys[i]) - 10) + 'px'; $('.cur', svg).innerHTML = `<line x1="${X(xs[i])}" x2="${X(xs[i])}" y1="${T}" y2="${H - B}" stroke="var(--mute)"/><circle cx="${X(xs[i])}" cy="${Y(ys[i])}" r="5" fill="var(--mk)" stroke="var(--bg)" stroke-width="2"/>`; };
    svg.onpointerleave = () => { $('.tip', el)?.remove(); $('.cur', svg).innerHTML = ''; };
  });
}
addEventListener('resize', drawCharts);
const reps = x => isTime(x.id) === 'min' ? `${x.r[0]} a ${x.r[1]} min` : `${x.s} × ${x.r[0]} a ${x.r[1]}${isTime(x.id) ? ' s' : ''}`;
const exItem = (e, sub, act, tail = '') => `<li><div class="row"><button class="item g" data-do="${act}"><span class="th">${thumb(e)}</span><span class="g"><b>${esc(e.n)}</b><span class="s mute">${sub}</span></span></button>${tail}</div></li>`;
const mbar = (n, v, max, t) => `<div class="mrow"><span>${n}</span><span class="bar"><i style="width:${Math.min(100, v / max * 100)}%"></i></span><span>${t}</span></div>`;

const avatar = (act, lab, big) => { const u = D.get('avatar')?.img, ok = /^data:image\/jpeg;base64,[\w+/=]+$/.test(u || ''); return `<button class="av ${big ? 'xl' : ''}" data-do="${act}" aria-label="${lab}">${ok ? `<img src="${u}" alt="">` : `<span>${esc((P().name || '')[0]?.toUpperCase() || '') || ic('me')}</span>`}${big ? `<i>${ic('cam')}</i>` : ''}</button>`; };

// Vídeo real quando existe; senão, o boneco animado
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const media = e => REAL.has(e.id) ? `<video class="rv" src="videos/${e.id}.mp4" poster="videos/${e.id}.jpg" muted loop playsinline ${calm ? 'controls' : 'autoplay'} preload="metadata" data-rv="${e.id}" aria-label="Vídeo: ${esc(e.n)}"></video>` : Rig.svg({ ...e, n: esc(e.n) }, true);
const thumb = e => REAL.has(e.id) ? `<img class="rt" src="videos/${e.id}.jpg" alt="" loading="lazy">` : Rig.svg({ ...e, n: esc(e.n) }, false);
const credit = e => REAL.has(e.id) ? '<p class="s mute">Vídeo de Goulart, do projeto <a href="https://wger.de" target="_blank" rel="noopener">wger</a>, licença <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Cortado, reduzido e sem som.</p>' : '';
document.addEventListener('error', ev => { const v = ev.target; if (v.dataset?.rv) v.outerHTML = Rig.svg(exOf(v.dataset.rv), true); }, true);

// ---------- comida ----------
const MEALS = { cafe: 'Café da manhã', almoco: 'Almoço', lanche: 'Café da tarde', jantar: 'Jantar' };
const mealNow = () => { const h = new Date().getHours(); return h < 10 ? 'cafe' : h < 15 ? 'almoco' : h < 18 ? 'lanche' : 'jantar'; };
const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-,]/g, ' ').toLowerCase();
const myFoods = () => Store.all('f-').map(f => ({ m: [], s: '', fb: 0, ...f, mine: true })), foodOf = id => FOODS.find(f => f.id === id) || myFoods().find(f => f.id === id);
let fday = null, bal = null, pmeal = null, fq = '', fcat = '';
const FCATS = [['', 'Todos'], ['lan', 'Lanches e pizzas'], ['doc', 'Doces'], ['sal', 'Salgadinhos e biscoitos'], ['beb', 'Bebidas'], ['pre', 'Pratos prontos'], ['car pei ovo', 'Carnes, peixes e ovos'], ['cer leg', 'Arroz, feijão e pães'], ['fru', 'Frutas'], ['veg', 'Verduras e legumes'], ['lei', 'Leites e queijos'], ['noz gor out', 'Molhos, óleos e outros']];
const dayOf = () => fday || iso(), foodsOn = d => D.get('d-' + d)?.food || [];
// Cada registro guarda os valores por 100 g, para o histórico não mudar se o alimento for editado ou apagado
const amt = (f, g) => ({ kc: f.kc * g / 100, p: f.p * g / 100, c: f.c * g / 100, f: f.f * g / 100, fb: (f.fb || 0) * g / 100 });
const totOf = L => L.reduce((t, x) => { const v = amt(x, x.g); for (const k in t) t[k] += v[k]; return t; }, { kc: 0, p: 0, c: 0, f: 0, fb: 0 });
const saveFoods = (d, food) => Store.put('d-' + d, { ...(D.get('d-' + d) || {}), food });
const shift = (d, n) => { const x = dt(d); x.setDate(x.getDate() + n); return iso(x); };
const dayName = d => d === iso() ? 'Hoje' : d === shift(iso(), -1) ? 'Ontem' : `${WD[dt(d).getDay()]}, ${br(d)}`;
const recent = () => { const c = {}; Store.all('d-').forEach(x => (x.food || []).forEach(k => c[k.id] = (c[k.id] || 0) + 1)); return Object.keys(c).sort((x, y) => c[y] - c[x]).map(foodOf).filter(Boolean); };
function foodRows() {
  const q = plain(fq).split(/\s+/).filter(Boolean), inC = f => !fcat || fcat.split(' ').includes(f.cat), all = [...myFoods(), ...FOODS].filter(inC), pop = FOODPOP.map(foodOf);
  const L = q.length ? all.map(f => { const n = plain(f.n), h = n + ' ' + plain(f.s || ''); return q.every(w => h.includes(w)) ? [f, (n.startsWith(q[0]) ? 0 : 1) + (pop.includes(f) || f.mine ? 0 : 1.2) + (/ (cru|crua)$/.test(n) ? .3 : 0) + n.length / 200] : null; }).filter(Boolean).sort((x, y) => x[1] - y[1]).map(x => x[0]) : fcat ? [...all].sort((x, y) => (pop.includes(x) ? 0 : 1) - (pop.includes(y) ? 0 : 1) || x.n.localeCompare(y.n, 'pt')) : [...new Set([...recent().slice(0, 8), ...myFoods(), ...pop])];
  return L.slice(0, fcat ? 200 : 60).map(f => `<li><button class="item" data-do="weigh:${esc(f.id)}"><span class="g"><b>${esc(f.n)}</b><span class="s mute">${fmt(f.kc, 0)} kcal em 100 g${f.mine ? ', meu alimento' : ''}</span></span>${ic('r')}</button></li>`).join('') || '<li style="padding:16px 0">Nenhum alimento com esse nome' + (fcat ? ' neste grupo' : '') + '. Você pode cadastrar com os dados do rótulo.</li>';
}
function foodPick() { fq = ''; fcat = ''; open(pmeal ? MEALS[pmeal] : 'Pesar alimento', `<input class="in" id="fq" type="search" placeholder="Buscar: arroz, frango, banana" aria-label="Buscar alimento" autocomplete="off" data-in="fq"><div class="chips x">${FCATS.map(([k, n]) => `<button class="chip" data-do="fcat:${k}" aria-pressed="${k === fcat}">${n}</button>`).join('')}</div><ul class="list" id="fl">${foodRows()}</ul><button class="btn alt" data-do="fnew">${ic('plus')}Cadastrar alimento do rótulo</button>`); }
function scaleSvg(n) { return `<svg class="bal" viewBox="0 0 320 178" role="img" aria-label="Balança de cozinha"><g id="pan"><ellipse cx="160" cy="52" rx="62" ry="24" class="fd"/><path d="M66 50h188q-6 34-52 40h-84q-46-6-52-40z" class="bw"/><rect x="100" y="90" width="120" height="8" rx="4" class="pt"/></g><path d="M58 104h204q12 0 15 12l10 44q2 12-10 12H43q-12 0-10-12l10-44q3-12 15-12z" class="bd"/><rect x="92" y="116" width="136" height="42" rx="7" class="lc"/><text id="lcd" x="160" y="147" text-anchor="middle"></text></svg>`; }
function balSheet() {
  const f = bal.f;
  open(esc(f.n), `${scaleSvg()}<div class="row gr"><button class="btn alt" data-do="bg:-10" aria-label="Menos 10 gramas">−10</button><label class="g"><input class="in" id="bg" inputmode="decimal" data-in="bg" value="${fmt(bal.g).replace('.', '')}" aria-label="Peso em gramas"></label><span>g</span><button class="btn alt" data-do="bg:10" aria-label="Mais 10 gramas">+10</button></div>
  <input type="range" id="br" min="0" max="500" step="5" data-in="brg" aria-label="Peso em gramas">
  ${f.m.length ? `<div class="stack"><b>Medidas caseiras</b><div class="chips">${f.m.map(([n, g]) => `<button class="chip" data-do="bm:${+g}">${esc(n)}, ${fmt(g)} g</button>`).join('')}</div><p class="s mute">${f.mine ? 'Toque de novo para somar mais uma.' : `Toque de novo para somar mais uma. Peso médio, segundo ${String(f.id)[0] === 'u' && f.id.length > 4 ? 'o USDA' : 'o IBGE'}.`}</p></div>` : ''}
  <div class="nut" id="nut" aria-live="polite"></div>
  <div class="stack"><b>Refeição</b><div class="chips">${Object.entries(MEALS).map(([k, n]) => `<button class="chip" data-do="bmeal:${k}" aria-pressed="${bal.meal === k}">${n}</button>`).join('')}</div></div><p id="err" role="alert" style="color:var(--tx);font-weight:600"></p>
  <button class="btn" data-do="bsave">${bal.i == null ? 'Adicionar' + (dayOf() === iso() ? ' ao meu dia' : ' em ' + dayName(dayOf()).toLowerCase()) : 'Salvar mudança'}</button>${bal.i == null ? '<button class="btn alt" data-do="fpick">Pesar outro alimento</button>' : '<button class="lk" data-do="bdel">Tirar deste dia</button>'}${f.mine && bal.i == null ? `<button class="lk" data-do="fdel:${esc(f.id)}">Excluir este alimento</button>` : ''}
  <p class="s mute">${f.mine ? 'Valores informados por você.' : String(f.id)[0] === 'u' ? 'Fonte: USDA FoodData Central.' : String(f.id)[0] === 'i' ? 'Fonte: IBGE, Pesquisa de Orçamentos Familiares.' : 'Fonte: TACO, 4ª edição, NEPA/Unicamp.'} O valor real varia com a marca e o preparo.</p>`);
  balDraw();
}
function balDraw(from) {
  const g = bal.g, v = amt(bal.f, g), c = calc(); if (from !== 'bg') $('#bg').value = fmt(g).replace('.', ''); if (from !== 'br') $('#br').value = Math.min(500, g);
  $$('#sheet [data-do^="bm:"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.do === 'bm:' + bal.last)); $('#lcd').textContent = fmt(g) + ' g'; $('#pan').style.transform = `translateY(${Math.min(5, g / 60)}px)`; $('.fd').style.opacity = g ? 1 : 0; $('.fd').setAttribute('ry', 8 + Math.min(30, Math.sqrt(g) * 1.5));
  $('#nut').innerHTML = `<div class="kc"><span class="big">${fmt(v.kc, 0)}</span> kcal${c.minor ? '' : `<br><span class="s">${fmt(v.kc / c.kcal * 100, 0)}% das suas calorias do dia</span>`}</div>${[['Proteína', v.p], ['Carboidrato', v.c], ['Gordura', v.f], ['Fibra', v.fb]].map(([n, x]) => `<div><b>${fmt(x)} g</b><span class="s mute">${n}</span></div>`).join('')}`;
}
function foodNew() {
  open('Alimento do rótulo', form(`<p>Copie os números da tabela nutricional da embalagem.</p><label class="f">Nome<input class="in" id="fn" maxlength="50" value="${esc(fq)}"></label><label class="f">Porção do rótulo, em g ou ml<input class="in" id="fp" inputmode="decimal" value="100"></label><div class="two">${[['fk', 'Calorias (kcal)'], ['fpr', 'Proteína (g)'], ['fc', 'Carboidrato (g)'], ['fg', 'Gordura total (g)'], ['ffb', 'Fibra (g), opcional']].map(([i, n]) => `<label class="f">${n}<input class="in" id="${i}" inputmode="decimal"></label>`).join('')}</div>`, 'fsave', 'Salvar e pesar'));
}

// ---------- telas ----------
let tab = 'hoje', range = 90, hideP = true, filt = { q: '', m: '', eq: '' };
const TABS = [['hoje', 'Hoje', 'home'], ['treino', 'Treino', 'gym'], ['comida', 'Comida', 'food'], ['evolucao', 'Evolução', 'up'], ['corpo', 'Corpo', 'body'], ['perfil', 'Perfil', 'me']];
const V = {
  hoje() {
    const p = P(), pl = PL(), c = calc(), d = new Date(), di = pl.week[d.getDay()], done = sessions().filter(s => iso(new Date(s.t0)) === iso()), act = Store.meta.active;
    const nx = di ?? [1, 2, 3, 4, 5, 6, 7].map(i => pl.week[(d.getDay() + i) % 7]).find(x => x != null) ?? 0, day = pl.list[nx], rest = di == null, sk = streak(), w = weekSess().length, water = D.get('d-' + iso())?.water || 0, ws = weights();
    const cups = Math.ceil(c.water / 250), feat = exOf(day.ex[0]?.id);
    return `<div class="hero"><div class="row sb"><p>${WD[d.getDay()]}, ${d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}${di != null && !done.length && p.time ? `<br><b>Treino às ${esc(p.time)}</b>` : ''}</p><div class="row">${coach ? `<button class="btn y sm" data-do="coach">${ic('chat')}Treinador</button>` : ''}${avatar('tab:perfil', 'Abrir perfil')}</div></div>
    <h1>${act ? 'Seu treino está em andamento' : done.length ? 'Treino de hoje feito' : rest ? 'Hoje é dia de descanso' : `${esc(p.name) || 'Bora'}, hoje é ${esc(day.n[0].toLowerCase() + day.n.slice(1).split(':')[0])}`}</h1>
    ${weekBar()}<p>${w} de ${p.days.length} treinos nesta semana${sk ? `. Sequência de ${sk} ${sk > 1 ? 'semanas completas' : 'semana completa'}` : ''}</p></div>
    ${Conta.on && !Conta.user && !Store.meta.semConta ? '<div class="sec soft"><h2>Não perca seus dados</h2><p>Crie uma conta grátis: se trocar de celular, tudo volta. Você não precisa refazer nada.</p><div class="row wrap" style="margin-top:14px"><button class="btn" data-do="conta:criar">Criar conta</button><button class="lk" data-do="semconta">Agora não</button></div></div>' : ''}<div class="sec"><div class="today"><div class="stage">${media(feat)}</div><div class="stack"><div><h2>${esc(act ? act.n : day.n)}</h2><p class="mute">${act ? 'Continue de onde parou' : `${day.ex.length} exercícios, cerca de ${minOf(day)} min${rest ? '. Próximo da sua ficha' : ''}`}</p></div>
    ${act ? `<button class="btn" data-do="resume">${ic('play')}Continuar treino</button>` : `<button class="btn" data-do="start:${nx}">${ic('play')}${rest || done.length ? 'Treinar mesmo assim' : 'Começar treino'}</button><button class="btn alt" data-do="pickday">Escolher outro treino</button>`}
    </div></div><ul class="list" style="margin-top:22px">${day.ex.map(x => exItem(exOf(x.id), reps(x), 'ex:' + x.id)).join('')}</ul></div>
    <div class="sec"><div class="row sb wrap"><div><h2>Comida de hoje</h2><p><b>${fmt(totOf(foodsOn(iso())).kc, 0)}${c.minor ? ' kcal' : ''}</b>${c.minor ? ' registradas' : ` de ${fmt(c.kcal, 0)} kcal`}</p></div><button class="btn" data-do="fpick:hoje">${ic('plus')}Pesar alimento</button></div></div>
    <div class="sec soft"><div class="cols"><div><h2>Água</h2><p style="margin-bottom:10px"><b>${fmt(water * .25, 2)} L</b> de ${fmt(c.water / 1000, 2)} L sugeridos</p><div class="water">${Array.from({ length: cups }, (_, i) => `<button data-do="water:${i + 1}" class="${i < water ? 'on' : ''}" aria-label="${i + 1} ${i ? 'copos' : 'copo'} de 250 ml" aria-pressed="${i < water}"><svg viewBox="0 0 44 52"><path d="M9 8h26l-3.500 36h-19z"/></svg></button>`).join('')}</div></div>
    <div><h2>Peso de hoje</h2><div class="row"><input class="in g" id="qkg" inputmode="decimal" placeholder="${fmt(c.kg)}" aria-label="Peso em kg"><button class="btn" data-do="qkg">Salvar</button></div><p class="s mute" style="margin-top:10px">${ws.length ? `Último registro: ${fmt(ws.at(-1).kg)} kg em ${br(ws.at(-1).d)}` : 'Pese-se sempre no mesmo horário para comparar melhor.'}</p>
    <button class="btn alt" style="margin-top:12px" data-do="camera">${ic('cam')}Tirar foto de evolução</button></div></div></div>`;
  },
  treino() {
    const pl = PL(), sp = SPLITS.find(s => s.id === pl.split), order = [1, 2, 3, 4, 5, 6, 0];
    return `<div class="hero"><h1>${esc(sp?.n || 'Minha ficha')}</h1><p style="margin:10px auto 16px">${sp ? sp.why : 'Ficha montada por você.'}</p><button class="btn y" data-do="splits">Ver outras divisões</button></div>
    <div class="sec"><h2>Sua semana</h2><ul class="list">${order.map(d => { const i = pl.week[d]; return `<li><button class="item" data-do="${i == null ? 'setday:' + d : 'day:' + i}"><span class="g"><b>${WD[d]}</b><span class="mute">${i == null ? 'Descanso' : esc(pl.list[i].n)}</span></span>${i == null ? '' : `<span class="s mute">${pl.list[i].ex.length} ex. · ${minOf(pl.list[i])} min</span>`}</button></li>`; }).join('')}</ul>
    <div class="row wrap" style="margin-top:14px"><button class="btn alt" data-do="weekedit">Mudar dias da semana</button><button class="btn alt" data-do="newday">${ic('plus')}Criar treino</button><button class="btn alt" data-do="plates">Montar anilhas</button></div></div>
    <div class="sec soft"><div class="row sb"><h2>Biblioteca de exercícios</h2><button class="lk" data-do="newex">Criar exercício</button></div><div class="stack" style="margin-top:12px"><input class="in" id="q" type="search" placeholder="Buscar exercício" aria-label="Buscar exercício" value="${esc(filt.q)}" data-in="q">
    <div class="chips x">${['', ...Object.keys(MUS)].map(m => `<button class="chip" data-do="fm:${m}" aria-pressed="${filt.m === m}">${MUS[m] || 'Todos'}</button>`).join('')}</div><div class="chips x">${['', ...Object.keys(EQ)].map(m => `<button class="chip" data-do="fe:${m}" aria-pressed="${filt.eq === m}">${EQ[m] || 'Qualquer equipamento'}</button>`).join('')}</div><ul class="list" id="lib">${lib()}</ul></div></div>`;
  },
  comida() {
    const c = calc(), d = dayOf(), L = foodsOn(d), t = totOf(L), left = c.kcal - t.kc, y = foodsOn(shift(d, -1));
    return `<div class="hero"><div class="row sb"><button class="ic" data-do="fday:-1" aria-label="Dia anterior">${ic('l')}</button><b>${dayName(d)}</b>${d < iso() ? `<button class="ic" data-do="fday:1" aria-label="Próximo dia">${ic('r')}</button>` : '<span class="ic"></span>'}</div>
    <h1 style="margin-top:10px">${c.minor ? `${fmt(t.kc, 0)} kcal registradas` : left >= 0 ? `Faltam ${fmt(left, 0)} kcal` : `${fmt(-left, 0)} kcal acima da meta`}</h1>${c.minor ? '' : `<p style="margin-top:8px">${fmt(t.kc, 0)} de ${fmt(c.kcal, 0)} kcal ${d === iso() ? 'hoje' : 'no dia'}</p>`}<button class="btn y w" style="margin-top:16px" data-do="fpick">${ic('plus')}Pesar alimento</button></div>
    <div class="sec"><h2>Nutrientes</h2>${c.minor ? `<div class="stats">${[['Proteína', t.p], ['Carboidrato', t.c], ['Gordura', t.f], ['Fibra', t.fb]].map(([n, v]) => `<div><p class="big">${fmt(v, 0)} g</p><p class="mute">${n}</p></div>`).join('')}</div>` : `<div class="fbars">${[['Proteína', t.p, c.prot], ['Carboidrato', t.c, c.carb], ['Gordura', t.f, c.fat], ['Fibra', t.fb, 25]].map(([n, v, m]) => mbar(n, v, m, `${fmt(v, 0)} de ${fmt(m, 0)} g`)).join('')}</div>`}</div>
    <div class="sec soft">${!L.length && y.length ? `<button class="btn alt w" style="margin-bottom:22px" data-do="fcopy">Repetir o dia anterior</button>` : ''}${Object.entries(MEALS).map(([k, n]) => { const M = L.map((x, i) => [x, i]).filter(([x]) => (MEALS[x.meal] ? x.meal : 'lanche') === k); return `<div class="meal"><div class="row"><div class="g"><h3>${n}</h3><p class="s mute">${M.length ? `${fmt(totOf(M.map(x => x[0])).kc, 0)} kcal` : 'Nada registrado'}</p></div><button class="add" data-do="fpick:${k}" aria-label="Adicionar em ${n}">${ic('plus')}</button></div>${M.length ? `<ul class="list">${M.map(([x, i]) => { const v = amt(x, x.g); return `<li><button class="item" data-do="fedit:${i}"><span class="g"><b>${esc(x.n)}</b><span class="s mute">${fmt(x.g)} g. P ${fmt(v.p, 0)}, C ${fmt(v.c, 0)}, G ${fmt(v.f, 0)}</span></span><span>${fmt(v.kc, 0)} kcal</span></button></li>`; }).join('')}</ul>` : ''}</div>`; }).join('')}</div>`;
  },
  evolucao() {
    const ss = sessions(), v = volume(+monday()), W = weights(), c = calc(), cut = iso(addD(new Date(), -range)), pts = W.filter(w => !range || w.d >= cut).map(w => ({ d: w.d, v: w.kg })), ph = photos(), now = new Date(), f = new Date(now.getFullYear(), now.getMonth(), 1), dd = new Set(ss.map(s => iso(new Date(s.t0)))), dl = W.length > 1 ? W.at(-1).kg - W[0].kg : 0;
    const vt = ss.reduce((a, s) => a + (s.vol || 0), 0), recs = [...new Set(ss.flatMap(s => s.ex.map(e => e.id)))].map(id => [id, best1(id)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 6);
    return `<div class="hero"><h1>${ss.length ? `${ss.length} ${ss.length > 1 ? 'treinos registrados' : 'treino registrado'}` : 'Sua evolução começa no primeiro treino'}</h1><div class="stats" style="margin-top:18px"><div><p class="big">${fmt(vt / 1000)} t</p><p class="mute">levantadas no total</p></div><div><p class="big">${streak()}</p><p class="mute">semanas completas seguidas</p></div><div><p class="big">${dl > 0 ? '+' : ''}${fmt(dl)} kg</p><p class="mute">desde o primeiro peso</p></div></div></div>
    <div class="sec"><div class="row sb wrap"><h2>Peso</h2><div class="chips">${[[30, '30 dias'], [90, '90 dias'], [0, 'Tudo']].map(([r, t]) => `<button class="chip" data-do="range:${r}" aria-pressed="${range === r}">${t}</button>`).join('')}</div></div>
    ${pts.length ? lineChart('peso', pts, { unit: 'kg', band: c.minor ? null : [c.ia, c.ib], goal: P().target, label: 'Evolução do peso' }) : '<p class="note" style="margin-top:12px">Nenhum peso neste período.</p>'}${c.minor ? '' : `<p class="s mute">Peso ideal: ${c.ia} a ${c.ib} kg, na faixa verde quando cabe no gráfico.</p>`}<div class="row wrap" style="margin-top:12px"><button class="btn sm" data-do="addkg">Registrar peso</button><button class="btn alt sm" data-do="weights">Ver registros</button></div></div>
    <div class="sec soft"><div class="row sb wrap"><h2>Fotos</h2>${ph.length ? `<button class="lk row" data-do="hidep">${ic('eye')}${hideP ? 'Mostrar' : 'Ocultar'}</button>` : ''}</div>${ph.length ? `<div class="photos ${hideP ? 'hidep' : ''}">${ph.slice().reverse().map(x => `<button data-do="photo:${x.id}" aria-label="Foto de ${br(x.d)}, ${x.pose}"><img src="${x.img}" alt=""><span>${br(x.d)} · ${esc(x.pose)}</span></button>`).join('')}</div>` : '<p>Tire a primeira foto hoje e compare daqui a quatro semanas, com a mesma luz e a mesma pose.</p>'}<div class="row wrap" style="margin-top:14px"><button class="btn" data-do="camera">${ic('cam')}Nova foto</button>${ph.length > 1 ? '<button class="btn alt" data-do="compare">Comparar antes e depois</button>' : ''}</div></div>
    <div class="sec"><div class="cols"><div><h2>Séries por músculo nesta semana</h2>${bodyMap(v)}<div style="margin-top:12px">${Object.entries(v).sort((a, b) => b[1] - a[1]).map(([m, n]) => mbar(MUS[m], n, 20, fmt(n))).join('') || '<p class="mute">Os músculos ganham cor conforme você treina.</p>'}</div><p class="s mute" style="margin-top:8px">Para crescer, de 10 a 20 séries semanais por músculo costuma ser uma boa faixa. Iniciantes evoluem com menos.</p></div>
    <div><h2 style="text-transform:capitalize">${now.toLocaleDateString('pt-BR', { month: 'long' })}</h2><div class="cal">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map(x => `<b class="mute">${x}</b>`).join('')}${'<i></i>'.repeat((f.getDay() + 6) % 7)}${Array.from({ length: new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() }, (_, i) => { const k = iso(new Date(now.getFullYear(), now.getMonth(), i + 1)); return `<span class="${dd.has(k) ? 'on' : ''} ${k === iso() ? 'now' : ''}">${i + 1}</span>`; }).join('')}</div>
    <h2 style="margin:26px 0 8px">Recordes de força</h2>${recs.length ? `<ul class="list">${recs.map(([id, k]) => `<li><button class="item" data-do="ex:${id}"><b class="g">${esc(exOf(id).n)}</b><span>${fmt(k, 0)} kg</span></button></li>`).join('')}</ul><p class="s mute" style="margin-top:8px">Estimativa da carga máxima para uma repetição (fórmula de Epley).</p>` : '<p class="mute">Aparecem depois do primeiro treino com carga.</p>'}</div></div></div>
    <div class="sec soft"><h2>Conquistas</h2><div class="badges">${badges().map(b => `<div class="${b.ok ? '' : 'off'}"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="34" fill="${b.ok ? b.c : 'var(--mute)'}"/><circle cx="36" cy="36" r="24" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><circle cx="36" cy="36" r="5" fill="#fff"/><text x="36" y="24" text-anchor="middle" fill="${b.c === '#ffcb1f' && b.ok ? '#1b1315' : '#fff'}" font-weight="800" font-size="13">${b.k}</text></svg><b>${b.n}</b><br><span class="mute">${b.ok ? 'Conquistada' : b.p}</span></div>`).join('')}</div></div>
    <div class="sec"><h2>Histórico de treinos</h2>${ss.length ? `<ul class="list">${ss.slice(-20).reverse().map(s => `<li><button class="item" data-do="sess:${s.id}"><span class="g"><b>${esc(s.n)}</b><span class="s mute">${br(iso(new Date(s.t0)))} · ${Math.max(1, Math.round((s.t1 - s.t0) / 6e4))} min · ${fmt(s.vol, 0)} kg</span></span>${s.prs ? `<span class="tag">${s.prs} ${s.prs > 1 ? 'recordes' : 'recorde'}</span>` : ''}</button></li>`).join('')}</ul>` : '<p class="mute">Nenhum treino ainda.</p>'}</div>`;
  },
  corpo() {
    const p = P(), c = calc(), ms = measures(), m = ms.at(-1), a = 15, z = 40, X = b => Math.max(0, Math.min(100, (b - a) / (z - a) * 100)), h2 = (p.h / 100) ** 2;
    let bf = null; if (m?.cintura && m?.pescoco && (p.sex === 'm' || m.quadril)) { const L = Math.log10, x = p.sex === 'm' ? 495 / (1.0324 - .19077 * L(m.cintura - m.pescoco) + .15456 * L(p.h)) - 450 : 495 / (1.29579 - .35004 * L(+m.cintura + +m.quadril - m.pescoco) + .221 * L(p.h)) - 450; if (x > 2 && x < 65) bf = x; }
    const wks = p.target && !c.care ? Math.ceil(Math.abs(p.target - c.kg) / (c.kg * (p.target < c.kg ? .006 : .0025))) : 0;
    return `<div class="hero">${c.minor ? '<h1>Seu corpo ainda está em crescimento</h1><p style="margin-top:12px">Antes dos 18 anos, o peso ideal depende de curvas de crescimento. Converse com um pediatra ou nutricionista em vez de usar uma fórmula de adulto.</p>' : `<h1>Seu peso ideal é de ${c.ia} a ${c.ib} kg</h1><p style="margin-top:12px">${falta(c)} Hoje: ${fmt(c.kg)} kg com ${fmt(p.h, 0)} cm.</p>`}</div>
    ${c.minor ? '' : `<div class="sec soft"><h2>IMC ${fmt(c.bmi)}: ${c.lab.toLowerCase()}</h2><div class="scale"><i style="left:${X(c.lo / h2)}%;width:${X(c.hi / h2) - X(c.lo / h2)}%"></i><b style="left:${X(c.bmi)}%"></b><em class="t" style="left:${Math.max(8, Math.min(92, X(c.bmi)))}%">Você</em><em class="u" style="left:${(X(c.lo / h2) + X(c.hi / h2)) / 2}%">IMC saudável</em></div>
    <p>Entre os pesos saudáveis para sua altura, <b>${c.ia} a ${c.ib} kg</b> é a faixa mais próxima do seu corpo hoje e do seu objetivo.${c.old ? ' Para 60 anos ou mais, usamos IMC de 22 a 27.' : ''}</p><p class="s mute" style="margin-top:8px">O IMC não separa músculo de gordura. Quem tem bastante massa muscular pode passar da faixa e estar saudável, por isso acompanhe também cintura, fotos e força.</p>
    <div class="row wrap" style="margin-top:16px"><button class="btn" data-do="target">${p.target ? `Meta: ${fmt(p.target)} kg` : 'Definir meta de peso'}</button>${wks ? `<span>${Math.abs(p.target - c.kg) < .3 ? 'Meta alcançada.' : `Em ritmo saudável, cerca de ${wks} semanas.`}</span>` : ''}</div></div>`}
    <div class="sec"><div class="cols"><div><h2>Calorias e nutrientes por dia</h2>${c.minor ? '<p>Para menores de 18 anos, o cálculo precisa ser feito por um profissional.</p>' : `<p class="big">${fmt(c.kcal, 0)} <small>kcal</small></p><p class="mute" style="margin-bottom:14px">${c.adj < 0 ? 'Déficit moderado para perder gordura' : c.adj > 0 ? 'Pequeno excedente para ganhar massa' : 'Manutenção do peso'}</p>${mbar('Proteína', c.prot * 4, c.kcal, c.prot + ' g')}${mbar('Carboidrato', c.carb * 4, c.kcal, c.carb + ' g')}${mbar('Gordura', c.fat * 9, c.kcal, c.fat + ' g')}<p class="s mute" style="margin-top:10px">Gasto em repouso: ${fmt(c.bmr, 0)} kcal. Gasto diário estimado: ${fmt(c.tdee, 0)} kcal. Ajuste pelo que a balança mostrar em duas a três semanas.</p>`}${p.alert ? '<p class="note y" style="margin-top:12px">Você marcou uma condição de saúde. Mantivemos calorias de manutenção: ajuste a dieta com seu médico ou nutricionista.</p>' : ''}</div>
    <div><h2>Medidas</h2>${m ? `<div class="stats">${MEAS.filter(k => m[k[0]]).map(([k, n]) => { const f = ms.find(x => x[k])?.[k], d = m[k] - f; return `<div><p class="big">${fmt(m[k])}<small> cm</small></p><p class="mute">${n}${d ? ` (${d > 0 ? '+' : ''}${fmt(d)})` : ''}</p></div>`; }).join('')}</div><p class="s mute" style="margin-top:12px">Medido em ${br(m.d)}.</p>` : '<p>Meça cintura, quadril e braço uma vez por mês. É o melhor complemento da balança.</p>'}
    ${bf ? `<p style="margin-top:14px"><b>${fmt(bf)}% de gordura corporal</b>, estimativa pelo método da Marinha dos EUA. A margem de erro é de 3 a 4 pontos.</p>` : ''}${m?.cintura ? `<p style="margin-top:8px">Cintura dividida pela altura: <b>${fmt(m.cintura / p.h, 2)}</b>. ${m.cintura / p.h < .5 ? 'Abaixo de 0,5, sinal favorável.' : 'O ideal é ficar abaixo de 0,5.'}</p>` : ''}<button class="btn" style="margin-top:16px" data-do="measure">Registrar medidas</button></div></div></div>`;
  },
  perfil() {
    const p = P(), st = { conta: 'Seus dados ficam na sua conta e aparecem em qualquer aparelho onde você abrir este app.', local: 'Seus dados estão salvos só neste navegador. Baixe uma cópia de segurança de vez em quando.', cheio: 'O espaço da conta acabou. Apague fotos antigas para voltar a sincronizar.' }[Store.status];
    return `<div class="hero"><div class="row" style="gap:18px">${avatar('avatar', 'Mudar foto de perfil', 1)}<div class="g"><h1>${esc(p.name) || 'Seu perfil'}</h1><p style="margin-top:8px">${GOALS[p.goal]}, ${p.days.length} ${p.days.length > 1 ? 'dias' : 'dia'} por semana, nível ${LEVELS[p.lv].toLowerCase()}</p><button class="txt" data-do="avatar">Mudar foto</button></div></div></div>
    <div class="sec"><h2>Seus dados de treino</h2><ul class="list">${[['Dados pessoais', `${fmt(curKg())} kg, ${fmt(p.h, 0)} cm, ${calc().age} anos`, 0], ['Objetivo', GOALS[p.goal], 2], ['Nível', LEVELS[p.lv], 3], ['Dias de treino', [...p.days].sort((a, b) => (a + 6) % 7 - (b + 6) % 7).map(d => WD[d].slice(0, 3)).join(', '), 4], ['Local e duração', `${PLACES[p.place]}, ${p.min} min`, 5], ['Cuidados', (p.care || []).map(k => CARE[k]).join(', ') || 'Nenhum', 6]].flatMap(r => r[2] === 4 ? [r, ['Horário e aviso', p.time ? `${esc(p.time)}, ${antes(p.warn ?? 30)}` : 'Escolher horário', 'lemb']] : [r]).map(r => `<li><button class="item" data-do="${r[2] === 'lemb' ? 'lemb' : 'editp:' + r[2]}"><span class="g"><b>${r[0]}</b><span class="mute">${r[1]}</span></span><span class="edit">${ic('pen')}Editar</span></button></li>`).join('')}</ul></div>
    <div class="sec"><h2>Aparência</h2><div class="chips" role="group" aria-label="Aparência">${[['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Escuro']].map(([k, n]) => `<button class="chip" data-do="modo:${k}" aria-pressed="${modo === k}">${n}</button>`).join('')}</div><p class="s mute" style="margin-top:10px">Automático segue o modo do seu aparelho.</p></div>
    ${contaSec()}<div class="sec soft"><h2>Cópia de segurança</h2><p>${Conta.user ? 'Se quiser, guarde também um arquivo com tudo.' : st}</p><div class="row wrap" style="margin-top:14px"><button class="btn" data-do="export">Baixar cópia</button><label class="btn alt">Restaurar cópia<input type="file" accept="application/json,.json" id="imp" hidden></label><button class="lk" data-do="wipe">Apagar tudo</button></div></div>
    <div class="sec"><h2>Bom saber</h2><p class="mute">O app dá orientações gerais e não substitui médico, nutricionista ou profissional de educação física. Pare e procure ajuda se sentir dor no peito, tontura ou dor articular forte.</p></div>`;
  }
};
const MEAS = [['cintura', 'Cintura'], ['quadril', 'Quadril'], ['peito', 'Peito'], ['braco', 'Braço'], ['coxa', 'Coxa'], ['panturrilha', 'Panturrilha'], ['pescoco', 'Pescoço']];
const CARE = { j: 'Joelho', o: 'Ombro', l: 'Lombar' };
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-,]/g, ' ').toLowerCase();
const libList = f => allEx().filter(e => (!f.m || e.m === f.m) && (!f.eq || e.eq === f.eq) && (!f.q || norm(e.n + ' ' + MUS[e.m]).includes(norm(f.q))));
const lib = () => libList(filt).map(e => exItem(e, `${MUS[e.m]} · ${EQ[e.eq]}`, 'ex:' + e.id)).join('') || '<li style="padding:18px 0">Nada encontrado. Tente outro nome ou crie o exercício.</li>';
function badges() {
  const ss = sessions(), n = ss.length, t = ss.reduce((a, s) => a + (s.vol || 0), 0) / 1000, sk = streak(), pr = ss.reduce((a, s) => a + (s.prs || 0), 0), R = '#c81d2c', B = '#1f57b8', Y = '#ffcb1f', G = '#17693a', q = (k, nm, c, v, goal, u) => ({ k, n: nm, c, ok: v >= goal, p: `${fmt(Math.min(v, goal), 0)} de ${goal} ${u}` });
  return [q('1', 'Primeiro treino', G, n, 1, 'treino'), q('10', 'Dez treinos', Y, n, 10, 'treinos'), q('50', 'Cinquenta', B, n, 50, 'treinos'), q('100', 'Centenário', R, n, 100, 'treinos'), q('4', 'Mês completo', G, sk, 4, 'semanas'), q('12', 'Trimestre firme', B, sk, 12, 'semanas'), q('10t', 'Dez toneladas', Y, t, 10, 't'), q('100t', 'Cem toneladas', R, t, 100, 't'), q('PR', 'Dez recordes', B, pr, 10, 'recordes'), q('4x', 'Quatro fotos', Y, photos().length, 4, 'fotos')];
}
function render(top) {
  if (!P() || !PL()) return onboard();
  $('#nav').hidden = false; $('#session').classList.remove('solo');
  $('#nav').innerHTML = '<b>Gym Evolution</b>' + TABS.map(([k, n, i]) => `<button data-do="tab:${k}" ${tab === k ? 'aria-current="page"' : ''}>${ic(i)}${n}</button>`).join('');
  const x = $$('.chips.x').map(c => c.scrollLeft); $('#main').innerHTML = V[tab](); $$('#main .chips.x').forEach((c, i) => c.scrollLeft = x[i] || 0);
  if (top) scrollTo(0, 0); drawCharts();
}

// ---------- janelas ----------
const sheet = $('#sheet'), ask = $('#ask'); let onClose = null; const toastEl = $('#toast');
function open(title, html, close) { onClose?.(); onClose = close || null; sheet.innerHTML = `<div class="sh"><h2>${title}</h2>${icb('x', 'close', 'Fechar')}</div><div class="sb2">${html}</div>`; if (!sheet.open) sheet.showModal(); $('.sb2', sheet).scrollTop = 0; drawCharts(); }
// O evento close chega atrasado: a limpeza é feita na hora, e o evento só cobre a tecla Esc.
const tidy = () => { onClose?.(); onClose = null; document.body.append(toastEl); sheet.innerHTML = ''; };
const close = () => { if (sheet.open) { sheet.close(); tidy(); } };
sheet.addEventListener('close', () => { if (!sheet.open && sheet.innerHTML) tidy(); });
sheet.addEventListener('click', e => { if (e.target === sheet) close(); });
const confirmar = (t, yes, txt = '') => new Promise(ok => { ask.innerHTML = `<div class="stack"><h2>${t}</h2>${txt ? `<p>${txt}</p>` : ''}<div class="row"><button class="btn alt g" value="0">Cancelar</button><button class="btn g" value="1">${yes}</button></div></div>`; ask.onclick = e => { const b = e.target.closest('button'); if (b) { ask.close(); ok(b.value === '1'); } }; ask.onclose = () => { if (!ask.open) ok(false); }; ask.showModal(); });
let tt; const toast = m => { const t = toastEl; t.textContent = m; if (sheet.open) sheet.append(t); else document.body.append(t); t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); };

function exSheet(id, back) {
  const e = exOf(id), h = sessions().filter(s => s.ex.some(x => x.id === id)).map(s => ({ d: iso(new Date(s.t0)), sets: s.ex.find(x => x.id === id).sets })), pts = h.map(x => ({ d: x.d, v: Math.round(Math.max(...x.sets.map(e1)) * 10) / 10 })).filter(x => x.v);
  open(esc(e.n), `<div class="stage">${media(e)}</div><p><span class="tag">${MUS[e.m]}</span> ${e.s.length ? 'Também trabalha ' + e.s.map(x => MUS[x].toLowerCase()).join(', ') + '. ' : ''}${EQ[e.eq]}, nível ${LEVELS[e.lv].toLowerCase()}.</p>
  ${credit(e)}<h3>Descanso ideal: ${restTxt(restOf(e, P()))}</h3><p>${RESTWHY[kindOf(e)]} O tempo considera seu objetivo: ${GOALS[P().goal].toLowerCase()}.</p><p class="s mute">Faixas baseadas no <a href="https://pubmed.ncbi.nlm.nih.gov/19204579/" target="_blank" rel="noopener">ACSM</a> e em uma <a href="https://pubmed.ncbi.nlm.nih.gov/39205815/" target="_blank" rel="noopener">análise de 2024</a>. Se ainda estiver sem fôlego, descanse mais.</p>
  ${e.pre ? `<div><h3>Preparação</h3><p>${e.pre}</p></div>` : ''}${e.exe ? `<div><h3>${e.mine ? 'Anotação' : 'Execução'}</h3><p>${esc(e.exe)}</p></div>` : ''}${e.err ? `<div class="note"><h3>Erro mais comum</h3><p>${e.err}</p></div>` : ''}
  ${pts.length ? `<div><h3>Sua força estimada (1 repetição)</h3>${lineChart('ex', pts, { unit: 'kg', label: 'Evolução da força' })}</div>` : ''}${h.length ? `<div><h3>Últimas vezes</h3><ul class="list">${h.slice(-5).reverse().map(x => `<li style="padding:10px 0"><b>${br(x.d)}</b><br>${x.sets.map(s => setTxt(id, s)).join(', ')}</li>`).join('')}</ul></div>` : ''}
  ${back ? '' : `<button class="btn alt" data-do="addto:${id}">${ic('plus')}Adicionar a um treino</button>`}${e.mine ? `<button class="lk" data-do="delex:${id}">Excluir exercício</button>` : ''}`);
}
const setTxt = (id, s) => isTime(id) ? `${s.r} ${isTime(id)}` : s.kg ? `${fmt(s.kg, 2)} kg × ${s.r}` : `${s.r} reps`;
function daySheet(i) {
  const d = PL().list[i], on = Object.entries(PL().week).filter(x => x[1] === i).map(x => WD[x[0]].toLowerCase());
  open(esc(d.n), `<p class="mute">${on.length ? 'Na sua semana: ' + on.join(', ') : 'Fora da semana, disponível em "Escolher outro treino"'}. Cerca de ${minOf(d)} min.</p><button class="btn" data-do="start:${i}">${ic('play')}Começar</button>
  <ul class="list">${d.ex.map((x, j) => exItem(exOf(x.id), reps(x) + ` · descanso ${restTxt(x.rest)}`, `exedit:${i}:${j}`, j ? icb('a', `exup:${i}:${j}`, 'Subir ' + esc(exOf(x.id).n)) : '')).join('')}</ul>
  <button class="btn alt" data-do="pick:add:${i}">${ic('plus')}Adicionar exercício</button><label class="f">Nome do treino<input class="in" value="${esc(d.n)}" data-in="dayname:${i}" maxlength="60"></label>${PL().list.length > 1 ? `<button class="lk" data-do="delday:${i}">Excluir este treino</button>` : ''}`);
}
const editPlan = f => { const p = structuredClone(PL()); f(p); Store.put('plan', p); render(); };
let pickCb = null, pf = { q: '', m: '', eq: '' };
function picker(title, m, cb) { pickCb = cb; pf = { q: '', m: m || '', eq: '' }; open(title, `<input class="in" type="search" placeholder="Buscar exercício" aria-label="Buscar exercício" data-in="pq"><div class="chips x">${['', ...Object.keys(MUS)].map(k => `<button class="chip" data-do="pfm:${k}" aria-pressed="${pf.m === k}">${MUS[k] || 'Todos'}</button>`).join('')}</div><ul class="list" id="pl"></ul>`); pickList(); $('.chips [aria-pressed=true]', sheet)?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
const pickList = () => { const av = ENV[P().place]; $('#pl').innerHTML = libList(pf).sort((a, b) => av.includes(b.eq) - av.includes(a.eq)).map(e => exItem(e, `${MUS[e.m]} · ${EQ[e.eq]}${(P().care || []).some(c => e.ca.includes(c)) ? ' · exige cuidado' : ''}`, 'picked:' + e.id)).join('') || '<li style="padding:18px 0">Nada encontrado.</li>'; };

// ---------- cadastro ----------
let dr = {}, step = 0, single = false;
const blank = () => ({ name: '', sex: '', birth: '', h: '', kg: '', goal: '', lv: 0, days: [1, 3, 5], place: '', min: 60, time: '18:00', care: [], alert: false });
const opt = (k, v, t, s) => `<button class="opt" data-do="set:${k}:${v}" aria-pressed="${String(dr[k]) === String(v)}"><b>${t}</b>${s ? `<span>${s}</span>` : ''}</button>`;
const STEPS = [
  () => `<h1>${single ? 'Dados pessoais' : 'Vamos montar seu treino'}</h1><label class="f">Como quer ser chamado<input class="in" id="f-name" data-in="dr:name" value="${esc(dr.name)}" maxlength="30" autocomplete="given-name"></label><label class="f">Data de nascimento<input class="in" id="f-birth" type="date" data-in="dr:birth" value="${esc(dr.birth)}" max="${iso()}" min="1920-01-01"></label><div class="stack"><b>Sexo biológico</b><div class="two">${opt('sex', 'f', 'Feminino')}${opt('sex', 'm', 'Masculino')}</div><p class="s mute">Usado só nas fórmulas de peso e calorias.</p></div>${single ? `<label class="f">Altura em cm<input class="in" id="f-h" inputmode="decimal" data-in="dr:h" value="${esc(dr.h)}"></label><label class="f">Peso atual em kg<input class="in" id="f-kg" inputmode="decimal" data-in="dr:kg" value="${esc(dr.kg)}"></label>` : ''}`,
  () => `<h1>Altura e peso</h1><p class="mute">Com isso calculamos seu peso ideal.</p><div class="two"><label class="f">Altura em cm<input class="in" id="f-h" inputmode="decimal" data-in="dr:h" value="${esc(dr.h)}" placeholder="170"></label><label class="f">Peso em kg<input class="in" id="f-kg" inputmode="decimal" data-in="dr:kg" value="${esc(dr.kg)}" placeholder="70"></label></div>`,
  () => `<h1>Qual é seu objetivo?</h1><div class="opts">${opt('goal', 'massa', GOALS.massa, 'Mais séries e carga progressiva')}${opt('goal', 'perder', GOALS.perder, 'Musculação com cardio no final')}${opt('goal', 'forca', GOALS.forca, 'Poucas repetições e descanso longo')}${opt('goal', 'saude', GOALS.saude, 'Treino equilibrado com cardio')}</div>`,
  () => `<h1>Há quanto tempo você treina?</h1><div class="opts">${opt('lv', 1, 'Iniciante', 'Menos de 6 meses ou voltando agora')}${opt('lv', 2, 'Intermediário', 'De 6 meses a 2 anos com regularidade')}${opt('lv', 3, 'Avançado', 'Mais de 2 anos e domina os exercícios livres')}</div>`,
  () => `<h1>Quando você treina?</h1><div class="days">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button class="chip" data-do="tday:${d}" aria-pressed="${dr.days.includes(d)}" aria-label="${WD[d]}">${WD[d].slice(0, 3)}</button>`).join('')}</div><p><b>${dr.days.length} ${dr.days.length === 1 ? 'dia' : 'dias'} por semana.</b> ${dr.days.length === 7 ? 'Recomendamos ao menos um dia de descanso: o músculo cresce na recuperação.' : dr.days.length && dr.lv ? 'Divisão sugerida: ' + SPLITS.find(s => s.id === bestSplit(dr)).n.toLowerCase() + '.' : ''}</p>${single ? '' : `<label class="f">Horário do treino<input class="in" id="f-time" type="time" data-in="dr:time" value="${esc(dr.time || '')}"></label><p class="s mute">No fim, você pode colocar um aviso no celular para esse horário.</p>`}`,
  () => `<h1>Onde e por quanto tempo?</h1><div class="opts">${opt('place', 'academia', PLACES.academia, 'Máquinas, barras, polias e halteres')}${opt('place', 'halteres', PLACES.halteres, 'Halteres e um banco ou apoio')}${opt('place', 'corpo', PLACES.corpo, 'Sem equipamento')}</div><b>Tempo por treino</b><div class="chips">${[30, 45, 60, 75].map(m => `<button class="chip" data-do="set:min:${m}" aria-pressed="${dr.min == m}">${m} min</button>`).join('')}</div>`,
  () => `<h1>Algum cuidado especial?</h1><p>Marque onde sente dor ou tem lesão. Tiramos os exercícios que mais exigem dessa região.</p><div class="chips">${Object.entries(CARE).map(([k, n]) => `<button class="chip" data-do="care:${k}" aria-pressed="${dr.care.includes(k)}">${n}</button>`).join('')}</div><button class="opt" data-do="alert" aria-pressed="${dr.alert}"><b>Tenho uma condição de saúde</b><span>Problema cardíaco, pressão alta, dor no peito, tontura ao se exercitar, gestação, pós-parto ou histórico de transtorno alimentar</span></button>${dr.alert ? '<p class="note y">Fale com seu médico antes de começar. Vamos manter calorias de manutenção, sem dieta de déficit.</p>' : ''}`
];
const valid = () => { const y = dr.birth && new Date().getFullYear() - dt(dr.birth).getFullYear(), h = num(dr.h), k = num(dr.kg); const chkH = h >= 120 && h <= 230 ? '' : 'Digite a altura em centímetros, entre 120 e 230.'; return [() => !dr.birth || !(y >= 13 && y <= 100) ? 'Informe uma data de nascimento válida (a partir de 13 anos).' : !dr.sex ? 'Escolha uma opção para as fórmulas.' : single ? chkH || (k >= 30 && k <= 300 ? '' : 'Digite o peso em quilos, entre 30 e 300.') : '', () => chkH || (k >= 30 && k <= 300 ? '' : 'Digite o peso em quilos, entre 30 e 300.'), () => dr.goal ? '' : 'Escolha um objetivo.', () => dr.lv ? '' : 'Escolha seu nível.', () => dr.days.length ? '' : 'Escolha ao menos um dia.', () => dr.place ? '' : 'Escolha onde vai treinar.', () => ''][step](); };
function welcome() {
  $('#nav').hidden = true;
  $('#main').innerHTML = `<div class="hello"><div class="hi1"><p class="logo">Gym Evolution</p><h1>Boas-vindas! Que bom ter você aqui.</h1><p>Não importa se é seu primeiro treino ou se você já treina há anos: aqui você evolui no seu ritmo, um treino de cada vez.</p>
  <ul><li>${ic('gym')}<span>Uma ficha feita para sua rotina</span></li><li>${ic('body')}<span>Seu peso ideal e suas metas</span></li><li>${ic('up')}<span>Fotos, cargas e recordes para ver o progresso</span></li></ul>
  <button class="btn y w" data-do="hello">Vamos começar</button><p class="s">São 7 etapas rápidas para montar seu treino.</p>${Conta.on ? '<button class="btn w" data-do="conta:entrar" style="background:none;color:var(--on);border:2px solid var(--on)">Já tenho conta</button>' : ''}<label class="lk" style="color:var(--on);justify-self:start;cursor:pointer">Já tenho uma cópia salva<input type="file" accept="application/json,.json" id="imp" hidden></label></div><svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="23" fill="#14170f"/><g fill="#c6f432" transform="translate(50 50) rotate(34.4) scale(1.05)"><rect x="-20" y="-3.5" width="40" height="7"/><rect x="-26" y="-19" width="10" height="38" rx="3.5"/><rect x="16" y="-19" width="10" height="38" rx="3.5"/><rect x="-35" y="-12" width="7.5" height="24" rx="3"/><rect x="27.5" y="-12" width="7.5" height="24" rx="3"/></g></svg></div>`;
}
function onboard() {
  if (!dr.days) { dr = { ...blank(), ...(Store.meta.draft?.dr || {}) }; step = Store.meta.draft?.step ?? -1; }
  if (step < 0) return welcome();
  $('#nav').hidden = true; $('#main').innerHTML = `<div class="onb"><div class="prog" role="img" aria-label="Etapa ${step + 1} de 7">${STEPS.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>${STEPS[step]()}<p id="err" role="alert" style="color:var(--tx);font-weight:600"></p><div class="foot"><button class="btn alt" data-do="prev">Voltar</button><button class="btn" data-do="next">${step === 6 ? 'Montar meu treino' : 'Continuar'}</button></div></div>`;
}
const reDr = () => { if (single) $('.sb2', sheet).innerHTML = stepForm(); else { Store.setMeta('draft', { dr, step }); onboard(); } };
const stepForm = () => STEPS[step]().replace(/<h1>.*?<\/h1>/, '') + '<p id="err" role="alert" style="color:var(--tx);font-weight:600"></p><button class="btn" data-do="savep">Salvar</button>';
const clean = () => { const p = { ...P(), ...dr, h: num(dr.h), kg: num(dr.kg), lv: +dr.lv, min: +dr.min, name: dr.name.trim() }; return p; };

// ---------- conta ----------
const CERR = { EMAIL_EXISTS: 'Esse e-mail já tem conta. Toque em "Já tenho conta".', INVALID_LOGIN_CREDENTIALS: 'E-mail ou senha incorretos.', EMAIL_NOT_FOUND: 'E-mail ou senha incorretos.', INVALID_PASSWORD: 'E-mail ou senha incorretos.', INVALID_EMAIL: 'Esse e-mail não parece certo.', WEAK_PASSWORD: 'Use uma senha com pelo menos 8 caracteres.', PASSWORD_DOES_NOT_MEET_REQUIREMENTS: 'Use uma senha mais forte.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Muitas tentativas. Espere alguns minutos.', USER_DISABLED: 'Essa conta foi desativada.', REDE: 'Sem conexão. Confira a internet e tente de novo.', REDE_DADOS: 'Você entrou, mas os dados ainda não sincronizaram. Vamos continuar tentando.', COTA: 'O limite de hoje do serviço acabou. Seus dados continuam neste aparelho.' };
const cErr = e => CERR[e.code] || 'Não deu certo. Tente de novo em instantes.';
function contaSec() {
  if (!Conta.on) return ''; const u = Conta.user;
  if (!u) return '<div class="sec soft"><h2>Sua conta</h2><p>Seus dados estão só neste aparelho. Com uma conta grátis, eles voltam se você trocar de celular.</p><div class="row wrap" style="margin-top:14px"><button class="btn" data-do="conta:criar">Criar conta</button><button class="btn alt" data-do="conta:entrar">Já tenho conta</button></div></div>';
  return `<div class="sec soft"><h2>Sua conta</h2><p style="overflow-wrap:anywhere"><b>${esc(u.email)}</b></p><p id="cst">${contaTxt()}</p><div class="row wrap" style="margin-top:14px">${Conta.state === 'entrar' ? '<button class="btn" data-do="conta:entrar">Entrar de novo</button>' : '<button class="btn alt" data-do="csync">Salvar agora</button>'}<button class="chip" data-do="cfotos" aria-pressed="${!!Store.meta.fotos}">Guardar fotos na conta</button></div><div class="row wrap" style="margin-top:8px;gap:18px"><button class="lk" data-do="sair">Sair</button><button class="lk" data-do="privac">Privacidade</button><button class="lk" data-do="excluir">Excluir conta</button></div></div>`;
}
const contaTxt = () => ({ ok: 'Dados salvos na sua conta.', indo: 'Salvando…', rede: 'Sem conexão com a conta. Os dados estão neste aparelho e sobem depois.', entrar: 'Sua entrada venceu. Seus dados continuam neste aparelho.', cota: 'O limite de hoje do serviço acabou. Os dados estão neste aparelho e sobem depois.' })[Conta.state] || '';
function contaSheet(k) {
  const c = k === 'criar';
  open(c ? 'Criar conta' : 'Entrar', `<p>${c ? 'Seus dados atuais vão junto. Você não precisa refazer nada.' : 'Seus treinos e dados voltam assim que você entrar.'}</p><form class="stack" data-conta="${k}"><label class="f">E-mail<input class="in" type="email" name="e" autocomplete="username" inputmode="email" autocapitalize="none" required value="${esc(Conta.user?.email || '')}"></label><label class="f">Senha${c ? ' (8 caracteres ou mais)' : ''}<input class="in" type="password" name="p" autocomplete="${c ? 'new-password' : 'current-password'}" ${c ? 'minlength="8"' : ''} required></label>${c ? '<label class="row" style="align-items:flex-start;gap:12px"><input type="checkbox" name="ok" required style="width:22px;height:22px;flex:none;margin-top:2px"><span class="s">Aceito guardar meus dados de treino, corpo, saúde e alimentação na internet para usar nesta conta.</span></label>' : ''}<p class="cerr" role="alert" style="color:var(--tx);font-weight:600"></p><button class="btn">${c ? 'Criar conta' : 'Entrar'}</button></form><div class="row wrap" style="gap:18px"><button class="lk" data-do="conta:${c ? 'entrar' : 'criar'}">${c ? 'Já tenho conta' : 'Criar conta'}</button>${c ? '<button class="lk" data-do="privac">Como guardamos seus dados</button>' : '<button class="lk" data-do="esqueci">Esqueci a senha</button>'}</div>`);
}
function privac() { open('Privacidade', '<p><b>O que fica salvo:</b> e-mail, nome, nascimento, sexo, altura, peso, medidas, treinos, alimentação, cuidados de saúde que você marcou e foto de perfil. As fotos de evolução só vão se você ligar essa opção no Perfil.</p><p><b>Onde:</b> no Firebase, serviço do Google. O acesso é feito com seu e-mail e senha, e outras pessoas que usam o app não veem seus dados. Quem administra o app tem acesso técnico ao banco.</p><p><b>Para quê:</b> só para devolver seus dados a você em qualquer aparelho. Não vendemos nem usamos para anúncios.</p><p><b>Como apagar:</b> em Perfil, toque em Excluir conta. Tudo sai da internet na hora.</p><p>Menores de 18 anos devem criar a conta com a autorização de um responsável.</p><button class="btn" data-do="close">Entendi</button>'); }
document.addEventListener('submit', async e => {
  const f = e.target, k = f.dataset?.conta; if (!k) return; e.preventDefault(); const b = $('button.btn', f), m = $('.cerr', f), t = b.textContent; if (b.disabled) return; b.disabled = true; b.textContent = 'Aguarde…'; m.textContent = '';
  const done = txt => { close(); if (P() && PL()) { dr = {}; Store.setMeta('draft'); sess = Store.meta.active || null; } else if (step < 0 || !dr.days) { dr = {}; Store.setMeta('draft', { dr: blank(), step: 0 }); } render(true); toast(txt); };
  try {
    if (k === 'excluir') { await Conta.erase(f.p.value); return done('Conta excluída. Os dados continuam neste aparelho.'); }
    await Conta.login(k, f.e.value.trim(), f.p.value, () => confirmar('Trocar de conta?', 'Trocar', 'Este aparelho guarda dados de outra conta. Eles saem daqui para dar lugar aos da conta nova.'));
    done(k === 'criar' ? 'Conta criada. Dados salvos.' : P() ? 'Pronto, seus dados voltaram.' : 'Você entrou. Agora monte seu treino.');
  } catch (x) { if (x.code === 'REDE_DADOS' || x.code === 'COTA') { if (P()) return done(cErr(x)); } if (x.code !== 'CANCELADO') m.textContent = cErr(x); if (!x.code) console.error(x); b.disabled = false; b.textContent = t; }
});
// ---------- treino em andamento ----------
let sess = null, cur = 0, sel = null, clock, lock, ac;
const saveAct = () => Store.setMeta('active', sess);
function mkEx(x) { const l = lastSets(x.id), g = suggest(x); return { ...x, prev: l || [], up: g?.up || false, sets: Array.from({ length: x.s }, (_, i) => ({ kg: g?.kg ?? l?.[i]?.kg ?? '', r: '', ph: g?.r ?? l?.[i]?.r ?? x.r[0], ok: false })) }; }
function startS(i) { const d = PL().list[i]; if (!d.ex.length) return toast('Adicione exercícios a este treino primeiro.'); sess = { n: d.n, di: i, t0: Date.now(), ex: d.ex.map(mkEx) }; cur = 0; saveAct(); close(); showS(); try { ac ||= new AudioContext(); ac.resume(); } catch { } }
async function showS() { document.body.style.overflow = 'hidden'; $('#session').hidden = false; drawS(); $('#session').scrollTop = 0; clearInterval(clock); clock = setInterval(tickS, 500); try { lock = await navigator.wakeLock?.request('screen'); } catch { } }
function hideS() { $('#session').hidden = true; document.body.style.overflow = ''; clearInterval(clock); lock?.release?.().catch(() => { }); lock = null; if (sess?.rest) clock = setInterval(tickS, 500); render(); }
document.addEventListener('visibilitychange', async () => { if (!document.hidden && sess && !$('#session').hidden) try { lock = await navigator.wakeLock?.request('screen'); } catch { } });
const vg = v => String(v ?? '').replace('.', ',');
function stepper(i, j, k, lab, v, ph) { return `<div class="stp"><span class="lb">${lab}</span><button data-do="stp:${i}:${j}:${k}:-1" aria-label="Diminuir ${lab.toLowerCase()}">−</button><input id="v-${k}" inputmode="${k === 'kg' ? 'decimal' : 'numeric'}" value="${esc(vg(v))}" placeholder="${ph}" data-in="set:${i}:${j}:${k}" aria-label="${lab}"><button data-do="stp:${i}:${j}:${k}:1" aria-label="Aumentar ${lab.toLowerCase()}">+</button></div>`; }
function serie(x, i, t, bw) {
  const nx = x.sets.findIndex(s => !s.ok), j = x.sets[sel] ? sel : nx, s = x.sets[j], T = x.sets.length;
  const bar = `<div class="srs">${x.sets.map((q, n) => `<button class="sr ${q.ok ? 'ok' : ''}" data-do="ssel:${i}:${n}" aria-pressed="${n === j}" aria-label="Série ${n + 1}${q.ok ? ', feita' : ''}">${q.ok ? ic('ok') : n + 1}</button>`).join('')}</div>`;
  if (!s) return bar + '<p><b>Exercício concluído.</b> Para corrigir uma série, toque nela.</p>';
  const p = x.prev[j], hint = s.ok ? 'Série feita. Corrija os valores se precisar.' : p ? `Última vez: ${setTxt(x.id, p)}` : t || bw || j ? '' : 'Primeira vez? Comece com uma carga leve.';
  return `${bar}<div><h3>Série ${j + 1} de ${T}</h3>${hint ? `<p class="s mute">${hint}</p>` : ''}</div>
  ${t ? '' : stepper(i, j, 'kg', bw ? 'Carga extra (kg)' : 'Carga (kg)', s.kg, 0)}${stepper(i, j, 'r', t === 'min' ? 'Minutos' : t ? 'Segundos' : 'Repetições', s.r === '' ? s.ph : s.r, s.ph)}
  ${s.ok ? `<div class="row"><button class="btn big1" data-do="sok:${i}:${j}">Salvar correção</button><button class="lk" data-do="ck:${i}:${j}">Desmarcar</button></div>` : `<button class="btn w big1" data-do="ck:${i}:${j}">${ic('ok')}Concluir série ${j + 1}</button>`}`;
}
function drawS() {
  const tot = sess.ex.reduce((a, x) => a + x.sets.length, 0), dn = sess.ex.reduce((a, x) => a + x.sets.filter(s => s.ok).length, 0);
  $('#session').innerHTML = `<header>${icb('dn', 'min', 'Minimizar treino')}<div class="g"><b>${esc(sess.n)}</b><br><span id="clk">0:00</span> · <span id="cnt">${dn} de ${tot} séries</span></div><button class="btn y sm" data-do="finish">Finalizar</button></header>
  ${dn ? '' : `<div class="ex"><details><summary>Aquecimento de 5 minutos</summary><p style="padding-bottom:14px">Caminhe ou pedale leve por 3 minutos. Depois, faça 10 círculos de braço, 10 agachamentos sem carga e uma ou duas séries leves do primeiro exercício.</p></details></div>`}
  ${sess.ex.map((x, i) => { const e = exOf(x.id), all = x.sets.length && x.sets.every(s => s.ok), t = isTime(x.id), bw = bodyw(e) || t; return `<section class="ex ${all ? 'done' : ''}" id="ex${i}"><button class="item" data-do="cur:${i}" aria-expanded="${cur === i}"><span class="n">${all ? ic('ok') : i + 1}</span><span class="g"><b>${esc(e.n)}</b><span class="s mute">${reps(x)}${x.sets.some(s => s.ok) && !all ? `, ${x.sets.filter(s => s.ok).length} de ${x.sets.length} feitas` : ''}</span></span></button>
  ${cur !== i ? '' : `<div class="stack" style="padding-bottom:20px"><div class="stage" style="max-width:380px;width:100%;margin:auto">${media(e)}</div>${x.up ? '<p class="note y"><b>Hora de subir a carga.</b> Você bateu o topo das repetições em todas as séries da última vez.</p>' : ''}${serie(x, i, t, bw)}<div class="dts"><details><summary>Como fazer</summary><div class="stack">${e.exe ? `<p>${esc(e.exe)}</p>` : ''}${e.err ? `<p><b>Evite:</b> ${e.err}</p>` : ''}<button class="btn alt sm" data-do="how:${i}">Dicas completas</button></div></details><details><summary>Mudar este exercício</summary><div class="stack">${x.rest ? `<p class="s mute">Descanso entre as séries: ${restTxt(x.rest)}. Começa sozinho quando você conclui a série.</p>` : ''}<div class="row wrap"><button class="btn alt sm" data-do="sswap:${i}">${ic('swap')}Trocar</button><button class="btn alt sm" data-do="sadd:${i}">Mais uma série</button>${x.sets.length > 1 ? `<button class="btn alt sm" data-do="srem:${i}">Tirar série</button>` : ''}</div></div></details></div></div>`}</section>`; }).join('')}
  <div class="ex" style="border:0;padding-top:18px"><div class="stack">${dn && dn === tot ? '<p class="note y"><b>Todas as séries feitas.</b> Agora é só finalizar para salvar seu treino.</p>' : ''}<button class="btn w" data-do="finish">${ic('ok')}Finalizar treino</button></div><div class="row wrap" style="margin-top:14px"><button class="btn alt" data-do="pick:sess">${ic('plus')}Exercício</button><button class="lk" data-do="discard">Descartar treino</button></div></div>`; tickS();
}
function beep() { navigator.vibrate?.([200, 100, 200]); try { [0, .25, .5].forEach(t => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.25, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + t + .18); o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + .2); }); } catch { } }
const keepS = () => { const y = $('#session').scrollTop; drawS(); $('#session').scrollTop = y; };
function goRest(i, j) { const x = sess.ex[i]; sess.rest = { end: Date.now() + x.rest * 1000, tot: x.rest, k: i + ':' + j }; $('#rest').hidden = true; }
function nextTxt() { const [ri] = (sess.rest.k || '0:0').split(':').map(Number), o = [...sess.ex.keys()], i = [ri, ...o.slice(ri + 1), ...o.slice(0, ri)].find(n => sess.ex[n]?.sets.some(s => !s.ok)); if (i == null) return ''; return `Depois: série ${sess.ex[i].sets.findIndex(s => !s.ok) + 1} de ${esc(exOf(sess.ex[i].id).n)}`; }
function tickS() {
  if (!sess) { $('#rest').hidden = true; return; } const c = $('#clk'); if (c) c.textContent = mmss((Date.now() - sess.t0) / 1000);
  const r = sess.rest, el = $('#rest'); if (!r) { el.hidden = true; return; } const l = Math.ceil((r.end - Date.now()) / 1000);
  if (l <= 0) { sess.rest = null; saveAct(); el.hidden = true; if (l > -5) { beep(); toast('Descanso terminou. Próxima série!'); } return; }
  if (el.hidden) { el.hidden = false; el.innerHTML = '<i></i><div class="g"><span class="s">Descanso</span><div class="big" role="timer"></div><span class="s nx">' + nextTxt() + '</span></div><button class="ic" data-do="rest:-15" aria-label="Menos 15 segundos"><b>−15</b></button><button class="ic" data-do="rest:15" aria-label="Mais 15 segundos"><b>+15</b></button><button class="btn sm" data-do="rest:0">Pular</button>'; }
  $('.big', el).textContent = mmss(l); $('i', el).style.width = Math.min(100, l / r.tot * 100) + '%';
}
async function finish() {
  const ex = sess.ex.map(x => ({ id: x.id, sets: x.sets.filter(s => s.ok).map(s => ({ kg: num(s.kg) || 0, r: num(s.r) || 0 })) })).filter(x => x.sets.length), miss = sess.ex.reduce((a, x) => a + x.sets.filter(s => !s.ok).length, 0);
  if (!ex.length) return toast('Marque ao menos uma série para finalizar o treino.');
  if (miss && !await confirmar('Finalizar agora?', 'Finalizar', `${miss} ${miss > 1 ? 'séries ficaram' : 'série ficou'} sem marcar e não ${miss > 1 ? 'entram' : 'entra'} no histórico.`)) return;
  const prs = ex.filter(x => { const b = best1(x.id); return b && Math.max(...x.sets.map(e1)) > b + .01; }).map(x => x.id), vol = ex.filter(x => !isTime(x.id)).reduce((a, x) => a + x.sets.reduce((b, s) => b + s.kg * s.r, 0), 0), s = { n: sess.n, t0: sess.t0, t1: Date.now(), ex, vol: Math.round(vol), prs: prs.length };
  Store.put('s-' + s.t0, s); sess = null; Store.setMeta('active'); $('#rest').hidden = true; hideS(); tab = 'hoje'; render(true);
  const n = ex.reduce((a, x) => a + x.sets.length, 0), w = weekSess().length, eqv = [[7500, 'um ônibus'], [1100, 'um carro popular'], [500, 'um piano de cauda'], [180, 'uma moto'], [70, 'uma geladeira']].find(k => vol >= k[0]);
  open('Treino concluído', `<div class="stats"><div><p class="big">${Math.max(1, Math.round((s.t1 - s.t0) / 6e4))}</p><p class="mute">minutos</p></div><div><p class="big">${n}</p><p class="mute">séries</p></div><div><p class="big">${fmt(vol, 0)}</p><p class="mute">kg levantados</p></div></div>${eqv ? `<p>Somando tudo, você levantou mais que o peso de ${eqv[1]}.</p>` : ''}${prs.length ? `<div class="note y"><h3>${prs.length > 1 ? 'Novos recordes' : 'Novo recorde'}</h3><p>${prs.map(i => esc(exOf(i).n)).join(', ')}</p></div>` : ''}${bodyMap(volume(s.t0 - 1))}<p>${w} de ${P().days.length} treinos nesta semana.</p><div class="stack"><b>Como foi o esforço?</b><div class="chips">${['Leve', 'Moderado', 'Pesado', 'No limite'].map(k => `<button class="chip" data-do="rpe:s-${s.t0}:${k}" aria-pressed="false">${k}</button>`).join('')}</div></div><button class="btn" data-do="close">Fechar</button>`);
}

// ---------- câmera ----------
let camMode = 'evo', crop = null, stream, shot, face = 'user', pose = 'Frente';
const sil = '<svg viewBox="0 0 90 120" fill="none" stroke="#c6f432" stroke-width="1" stroke-dasharray="3 2.500"><circle cx="45" cy="20" r="8"/><path d="M40 28l-12 5-4 32 4 1 6-22v24l-1 44h9l3-38 3 38h9l-1-44V44l6 22 4-1-4-32-12-5"/></svg>';
const stop = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; };
function avatarSheet() { camMode = 'avatar'; shot = null; open('Foto de perfil', `<div id="cam"></div>${D.get('avatar') ? '<button class="lk" data-do="avdel">Remover foto atual</button>' : ''}`, () => { stop(); crop = null; }); camIdle(); }
// Enquadramento: arrastar move, o controle aproxima
function cropOpen(u) {
  const im = new Image(); im.onload = () => {
    if (!$('#cam')) return; crop = { im, z: 1, x: 0, y: 0 };
    $('#cam').innerHTML = `<div class="stack"><p class="mute">Arraste a foto para posicionar.</p><canvas id="cv" width="320" height="320" tabindex="0" role="img" aria-label="Enquadramento da foto. Use as setas para mover."></canvas><label class="f">Aproximar<input type="range" id="cz" min="1" max="3" step="0.01" value="1" data-in="cz"></label><div class="row"><button class="btn alt g" data-do="avatar">Trocar</button><button class="btn g" data-do="avsave">Usar esta foto</button></div></div>`;
    const c = $('#cv'); let p = null; c.onpointerdown = e => { p = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); };
    c.onpointermove = e => { if (!p) return; const k = 320 / c.clientWidth; crop.x += (e.clientX - p[0]) * k; crop.y += (e.clientY - p[1]) * k; p = [e.clientX, e.clientY]; cropDraw(); }; c.onpointerup = c.onpointercancel = () => p = null;
    c.onkeydown = e => { const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]; if (d) { e.preventDefault(); crop.x += d[0]; crop.y += d[1]; cropDraw(); } }; cropDraw();
  }; im.src = u;
}
function cropDraw() { const { im, z } = crop, k = Math.max(320 / im.width, 320 / im.height) * z, w = im.width * k, h = im.height * k, mx = (w - 320) / 2, my = (h - 320) / 2; crop.x = Math.max(-mx, Math.min(mx, crop.x)); crop.y = Math.max(-my, Math.min(my, crop.y)); $('#cv').getContext('2d').drawImage(im, 160 - w / 2 + crop.x, 160 - h / 2 + crop.y, w, h); }
// Aviso do treino: evento semanal na agenda, que toca mesmo com o app fechado
const antes = m => m ? `aviso ${m === 60 ? '1 hora' : m + ' min'} antes` : 'aviso na hora';
const trainDays = () => { const w = PL()?.week || {}, d = Object.keys(w).filter(k => w[k] != null).map(Number); return d.length ? d : P().days; };
function agenda() {
  const p = P(), days = trainDays(), [h, m] = p.time.split(':').map(Number), s = new Date(); s.setHours(h, m, 0, 0);
  while (!days.includes(s.getDay()) || s < new Date()) { s.setDate(s.getDate() + 1); s.setHours(h, m, 0, 0); }
  const z = n => String(n).padStart(2, '0'), f = d => `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}T${z(d.getHours())}${z(d.getMinutes())}00`, w = p.warn ?? 30;
  const rule = 'RRULE:FREQ=WEEKLY;BYDAY=' + days.map(d => ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][d]).join(','), e = new Date(+s + (p.min || 60) * 6e4);
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Gym Evolution//PT-BR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', 'UID:treino@gym-evolution', 'SEQUENCE:' + Math.floor(Date.now() / 1000), 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''), 'DTSTART:' + f(s), 'DTEND:' + f(e), rule, 'SUMMARY:Bora treinar!', 'DESCRIPTION:Seu treino está esperando no Gym Evolution.', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Bora treinar!', `TRIGGER:${w ? '-' : ''}PT${w}M`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { }
  return { ics, g: 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: 'Bora treinar!', details: 'Seu treino está esperando no Gym Evolution.', dates: f(s) + '/' + f(e), recur: rule, ...(tz ? { ctz: tz } : {}) }) };
}
function lembSheet() {
  const p = P(), w = p.warn ?? 30, days = [...trainDays()].sort((a, b) => (a + 6) % 7 - (b + 6) % 7).map(d => WD[d].slice(0, 3)).join(', ');
  open('Horário e aviso', `<label class="f">Horário do treino<input class="in" id="lt" type="time" data-in="ltime" value="${esc(p.time || '')}"></label><div class="stack"><b>Avisar</b><div class="chips">${[0, 15, 30, 60].map(m => `<button class="chip" data-do="lwarn:${m}" aria-pressed="${w === m}">${m ? (m === 60 ? '1 hora' : m + ' min') + ' antes' : 'Na hora'}</button>`).join('')}</div></div>${p.time ? `<p>O aviso <b>Bora treinar!</b> fica na agenda do celular e se repete toda semana: ${days}, às <span id="lh">${esc(p.time)}</span>. Ele chega mesmo com o app fechado.</p><button class="btn" data-do="ics">Criar aviso no celular</button><p class="s mute">Baixa um arquivo pequeno. Abra e toque em adicionar.</p><a class="btn alt" href="${esc(agenda().g)}" target="_blank" rel="noopener">Usar a Google Agenda</a><p class="s mute">Na Google Agenda, confira a antecedência do aviso antes de salvar.${p.ics ? ' Mudou o horário ou os dias? Apague o aviso antigo da agenda e crie outro.' : ''}</p>` : '<p class="mute">Escolha um horário para criar o aviso.</p>'}`);
}
async function baixar(fn, data, type) { const dl = await window.claude?.use?.('downloads'); if (dl) await dl.save({ filename: fn, data }); else if (!window.claude) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = fn; a.click(); } else { toast('Não é possível baixar arquivos aqui.'); return false; } return true; }
function camera() { camMode = 'evo'; shot = null; open('Foto de evolução', `<div class="chips">${['Frente', 'Lado', 'Costas'].map(k => `<button class="chip" data-do="pose:${k}" aria-pressed="${pose === k}">${k}</button>`).join('')}</div><div id="cam"></div><p class="s mute">Use a mesma luz, distância e pose. As fotos ficam ${Store.status === 'conta' || Conta.user && Store.meta.fotos ? 'na sua área privada' : 'só neste navegador'}.</p>`, stop); camIdle(); }
const fileBtn = t => `<label class="btn alt g">${t}<input type="file" accept="image/*" id="pfile" hidden></label>`;
const camIdle = (m = '') => { $('#cam').innerHTML = `<div class="stack">${m ? `<p class="note">${m}</p>` : ''}<div class="row wrap"><button class="btn g" data-do="camon">${ic('cam')}Abrir câmera</button>${fileBtn('Escolher foto')}</div></div>`; };
async function camOn() {
  stop(); try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: face, width: { ideal: 1280 }, height: { ideal: 1280 } }, audio: false }); } catch { return $('#cam') && camIdle('A câmera não está disponível aqui. Toque em "Escolher foto": no celular, essa opção também abre a câmera.'); }
  if (!$('#cam')) return stop();
  $('#cam').innerHTML = `<div class="cam"><video autoplay playsinline muted style="${face === 'user' ? 'transform:scaleX(-1)' : ''}"></video>${camMode === 'evo' ? sil : ''}<strong id="cd"></strong></div><div class="row wrap" style="margin-top:12px"><button class="btn g" data-do="snap:0">Tirar agora</button><button class="btn alt g" data-do="snap:5">Em 5 segundos</button>${icb('flip', 'flip', 'Trocar câmera')}</div>`; $('#cam video').srcObject = stream;
}
function shrink(src, w, h, mir) { for (let S = 960, q = .8; ; S *= .85, q = Math.max(.6, q - .05)) { const k = Math.min(1, S / Math.max(w, h)), c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const x = c.getContext('2d'); if (mir) { x.translate(c.width, 0); x.scale(-1, 1); } x.drawImage(src, 0, 0, c.width, c.height); const u = c.toDataURL('image/jpeg', q); if (u.length < 180000) return u; } }
async function snap(s) { const v = $('#cam video'); for (; s > 0; s--) { if (!$('#cd')) return; $('#cd').textContent = s; await new Promise(r => setTimeout(r, 1000)); } if (!stream || !v.videoWidth) return; shot = shrink(v, v.videoWidth, v.videoHeight, face === 'user'); stop(); preview(); }
const preview = () => { if (camMode === 'avatar') return cropOpen(shot); $('#cam').innerHTML = `<div class="cam"><img src="${shot}" alt="Prévia da foto"></div><div class="row" style="margin-top:12px"><button class="btn alt g" data-do="camera">Refazer</button><button class="btn g" data-do="savephoto">Salvar foto</button></div>`; };
function compare() {
  const all = photos(), poses = [...new Set(all.map(p => p.pose))], ps = poses.map(k => all.filter(p => p.pose === k)).sort((a, b) => b.length - a.length)[0], L = ps.length > 1 ? ps : all, o = s => all.map(p => `<option value="${p.id}" ${p.id === s ? 'selected' : ''}>${br(p.d)}, ${esc(p.pose.toLowerCase())}${p.kg ? `, ${fmt(p.kg)} kg` : ''}</option>`).join('');
  open('Antes e depois', `<div class="two"><label class="f">Antes<select class="in" id="ca" data-in="cmp">${o(L[0].id)}</select></label><label class="f">Depois<select class="in" id="cb" data-in="cmp">${o(L.at(-1).id)}</select></label></div><div class="cmp" id="cmp"></div><input type="range" min="0" max="100" value="50" id="cr" data-in="cmpr" aria-label="Deslizar entre antes e depois"><p id="cd2"></p>`); cmpDraw();
}
function cmpDraw() { const a = D.get($('#ca').value), b = D.get($('#cb').value), days = Math.round(Math.abs(dt(b.d) - dt(a.d)) / 864e5); $('#cmp').innerHTML = `<img src="${a.img}" alt="Antes"><img src="${b.img}" alt="Depois" id="top"><i></i>`; $('#cd2').textContent = `${days} ${days === 1 ? 'dia' : 'dias'} de diferença` + (a.kg && b.kg ? `, ${b.kg - a.kg > 0 ? '+' : ''}${fmt(b.kg - a.kg)} kg` : '') + '.'; cmpMove(); }
const cmpMove = () => { const v = $('#cr').value; $('#top').style.clipPath = `inset(0 0 0 ${v}%)`; $('#cmp i').style.left = `calc(${v}% - 1px)`; };

// ---------- treinador com IA ----------
let coach = null, chat = [], abort;
async function initCoach() { try { coach = await window.claude?.use?.('sample') || null; } catch { } if (coach && P() && !sheet.open && tab === 'hoje') render(); }
function coachSheet() { open('Treinador', `<div class="stack" id="msgs" aria-live="polite"></div><div class="chips x">${['Avalie minha semana', 'O que comer antes do treino?', 'Estou estagnado, o que mudo?', 'Tenho só 20 minutos hoje'].map(q => `<button class="chip" data-do="askq:${q}">${q}</button>`).join('')}</div><div class="row"><input class="in g" id="cq" placeholder="Pergunte sobre treino" aria-label="Sua pergunta"><button class="btn" data-do="asksend">Enviar</button></div><p class="s mute">Respostas de IA podem errar. Suas informações de treino vão junto com a pergunta e o uso conta no seu plano do Claude.</p>`, () => abort?.abort()); msgs(); }
function msgs() { const m = $('#msgs'); if (!m) return; m.replaceChildren(...(chat.length ? chat : [{ role: 'assistant', content: 'Oi! Conheço sua ficha, suas cargas e seu objetivo. No que posso ajudar?' }]).map(x => Object.assign(document.createElement('div'), { className: 'msg' + (x.role === 'user' ? ' me' : ''), textContent: x.content }))); m.lastChild.scrollIntoView({ block: 'nearest' }); }
async function askCoach(q) {
  if (!q.trim() || abort) return; const p = P(), c = calc(), pl = PL();
  const ctx = { idade: c.age, sexo: p.sex, altura: p.h, peso: c.kg, meta: p.target, objetivo: GOALS[p.goal], nivel: LEVELS[p.lv], dias: p.days.length, local: PLACES[p.place], minutos: p.min, dores: p.care.map(k => CARE[k]), condicaoSaude: !!p.alert, ficha: pl.list.map(d => ({ nome: d.n, ex: d.ex.map(x => exOf(x.id).n + ' ' + reps(x)) })), ultimosTreinos: sessions().slice(-6).map(s => ({ dia: iso(new Date(s.t0)), nome: s.n, esforco: s.rpe, ex: s.ex.map(x => exOf(x.id).n + ': ' + x.sets.map(k => setTxt(x.id, k)).join(', ')) })) };
  chat.push({ role: 'user', content: q }); const hist = chat.slice(-10), a = { role: 'assistant', content: 'Pensando…' }; chat.push(a); msgs(); abort = new AbortController();
  while (hist[0].role !== 'user') hist.shift();
  const sys = `Você é um treinador de musculação que responde em português do Brasil, em texto simples sem markdown, com no máximo 150 palavras, direto e específico para os dados abaixo. Não diagnostique. Se houver dor forte, dor no peito, gestação, transtorno alimentar ou menor de idade, oriente procurar um profissional e não sugira déficit calórico. Dados da pessoa: ${JSON.stringify(ctx)}\n\nPergunta: `;
  try { const r = await coach([{ role: 'user', content: sys + hist[0].content }, ...hist.slice(1)], { signal: abort.signal, cache: false, onText: ({ text }) => { a.content = text; msgs(); } }); a.content = r.text; }
  catch (e) { chat.pop(); if (e?.name !== 'AbortError' && e?.code !== 'aborted') chat.push({ role: 'assistant', content: e?.code === 'rate_limited' ? 'Muitas perguntas seguidas. Tente de novo em alguns minutos.' : 'Não consegui responder agora. Tente de novo.' }); else chat.pop(); }
  abort = null; msgs();
}

// ---------- anilhas ----------
let bar = 20;
function platesDraw() { const t = num($('#pt').value) || 0, C = { 25: ['#c81d2c', 130], 20: ['#1f57b8', 130], 15: ['#a87a00', 112], 10: ['#17693a', 94], 5: ['#6a5d60', 72], 2.5: ['#1b1315', 56], 1.25: ['#6a5d60', 44] }; let r = (t - bar) / 2, o = []; for (const k of [25, 20, 15, 10, 5, 2.5, 1.25]) while (r >= k - .001 && o.length < 14) { o.push(k); r -= k; } $('#pv').innerHTML = `<u></u>${o.map(k => `<i style="height:${C[k][1]}px;background:${C[k][0]};${k < 5 ? 'font-size:13px;width:34px' : ''}">${fmt(k, 2)}</i>`).join('')}<u></u>`; $('#ptx').textContent = t < bar ? `A barra sozinha já pesa ${bar} kg.` : (o.length ? `Cada lado: ${o.map(k => fmt(k, 2)).join(' + ')} kg.` : 'Só a barra.') + (r > .01 ? ` Faltam ${fmt(r * 2, 2)} kg que não fecham com anilhas comuns.` : ''); }

// ---------- ações ----------
const form = (f, act, lab = 'Salvar') => f + `<p id="err" role="alert" style="color:var(--tx);font-weight:600"></p><button class="btn" data-do="${act}">${lab}</button>`;
const err = m => { const e = $('#sheet #err') || $('#err'); if (e) e.textContent = m; return false; };
const saveKg = (kg, d = iso()) => { Store.put('w-' + d, { d, kg }); render(); toast('Peso salvo.'); };
const A = {
  tab(k) { tab = k; render(true); try { history.replaceState(null, '', '#' + k); } catch { } }, close,
  ex: id => exSheet(id), resume() { sess = Store.meta.active; cur = Math.max(0, sess.ex.findIndex(x => x.sets.some(s => !s.ok))); try { ac ||= new AudioContext(); ac.resume(); } catch { } showS(); },
  async start(i) { if (Store.meta.active && !await confirmar('Começar outro treino?', 'Começar', 'O treino em andamento será descartado.')) return; startS(+i); },
  pickday() { open('Escolher treino', `<div class="opts">${PL().list.map((d, i) => `<button class="opt" data-do="start:${i}"><b>${esc(d.n)}</b><span>${d.ex.length} exercícios, cerca de ${minOf(d)} min</span></button>`).join('')}</div>`); },
  water(n) { const k = 'd-' + iso(), o = D.get(k) || {}; n = +n; Store.put(k, { ...o, water: o.water === n ? n - 1 : n }); render(); },
  qkg() { const k = num($('#qkg').value); if (!(k >= 30 && k <= 300)) return toast('Digite um peso entre 30 e 300 kg.'); saveKg(k); },
  addkg() { open('Registrar peso', form(`<label class="f">Peso em kg<input class="in" id="wk" inputmode="decimal" placeholder="${fmt(curKg())}"></label><label class="f">Data<input class="in" id="wd" type="date" value="${iso()}" max="${iso()}"></label>`, 'wsave')); },
  wsave() { const k = num($('#wk').value), d = $('#wd').value; if (!(k >= 30 && k <= 300)) return err('Digite um peso entre 30 e 300 kg.'); if (!d || d > iso()) return err('Escolha uma data até hoje.'); close(); saveKg(k, d); },
  weights() { open('Registros de peso', `<ul class="list">${weights().reverse().map(w => `<li class="row sb"><span>${br(w.d)} ${w.d.slice(0, 4)}</span><b class="g" style="text-align:right">${fmt(w.kg)} kg</b>${icb('trash', 'wdel:' + w.id, 'Excluir registro de ' + br(w.d))}</li>`).join('')}</ul>`); },
  wdel(id) { if (weights().length < 2) return toast('Mantenha ao menos um peso registrado.'); Store.del(id); render(); A.weights(); },
  range(r) { range = +r; render(); }, hidep() { hideP = !hideP; render(); },
  splits() { const p = P(), b = bestSplit(p); open('Divisões de treino', `<p>Para ${p.days.length} ${p.days.length > 1 ? 'dias' : 'dia'} por semana no nível ${LEVELS[p.lv].toLowerCase()}, a melhor escolha está no topo.</p><div class="opts">${[...SPLITS].sort((x, y) => fit(y, p) - fit(x, p)).map(s => `<button class="opt" data-do="split:${s.id}" aria-pressed="${PL().split === s.id}"><b>${s.n} ${s.id === b ? '<span class="tag">Recomendada</span>' : ''}</b><span>${s.why} Cada músculo: ${s.f.toLowerCase()} por semana.</span></button>`).join('')}</div>`); },
  async split(id) { if (!await confirmar('Trocar a divisão?', 'Trocar', 'Sua ficha atual será refeita. O histórico de treinos continua salvo.')) return; Store.put('plan', buildPlan(P(), id)); close(); render(true); toast('Ficha nova pronta.'); },
  day: i => daySheet(+i),
  setday(d) { open(WD[d], `<p>Dia de descanso. Quer colocar um treino?</p><div class="opts">${PL().list.map((x, i) => `<button class="opt" data-do="setd:${d}:${i}"><b>${esc(x.n)}</b></button>`).join('')}</div>`); },
  setd(d, i) { editPlan(p => i === '' ? delete p.week[d] : p.week[d] = +i); syncDays(); close(); render(); },
  weekedit() { open('Dias da semana', [1, 2, 3, 4, 5, 6, 0].map(d => `<label class="f">${WD[d]}<select class="in" data-in="wk:${d}"><option value="">Descanso</option>${PL().list.map((x, i) => `<option value="${i}" ${PL().week[d] === i ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label>`).join('')); },
  newday() { editPlan(p => p.list.push({ n: 'Meu treino', ex: [] })); daySheet(PL().list.length - 1); },
  async delday(i) { i = +i; if (!await confirmar('Excluir este treino?', 'Excluir')) return; editPlan(p => { p.list.splice(i, 1); for (const d in p.week) if (p.week[d] === i) delete p.week[d]; else if (p.week[d] > i) p.week[d]--; if (!Object.keys(p.week).length) p.week[P().days[0]] = 0; }); syncDays(); close(); render(); },
  exup(i, j) { editPlan(p => { const e = p.list[i].ex; j = +j;[e[j - 1], e[j]] = [e[j], e[j - 1]]; }); daySheet(+i); },
  exedit(i, j) { const x = PL().list[i].ex[j], e = exOf(x.id), t = isTime(x.id); open(esc(e.n), `<div class="stage">${media(e)}</div>` + form(`<div class="two"><label class="f">Séries<input class="in" id="xs" inputmode="numeric" value="${x.s}"></label><label class="f">Descanso (s), ideal ${restOf(e, P())}<input class="in" id="xr" inputmode="numeric" value="${x.rest}"></label><label class="f">${t === 'min' ? 'Minutos' : t ? 'Segundos' : 'Repetições'}, de<input class="in" id="xa" inputmode="numeric" value="${x.r[0]}"></label><label class="f">até<input class="in" id="xb" inputmode="numeric" value="${x.r[1]}"></label></div>`, `exsave:${i}:${j}`) + `<div class="row wrap"><button class="btn alt g" data-do="pick:swap:${i}:${j}">${ic('swap')}Trocar</button><button class="btn alt g" data-do="exdel:${i}:${j}">${ic('trash')}Tirar</button></div><button class="lk" data-do="ex:${x.id}">Ver execução e vídeo</button>`); },
  exsave(i, j) { const [s, r, a, b] = ['xs', 'xr', 'xa', 'xb'].map(k => Math.round(num($('#' + k).value))); if (!(s >= 1 && s <= 12)) return err('Use de 1 a 12 séries.'); if (!(r >= 0 && r <= 600)) return err('Use de 0 a 600 segundos de descanso.'); if (!(a >= 1 && b >= a && b <= 300)) return err('Confira a faixa: o segundo número deve ser maior ou igual ao primeiro.'); editPlan(p => Object.assign(p.list[i].ex[j], { s, rest: r, r: [a, b] })); daySheet(+i); },
  exdel(i, j) { editPlan(p => p.list[i].ex.splice(j, 1)); daySheet(+i); },
  pick(k, i, j) { if (k === 'add') picker('Adicionar exercício', '', id => { editPlan(p => p.list[i].ex.push(dose(exOf(id), P()))); daySheet(+i); }); else if (k === 'swap') picker('Trocar por', exOf(PL().list[i].ex[j].id).m, id => { editPlan(p => p.list[i].ex[j] = isTime(id) || isTime(p.list[i].ex[j].id) ? dose(exOf(id), P()) : { ...p.list[i].ex[j], id }); daySheet(+i); }); else picker('Adicionar ao treino', '', id => { sess.ex.push(mkEx(dose(exOf(id), P()))); cur = sess.ex.length - 1; sel = null; saveAct(); close(); drawS(); $('#ex' + cur).scrollIntoView(); }); },
  picked: id => pickCb(id), pfm(m) { pf.m = m; $$('#sheet [data-do^=pfm]').forEach(b => b.setAttribute('aria-pressed', b.dataset.do === 'pfm:' + m)); pickList(); },
  addto(id) { open('Adicionar a qual treino?', `<div class="opts">${PL().list.map((d, i) => `<button class="opt" data-do="addx:${id}:${i}"><b>${esc(d.n)}</b></button>`).join('')}</div>`); },
  addx(id, i) { if (PL().list[i].ex.some(x => x.id === id)) return toast('Esse exercício já está nesse treino.'); editPlan(p => p.list[i].ex.push(dose(exOf(id), P()))); close(); toast('Exercício adicionado.'); },
  fm(m) { filt.m = m; render(); }, fe(m) { filt.eq = m; render(); },
  newex() { open('Criar exercício', form(`<label class="f">Nome<input class="in" id="nn" maxlength="60"></label><label class="f">Músculo principal<select class="in" id="nm">${Object.entries(MUS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label><label class="f">Equipamento<select class="in" id="ne">${Object.entries(EQ).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label><label class="f">Anotação<textarea class="in" id="no" maxlength="400"></textarea></label>`, 'nxsave')); },
  nxsave() { const n = $('#nn').value.trim(); if (!n) return err('Dê um nome ao exercício.'); Store.put('x-' + uid(), { n, m: $('#nm').value, eq: $('#ne').value, nota: $('#no').value.trim() }); close(); render(); toast('Exercício criado.'); },
  async delex(id) { if (!await confirmar('Excluir exercício?', 'Excluir', 'Ele sai das fichas. O histórico continua salvo.')) return; editPlan(p => p.list.forEach(d => d.ex = d.ex.filter(x => x.id !== id))); Store.del(id); close(); render(); },
  plates() { open('Montar anilhas', `<div class="two"><label class="f">Peso total em kg<input class="in" id="pt" inputmode="decimal" value="60" data-in="pt"></label><div class="stack"><b class="s">Barra</b><div class="chips">${[20, 15, 10].map(b => `<button class="chip" data-do="bar:${b}" aria-pressed="${bar === b}">${b}</button>`).join('')}</div></div></div><div class="plates" id="pv"></div><p id="ptx"></p>`); platesDraw(); }, bar(b) { bar = +b; $$('#sheet [data-do^=bar]').forEach(x => x.setAttribute('aria-pressed', x.dataset.do === 'bar:' + b)); platesDraw(); },
  sess(id) { const s = D.get(id); open(esc(s.n), `<p class="mute">${new Date(s.t0).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}, ${Math.max(1, Math.round((s.t1 - s.t0) / 6e4))} min${s.rpe ? ', esforço ' + esc(s.rpe.toLowerCase()) : ''}. ${fmt(s.vol, 0)} kg levantados.</p><ul class="list">${s.ex.map(x => `<li style="padding:10px 0"><b>${esc(exOf(x.id).n)}</b><br><span>${x.sets.map(k => setTxt(x.id, k)).join(', ')}</span></li>`).join('')}</ul><button class="lk" data-do="sdel:${id}">Excluir treino</button>`); },
  async sdel(id) { if (await confirmar('Excluir este treino do histórico?', 'Excluir', 'Não dá para desfazer.')) { Store.del(id); close(); render(); } },
  rpe(id, k) { Store.put(id, { ...D.get(id), rpe: k }); $$('#sheet [data-do^=rpe]').forEach(b => b.setAttribute('aria-pressed', b.textContent === k)); },
  // corpo
  target() { const c = calc(); open('Meta de peso', form(`<p>Sugestão para você: de ${c.ia} a ${c.ib} kg.</p><label class="f">Meta em kg<input class="in" id="tg" inputmode="decimal" value="${P().target || ''}" placeholder="${c.kg > c.ib ? c.ib : c.ia}"></label>`, 'tsave') + (P().target ? '<button class="lk" data-do="tdel">Remover meta</button>' : '')); },
  tsave() { const c = calc(), t = num($('#tg').value); if (!t) return err('Digite a meta em kg.'); if (t < c.lo) return err(`Abaixo de ${fmt(c.lo)} kg sai da faixa saudável para sua altura. Escolha um valor maior.`); if (t > 300) return err('Digite um valor até 300 kg.'); Store.put('profile', { ...P(), target: t }); close(); render(); }, tdel() { Store.put('profile', { ...P(), target: null }); close(); render(); },
  measure() { const m = measures().at(-1) || {}; open('Registrar medidas', form(`<p class="mute">Em centímetros. Preencha só as que quiser. Cintura, pescoço e quadril permitem estimar a gordura corporal.</p><div class="two">${MEAS.map(([k, n]) => `<label class="f">${n}<input class="in" id="ms-${k}" inputmode="decimal" placeholder="${m[k] ? fmt(m[k]) : ''}"></label>`).join('')}</div>`, 'msave')); },
  msave() { const o = { ...(D.get('m-' + iso()) || {}), d: iso() }; let n = 0; for (const [k, nm] of MEAS) { const t = $('#ms-' + k).value.trim(); if (!t) continue; const v = num(t); if (!(v >= 10 && v <= 250)) return err(`Confira ${nm.toLowerCase()}: use centímetros.`); o[k] = v; n++; } if (!n) return err('Preencha ao menos uma medida.'); const l = measures().at(-1) || {}; Store.put('m-' + iso(), { ...l, id: undefined, ...o }); close(); render(); toast('Medidas salvas.'); },
  // perfil
  editp(s) { single = true; step = +s; dr = structuredClone(P()); dr.kg = curKg(); open(['Dados pessoais', '', 'Objetivo', 'Nível', 'Dias de treino', 'Local e duração', 'Cuidados'][s], stepForm(), () => { single = false; }); },
  async savep() { const v = valid(); if (v) return err(v); const p = clean(), re = step >= 2, st = step; Store.put('profile', p); if (!st && p.kg !== curKg()) Store.put('w-' + iso(), { d: iso(), kg: p.kg }); close(); render(); if (!re) toast('Dados salvos.'); if (re && await confirmar('Refazer a ficha com essa mudança?', 'Refazer', 'Montamos uma nova ficha para o seu perfil. O histórico continua salvo.')) { Store.put('plan', buildPlan(p, st === 4 || !SPLITS.some(s => s.id === PL().split) ? bestSplit(p) : PL().split)); render(); toast('Ficha atualizada.'); } else if (st === 4) { editPlan(pl => { const o = pl.week; pl.week = {}; p.days.forEach((d, i) => pl.week[d] = o[d] ?? i % pl.list.length); }); } },
  set(k, v) { dr[k] = k === 'lv' || k === 'min' ? +v : v; reDr(); }, tday(d) { d = +d; dr.days = dr.days.includes(d) ? dr.days.filter(x => x !== d) : [...dr.days, d]; reDr(); }, care(k) { dr.care = dr.care.includes(k) ? dr.care.filter(x => x !== k) : [...dr.care, k]; reDr(); }, alert() { dr.alert = !dr.alert; reDr(); },
  again() { location.reload(); }, conta: k => contaSheet(k), semconta() { Store.setMeta('semConta', 1); render(); }, privac, csync() { Conta.sync(); },
  async cfotos() { const v = !Store.meta.fotos; if (v && !await confirmar('Guardar as fotos na conta?', 'Guardar', 'Suas fotos de evolução também ficarão salvas na internet, na sua área privada.')) return; Store.setMeta('fotos', v || undefined); render(); Conta.sync(); },
  async sair() { await Conta.sync(); const n = Conta.pending(), f = n.filter(x => x.startsWith('p-')).length; if (!await confirmar('Sair da conta?', 'Sair', (f ? `${f} ${f > 1 ? 'fotos estão' : 'foto está'} só neste aparelho e ${f > 1 ? 'serão apagadas' : 'será apagada'}. ` : '') + (n.length > f ? 'Há registros que ainda não foram salvos na conta e serão perdidos. ' : '') + 'Os dados saem deste aparelho e voltam quando você entrar de novo.')) return; await Conta.logout(); sess = null; $('#rest').hidden = true; dr = {}; step = -1; tab = 'hoje'; render(true); },
  excluir() { open('Excluir conta', '<p>Isso apaga sua conta e tudo que está salvo na internet. Não dá para desfazer. Os dados deste aparelho continuam aqui.</p><form class="stack" data-conta="excluir"><label class="f">Sua senha<input class="in" type="password" name="p" autocomplete="current-password" required></label><p class="cerr" role="alert" style="color:var(--tx);font-weight:600"></p><button class="btn">Excluir conta</button></form>'); },
  async esqueci() { const e = $('#sheet [name=e]'), m = $('#sheet .cerr'); if (!e.checkValidity() || !e.value) { m.textContent = 'Digite seu e-mail acima e toque de novo.'; return; } try { await Conta.forgot(e.value.trim()); m.textContent = 'Se esse e-mail tiver conta, enviamos um link para criar outra senha. Olhe também no spam.'; } catch (x) { m.textContent = cErr(x); } }, hello() { step = 0; reDr(); scrollTo(0, 0); }, prev() { step--; reDr(); scrollTo(0, 0); },
  next() { const v = valid(); if (v) return err(v); if (step < 6) { step++; reDr(); return scrollTo(0, 0); } const p = clean(); p.since = iso(); Store.put('profile', p); Store.put('w-' + iso(), { d: iso(), kg: p.kg }); Store.put('plan', buildPlan(p, bestSplit(p))); Store.setMeta('draft'); tab = 'hoje'; render(true); const c = calc(), sp = SPLITS.find(s => s.id === PL().split); open('Seu plano está pronto', `${c.minor ? '' : `<div><p class="mute">Seu peso ideal</p><p class="big">${c.ia} a ${c.ib} <small>kg</small></p><p>Hoje você está com ${fmt(c.kg)} kg. ${falta(c)}</p></div>`}<div><p class="mute">Sua divisão</p><h2>${sp.n}</h2><p style="margin-top:6px">${sp.why}</p></div>${c.minor ? '' : `<p>Consumo sugerido: <b>${fmt(c.kcal, 0)} kcal</b> e <b>${c.prot} g de proteína</b> por dia.</p>`}<button class="btn" data-do="close">Ver meu treino</button>${Conta.on && !Conta.user ? '<button class="btn alt" data-do="conta:criar">Criar conta para não perder seus dados</button>' : ''}<button class="btn y" data-do="lemb">Me avise na hora do treino</button><button class="btn alt" data-do="camera">${ic('cam')}Tirar foto do primeiro dia</button>`); },
  async export() { const s = JSON.stringify({ app: 'anilha', v: 1, docs: [...D] }), fn = `gym-evolution-${iso()}.json`; try { const dl = await window.claude?.use?.('downloads'); if (dl) await dl.save({ filename: fn, data: s }); else if (!window.claude) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'application/json' })); a.download = fn; a.click(); } else toast('Não é possível baixar arquivos aqui.'); } catch { toast('O arquivo não foi salvo.'); } },
  async wipe() { if (await confirmar('Apagar todos os seus dados?', 'Apagar tudo', (Conta.user ? 'Isso vale também para os dados salvos na sua conta. ' : '') + 'Treinos, pesos, medidas e fotos serão apagados e não dá para desfazer.')) { sess = null; Store.wipe(); dr = {}; step = -1; tab = 'hoje'; render(true); } },
  // sessão
  min: hideS, finish, ssel(i, j) { const n = sess.ex[i].sets.findIndex(s => !s.ok); sel = +j === n ? null : +j; keepS(); }, sok(i, j) { const s = sess.ex[i].sets[j]; if (!(num(s.r) > 0)) return toast('Informe quantas repetições fez.'); sel = null; saveAct(); keepS(); },
  stp(i, j, k, d) { const s = sess.ex[i].sets[j], t = isTime(sess.ex[i].id), v = num(k === 'r' && s.r === '' ? s.ph : s[k]) || 0, up = +d > 0, st = k === 'r' ? (t && t !== 'min' ? 5 : 1) : (up ? v < 10 : v <= 10) ? 1 : 2.5; s[k] = Math.max(k === 'r' ? 1 : 0, Math.round((v + st * d) * 100) / 100); $('#v-' + k).value = vg(s[k]); saveAct(); },
  cur(i) { sel = null; cur = cur === +i ? -1 : +i; drawS(); if (cur >= 0) $('#ex' + cur).scrollIntoView({ block: 'start' }); $('#session').scrollTop -= 70; },
  ck(i, j) { sel = null; const x = sess.ex[i], s = x.sets[j]; if (s.ok) { s.ok = false; if (sess.rest?.k === i + ':' + j) sess.rest = null; } else { if (s.r === '') s.r = s.ph; if (!(num(s.r) > 0)) return toast('Informe quantas repetições fez.'); s.ok = true; const b = best1(x.id), v = e1({ kg: num(s.kg) || 0, r: num(s.r) }); if (b && v > b + .01 && !x.pr) { x.pr = 1; toast('Recorde novo neste exercício!'); } const nx = x.sets[+j + 1]; if (nx && !nx.ok) { nx.kg = s.kg; } if (x.sets.every(k => k.ok)) { const n = sess.ex.findIndex(k => k.sets.some(q => !q.ok)); cur = n < 0 ? +i : n; } if (x.rest && sess.ex.some(k => k.sets.some(q => !q.ok))) goRest(+i, +j); else sess.rest = null; } saveAct(); const y = $('#session').scrollTop; drawS(); if (cur !== +i) { $('#ex' + cur).scrollIntoView({ block: 'start' }); $('#session').scrollTop -= 70; } else $('#session').scrollTop = y; },
  sadd(i) { sel = null; const x = sess.ex[i], l = x.sets.at(-1); x.sets.push({ kg: l?.kg ?? '', r: '', ph: l?.ph ?? x.r[0], ok: false }); saveAct(); drawS(); }, srem(i) { sel = null; sess.ex[i].sets.pop(); saveAct(); drawS(); },
  how: i => exSheet(sess.ex[i].id, true), sswap(i) { picker('Trocar por', exOf(sess.ex[i].id).m, id => { const o = sess.ex[i]; sess.ex[i] = mkEx(isTime(id) || isTime(o.id) ? dose(exOf(id), P()) : { id, s: o.s, r: o.r, rest: o.rest }); saveAct(); close(); drawS(); }); },
  rest(n) { n = +n; if (!sess?.rest) return; if (n) { sess.rest.end += n * 1000; sess.rest.tot = Math.max(sess.rest.tot, (sess.rest.end - Date.now()) / 1000); } else sess.rest = null; saveAct(); tickS(); },
  async discard() { if (await confirmar('Descartar este treino?', 'Descartar', 'As séries marcadas não serão salvas.')) { sess = null; Store.setMeta('active'); $('#rest').hidden = true; hideS(); } },
  // fotos
  avatar: avatarSheet, avsave() { Store.put('avatar', { img: $('#cv').toDataURL('image/jpeg', .85) }); close(); render(); toast('Foto de perfil salva.'); }, async avdel() { if (await confirmar('Remover a foto de perfil?', 'Remover')) { Store.del('avatar'); close(); render(); } },
  modo(m) { setModo(m); try { localStorage.setItem('modo', modo); } catch { } Store.setMeta('modo', modo); $$('[data-do^="modo:"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.do === 'modo:' + modo)); },  fpick(h) { if (h === 'hoje') fday = null; pmeal = MEALS[h] ? h : null; foodPick(); }, fcat(k) { fcat = k; $$('#sheet [data-do^="fcat:"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.do === 'fcat:' + k)); $('#fl').innerHTML = foodRows(); }, fday(n) { const d = shift(dayOf(), +n); fday = d >= iso() ? null : d; render(true); },
  weigh(id) { const f = foodOf(id); if (!f) return; bal = { f, g: f.m[0]?.[1] || 100, last: f.m[0]?.[1], meal: pmeal || (bal?.meal && bal.t > Date.now() - 6e5 ? bal.meal : mealNow()), t: Date.now() }; balSheet(); },
  fedit(i) { const x = foodsOn(dayOf())[i], o = foodOf(x.id); bal = { f: { ...x, m: o?.m || [], mine: o ? o.mine : String(x.id).startsWith('f-') }, g: x.g, meal: x.meal, i: +i }; balSheet(); },
  bg(n) { bal.g = Math.max(0, Math.min(5000, Math.round((bal.g + +n) * 10) / 10)); balDraw(); }, bm(g) { if (bal.last === +g) bal.g += +g; else { bal.g = +g; bal.last = +g; } balDraw(); },
  bmeal(k) { bal.meal = k; $$('#sheet [data-do^="bmeal:"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.do === 'bmeal:' + k)); },
  bsave() { if (!(bal.g > 0)) return err('Informe o peso em gramas.'); const d = dayOf(), L = [...foodsOn(d)], f = bal.f, x = { id: f.id, n: f.n, g: bal.g, meal: bal.meal, kc: f.kc, p: f.p, c: f.c, f: f.f, fb: f.fb || 0 }; if (bal.i == null) L.push(x); else L[bal.i] = x; saveFoods(d, L); bal.t = Date.now(); close(); render(); toast(bal.i == null ? 'Alimento adicionado.' : 'Mudança salva.'); },
  bdel() { const d = dayOf(); saveFoods(d, foodsOn(d).filter((_, i) => i !== bal.i)); close(); render(); toast('Alimento retirado.'); },
  fcopy() { const d = dayOf(); saveFoods(d, structuredClone(foodsOn(shift(d, -1)))); render(); toast('Dia repetido.'); }, fnew: foodNew,
  fsave() { const v = k => num($('#' + k).value), n = $('#fn').value.trim(), po = v('fp'), k = v('fk'), p = v('fpr') ?? 0, c = v('fc') ?? 0, g = v('fg') ?? 0, fb = v('ffb') ?? 0; if (!n) return err('Dê um nome ao alimento.'); if (!(po > 0 && po <= 5000)) return err('Informe o tamanho da porção em gramas.'); if (k == null || Math.min(k, p, c, g, fb) < 0) return err('Informe as calorias da porção.'); if (p + c + g > po * 1.05) return err('Proteína, carboidrato e gordura somam mais que a porção. Confira os números.'); if (k > po * 9.5) return err('As calorias estão altas demais para essa porção. Confira os números.'); const h = x => Math.round(x / po * 1e4) / 100, id = 'f-' + Date.now().toString(36); Store.put(id, { n, kc: h(k), p: h(p), c: h(c), f: h(g), fb: h(fb), m: [['porção', po]] }); A.weigh(id); },
  async fdel(id) { if (await confirmar('Excluir este alimento?', 'Excluir', 'O que você já registrou nos dias continua salvo.')) { Store.del(id); close(); render(); } },
  lemb: lembSheet, lwarn(m) { Store.put('profile', { ...P(), warn: +m }); render(); lembSheet(); }, async ics() { try { if (await baixar('bora-treinar.ics', agenda().ics, 'text/calendar')) { Store.put('profile', { ...P(), ics: 1 }); toast('Arquivo salvo. Abra para adicionar à agenda.'); } } catch { toast('O arquivo não foi salvo. Tente a Google Agenda.'); } },
  camera, camon: camOn, snap: s => snap(+s), flip() { face = face === 'user' ? 'environment' : 'user'; camOn(); }, pose(k) { pose = k; $$('#sheet [data-do^=pose]').forEach(b => b.setAttribute('aria-pressed', b.textContent === k)); },
  savephoto() { const t = Date.now(); Store.put('p-' + t.toString(36), { t, d: iso(), pose, img: shot, kg: curKg() }); close(); tab = 'evolucao'; render(); toast('Foto salva.'); },
  photo(id) { const x = D.get(id); open(`${br(x.d)}, ${esc(x.pose.toLowerCase())}`, `<div class="cam"><img src="${x.img}" alt="Foto de evolução"></div>${x.kg ? `<p>Peso no dia: <b>${fmt(x.kg)} kg</b></p>` : ''}<button class="lk" data-do="pdel:${id}">Excluir foto</button>`); }, async pdel(id) { if (await confirmar('Excluir esta foto?', 'Excluir', 'Não dá para desfazer.')) { Store.del(id); close(); render(); } }, compare,
  coach: coachSheet, askq: q => askCoach(q), asksend() { const q = $('#cq'); const v = q.value; q.value = ''; askCoach(v); }
};
const syncDays = () => Store.put('profile', { ...P(), days: Object.keys(PL().week).map(Number) });
document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (!b) return; const [k, ...a] = b.dataset.do.split(':'); A[k]?.(...a); });
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return; if (e.target.id === 'cq') A.asksend(); else if (e.target.id === 'qkg') A.qkg(); else if (e.target.closest('.onb')) A.next(); else if (e.target.matches('.sets input')) e.target.blur(); else if (!e.target.dataset.in) $('#sheet .btn:not(.alt)')?.click(); });
const N = {
  q(v) { filt.q = v; $('#lib').innerHTML = lib(); }, pq(v) { pf.q = v; pickList(); }, dr(v, k) { dr[k] = v; if (!single) Store.setMeta('draft', { dr, step }); }, pt: platesDraw, cmp: cmpDraw, cmpr: cmpMove, fq(v) { fq = v; $('#fl').innerHTML = foodRows(); }, bg(v) { const n = num(v); bal.g = n > 0 ? Math.min(5000, n) : 0; bal.last = null; balDraw('bg'); }, brg(v) { bal.g = +v; bal.last = null; balDraw('br'); }, ltime(v) { if (!/^\d\d:\d\d$/.test(v)) return; const had = P().time; Store.put('profile', { ...P(), time: v }); render(); if (!had) lembSheet(); else { const g = $('#sheet a[href*="calendar.google"]'); if (g) { g.href = agenda().g; $('#lh').textContent = v; } } }, cz(v) { const o = crop.z; crop.z = +v; crop.x *= crop.z / o; crop.y *= crop.z / o; cropDraw(); },
  set(v, i, j, k) { sess.ex[i].sets[j][k] = v; saveAct(); }, wk(v, d) { editPlan(p => { if (v === '') delete p.week[d]; else p.week[d] = +v; }); syncDays(); render(); }
};
document.addEventListener('input', e => { const k = e.target.dataset?.in; if (!k) return; const [f, ...a] = k.split(':'); N[f]?.(e.target.value, ...a); });
document.addEventListener('change', async e => {
  const f = e.target.files?.[0]; if (e.target.dataset?.in?.startsWith('dayname')) { const i = e.target.dataset.in.split(':')[1], v = e.target.value.trim(); if (v) { editPlan(p => p.list[i].n = v); daySheet(+i); } return; } if (!f) return;
  if (e.target.id === 'pfile') { const im = new Image(); im.onload = () => { stop(); shot = shrink(im, im.naturalWidth, im.naturalHeight); URL.revokeObjectURL(im.src); if ($('#cam')) preview(); }; im.onerror = () => toast('Não consegui abrir essa imagem. Use JPG ou PNG.'); im.src = URL.createObjectURL(f); }
  if (e.target.id === 'imp') { try { const j = JSON.parse(await f.text()); if (j.app !== 'anilha' || !Array.isArray(j.docs) || !j.docs.some(x => x[0] === 'profile')) throw 0; if (!await confirmar('Restaurar esta cópia?', 'Restaurar', `${j.docs.length} registros serão somados aos atuais. Os que tiverem a mesma data serão substituídos.`)) return; j.docs.forEach(([k, v]) => /^(profile|plan|avatar|[swmdpxf]-[\w-]+)$/.test(k) && v && typeof v === 'object' && Store.put(k, v)); render(); toast('Cópia restaurada.'); } catch { toast('Esse arquivo não é uma cópia do Gym Evolution.'); } e.target.value = ''; }
});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (V[h] && P()) { tab = h; render(true); } });

// ---------- início ----------
(async () => {
  await Store.open(); if (Store.meta.modo) setModo(Store.meta.modo); if (V[location.hash.slice(1)]) tab = location.hash.slice(1);
  Store.onChange = () => { if (!P() && !$('.onb')) return; if (P() && (sheet.open || ask.open || !$('#session').hidden || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))) return; if (P()) render(); };
  Conta.load(); Store.onDirty = Conta.soon; Conta.onState = () => { const e = $('#cst'); if (e) e.textContent = contaTxt(); if (Conta.state === 'entrar' && tab === 'perfil' && P() && !sheet.open) render(); };
  let lost = false; if (Conta.user) { const c = Conta.sync(); if (!P() || !PL()) { await Promise.race([c, new Promise(r => setTimeout(r, 12000))]); lost = !P() && !['ok', 'entrar'].includes(Conta.state); } }
  sess = Store.meta.active || null; upRest(); if (sess?.rest) clock = setInterval(tickS, 500);
  if ((lost || Store.failed && !P()) && !window.claude) await new Promise(ok => { $('#nav').hidden = true; $('#main').innerHTML = `<div class="hello"><div class="hi1"><p class="logo">Gym Evolution</p><h1>Não consegui abrir seus dados.</h1><p>Se você já tem cadastro, ele pode continuar salvo neste aparelho. Tente de novo antes de começar outro.</p><button class="btn y w" data-do="again">Tentar de novo</button><button class="btn w" id="zero" style="background:none;color:var(--on);border:2px solid var(--on)">É minha primeira vez</button></div></div>`; $('#zero').onclick = ok; });
  if (P() && !PL() && !window.claude) try { const p = { ...blank(), ...P() }; p.kg ||= curKg(); if (!ENV[p.place]) p.place = 'academia'; Store.put('plan', buildPlan(p, bestSplit(p))); } catch (e) { console.warn(e); }
  if (P() && PL()) { render(); Store.connect(() => { }); } else { let on = false; const go = () => { if (!on) { on = true; render(); } }; Store.connect(go); setTimeout(go, 10000); }
  initCoach();
})();
}
