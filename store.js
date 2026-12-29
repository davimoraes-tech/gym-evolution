// Armazenamento: IndexedDB no aparelho e, quando a página está aberta no Claude, cópia privada na conta da pessoa.
const Store = (() => {
  const D = new Map(), dirty = new Set(), meta = {};
  let idb = null, cols = null, status = 'local', onChange = () => {}, busy = false, ready = { main: false, photos: false }, timer;
  const isPhoto = id => id.startsWith('p-');
  const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const os = (n, m = 'readwrite') => idb.transaction(n, m).objectStore(n);
  // Segunda cópia no aparelho (sem fotos), para o caso de o banco de dados não abrir
  const LS = 'gymevolution', big = id => isPhoto(id) || id === 'avatar', gone = new Set(); let mt, behind = false, tries = 0, rt, failed = false, had = false;
  const mirror = () => { clearTimeout(mt); mt = null; if (window.claude || !had) return; const s = JSON.stringify({ only: behind || !idb, gone: [...gone], active: meta.active, docs: [...D].filter(([k]) => !big(k)) }); try { localStorage.setItem(LS, s); } catch (e) { console.warn(e); } third(s); };
  // Terceira cópia, no espaço dos arquivos do app (o sw.js não pode apagar 'copia-1')
  const third = async s => { try { const c = await caches.open('copia-1'); if (s) return await c.put('copia.json', new Response(s)); const r = await c.match('copia.json'); return r ? await r.json() : null; } catch { return null; } };
  const readMirror = () => { if (window.claude) return null; try { return JSON.parse(localStorage.getItem(LS)); } catch { return null; } };
  addEventListener('pagehide', () => mt && mirror());
  const openDb = () => new Promise((ok, no) => { const r = indexedDB.open('anilha', 1), t = setTimeout(() => no(Error('demorou')), 4000); r.onupgradeneeded = () => { r.result.createObjectStore('docs'); r.result.createObjectStore('meta'); }; r.onsuccess = () => { clearTimeout(t); const b = r.result; b.onclose = () => idb === b && lost(); ok(b); }; r.onerror = () => { clearTimeout(t); no(r.error); }; });
  // O iPhone pode derrubar a conexão com o banco: marca a segunda cópia como a mais nova, reabre e regrava
  function lost() {
    behind = true; mirror(); if (rt || tries > 4) return; tries++;
    rt = setTimeout(async () => {
      try {
        const b = await openDb(), t = b.transaction(['docs', 'meta'], 'readwrite'), d = t.objectStore('docs'), m = t.objectStore('meta');
        for (const [k, v] of D) d.put(v, k); for (const k of gone) d.delete(k);
        for (const k in meta) meta[k] === undefined ? m.delete(k) : m.put(JSON.parse(JSON.stringify(meta[k])), k);
        await new Promise((ok, no) => { t.oncomplete = ok; t.onabort = () => no(t.error); });
        idb = b; behind = false; gone.clear(); rt = null; mirror();
      } catch (e) { console.warn('banco', e); rt = null; lost(); }
    }, 800);
  }
  const save = (n, k, v) => {
    if (n === 'docs' || k === 'active') { clearTimeout(mt); mt = setTimeout(mirror, 200); if (n === 'docs') had = true; if (n === 'docs') v === undefined ? gone.add(k) : gone.delete(k); }
    try { const s = os(n); v === undefined ? s.delete(k) : s.put(v, k); s.transaction.onabort = () => lost(); s.transaction.oncomplete = () => { if (!behind && n === 'docs') gone.delete(k); }; } catch (e) { console.warn(e); lost(); }
  };
  const setMeta = (k, v) => { meta[k] = v; save('meta', k, v === undefined ? undefined : JSON.parse(JSON.stringify(v))); };
  const keepDirty = () => setMeta('dirty', [...dirty]);
  async function open() {
    try {
      for (let n = 0; ; n++) try {
        const b = await openDb(), t = b.transaction(['docs', 'meta']), d = t.objectStore('docs'), m = t.objectStore('meta');
        const [dk, dv, mk, mv] = await Promise.all([d.getAllKeys(), d.getAll(), m.getAllKeys(), m.getAll()].map(req));
        // Banco vazio e sem segunda cópia: pode ser falha passageira do iPhone, então confere de novo
        if (!dk.length && n < 2 && !window.claude && !readMirror()) { b.close(); await new Promise(r => setTimeout(r, 250)); continue; }
        dk.forEach((x, i) => D.set(x, dv[i])); mk.forEach((x, i) => meta[x] = mv[i]); idb = b; break;
      } catch (e) { if (n > 1) throw e; await new Promise(r => setTimeout(r, 400)); }
      (meta.dirty || []).forEach(x => dirty.add(x));
      navigator.storage?.persist?.().catch(() => {});
    } catch (e) { idb = null; console.warn('sem IndexedDB', e); }
    let m = readMirror(); if (!m && !window.claude && !D.has('profile')) m = await Promise.race([third(), new Promise(r => setTimeout(r, 3000))]);
    if (m?.docs?.length && (m.only || !D.has('profile'))) {
      if (m.active) setMeta('active', m.active); else if (m.only) setMeta('active');
      for (const k of m.gone || []) if (D.delete(k)) save('docs', k);
      for (const [k, v] of m.docs) { if (m.only && JSON.stringify(D.get(k)) !== JSON.stringify(v)) dirty.add(k); D.set(k, v); save('docs', k, v); }
    }
    failed = !idb && !D.has('profile');
    if (D.size) { had = true; mirror(); }
  }
  function put(id, o) { o = JSON.parse(JSON.stringify(o)); D.set(id, o); save('docs', id, o); dirty.add(id); keepDirty(); flush(); hook(); }
  function del(id) { D.delete(id); save('docs', id); dirty.add(id); keepDirty(); flush(); hook(); }
  // Usados pela conta com e-mail (nuvem.js)
  let hook = () => {};
  const remote = (id, o) => { if (o) { D.set(id, o); save('docs', id, o); } else if (D.delete(id)) save('docs', id); };
  function reset() { for (const k of [...D.keys()]) { D.delete(k); save('docs', k); } dirty.clear(); keepDirty(); for (const k of ['active', 'draft', 'owner', 'cur', 'fotos', 'semConta']) setMeta(k); }
  async function flush() {
    if (!cols || busy) return; busy = true;
    try {
      for (const id of [...dirty]) {
        if (!ready[isPhoto(id) ? 'photos' : 'main']) continue;
        const o = D.get(id), ref = cols[isPhoto(id) ? 'photos' : 'main'].doc(id);
        await (o ? ref.set(o) : ref.delete());
        if (D.get(id) === o) { dirty.delete(id); keepDirty(); }
      }
    } catch (e) {
      console.warn('sync', e?.code);
      if (['invalid_argument', 'revoked', 'not_granted', 'quota_exceeded'].includes(e?.code)) { status = e.code === 'quota_exceeded' ? 'cheio' : 'local'; if (status === 'local') cols = null; onChange(); }
      else { clearTimeout(timer); timer = setTimeout(flush, 5000); }
      busy = false; return;
    }
    busy = false;
    if ([...dirty].some(id => ready[isPhoto(id) ? 'photos' : 'main']) && cols) flush();
  }
  // Conecta à conta. first() é chamado quando os dados remotos chegam ou quando não há conta disponível.
  async function connect(first) {
    if (!window.claude?.use) return first();
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      const uid = db && user && await user.id();
      if (!uid) return first();
      if (meta.owner && meta.owner !== uid) { for (const k of [...D.keys()]) { D.delete(k); save('docs', k); } dirty.clear(); keepDirty(); setMeta('active'); meta.owner = null; }
      const main = db.collection('data/users/' + uid);
      cols = { main, photos: db.doc('data/users/' + uid + '/fotos').collection('itens') };
      for (const kind of ['main', 'photos']) cols[kind].onSnapshot(sn => {
        if (sn.metadata.fromCache) return;
        const seen = new Set();
        if (!ready[kind] && kind === 'main' && !meta.owner && sn.docs.some(d => d.id === 'profile')) { dirty.delete('profile'); dirty.delete('plan'); }
        for (const d of sn.docs) { seen.add(d.id); if (!dirty.has(d.id)) { const o = d.data(); D.set(d.id, o); save('docs', d.id, JSON.parse(JSON.stringify(o))); } }
        for (const id of [...D.keys()]) if (isPhoto(id) === (kind === 'photos') && !seen.has(id) && !dirty.has(id)) { D.delete(id); save('docs', id); }
        ready[kind] = true; if (kind === 'main') { setMeta('owner', uid); if (status !== 'cheio') status = 'conta'; first(); }
        keepDirty(); onChange(); flush();
      }, e => { console.warn('db', e?.code); cols = null; status = 'local'; first(); onChange(); });
    } catch (e) { console.warn(e); first(); }
  }
  function wipe() { for (const k of [...D.keys()]) del(k); setMeta('active'); setMeta('draft'); }
  return { D, meta, dirty, keepDirty, remote, reset, changed: () => onChange(), set onDirty(f) { hook = f; }, open, put, del, setMeta, connect, wipe, get status() { return status; }, get failed() { return failed; }, set onChange(f) { onChange = f; }, all: p => [...D].filter(([k]) => k.startsWith(p)).map(([k, v]) => ({ id: k, ...v })) };
})();
