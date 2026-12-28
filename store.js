// Armazenamento: IndexedDB no aparelho e, quando a página está aberta no Claude, cópia privada na conta da pessoa.
const Store = (() => {
  const D = new Map(), dirty = new Set(), meta = {};
  let idb = null, cols = null, status = 'local', onChange = () => {}, busy = false, ready = { main: false, photos: false }, timer;
  const isPhoto = id => id.startsWith('p-');
  const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const os = (n, m = 'readwrite') => idb.transaction(n, m).objectStore(n);
  const save = (n, k, v) => { if (idb) try { v === undefined ? os(n).delete(k) : os(n).put(v, k); } catch (e) { console.warn(e); } };
  const setMeta = (k, v) => { meta[k] = v; save('meta', k, v === undefined ? undefined : JSON.parse(JSON.stringify(v))); };
  const keepDirty = () => setMeta('dirty', [...dirty]);
  async function open() {
    try {
      const r = indexedDB.open('anilha', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('docs'); r.result.createObjectStore('meta'); };
      idb = await req(r);
      for (const n of ['docs', 'meta']) {
        const [k, v] = await Promise.all([req(os(n, 'readonly').getAllKeys()), req(os(n, 'readonly').getAll())]);
        k.forEach((x, i) => n === 'docs' ? D.set(x, v[i]) : meta[x] = v[i]);
      }
      (meta.dirty || []).forEach(x => dirty.add(x));
      navigator.storage?.persist?.().catch(() => {});
    } catch (e) { console.warn('sem IndexedDB', e); }
  }
  function put(id, o) { o = JSON.parse(JSON.stringify(o)); D.set(id, o); save('docs', id, o); dirty.add(id); keepDirty(); flush(); }
  function del(id) { D.delete(id); save('docs', id); dirty.add(id); keepDirty(); flush(); }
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
  return { D, meta, open, put, del, setMeta, connect, wipe, get status() { return status; }, set onChange(f) { onChange = f; }, all: p => [...D].filter(([k]) => k.startsWith(p)).map(([k, v]) => ({ id: k, ...v })) };
})();
