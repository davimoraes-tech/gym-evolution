// Conta com e-mail: guarda cada registro em contas/{uid}/docs/{id}, com j = conteúdo em texto (nulo = apagado) e t = hora do servidor.
const Conta = (() => {
  const on = !!(CONTA.apiKey && CONTA.projectId) && !window.claude, K = 'gymconta';
  const AU = CONTA.auth || 'https://identitytoolkit.googleapis.com/v1', TK = CONTA.token || 'https://securetoken.googleapis.com/v1/token';
  const BASE = `projects/${CONTA.projectId}/databases/(default)/documents`, FS = (CONTA.db || 'https://firestore.googleapis.com/v1') + '/' + BASE;
  let s = null, tok = null, exp = 0, run = null, again = false, timer, wait = 5000, state = '', onState = () => {};
  const set = x => { if (state !== x) { state = x; onState(); } };
  const err = c => Object.assign(Error(c), { code: c });
  async function call(url, body, auth) {
    let r; const ab = new AbortController(), t = setTimeout(() => ab.abort(), 20000);
    try { r = await fetch(url, { method: 'POST', signal: ab.signal, headers: { 'Content-Type': 'application/json', ...(url.startsWith(AU) && { 'X-Firebase-Locale': 'pt-BR' }), ...(auth && { Authorization: 'Bearer ' + auth }) }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); if (!r.ok) { const e = (Array.isArray(j) ? j[0] : j).error || {}; throw err(String(url.startsWith(FS) ? e.status : e.message || r.status).split(' ')[0]); } return j; }
    catch (e) { throw e.code && typeof e.code === 'string' ? e : err('REDE'); } finally { clearTimeout(t); }
  }
  const auth = (m, b) => call(`${AU}/accounts:${m}?key=${CONTA.apiKey}`, b);
  const keep = () => { try { s ? localStorage.setItem(K, JSON.stringify(s)) : localStorage.removeItem(K); } catch { } Store.setMeta('conta', s || undefined); };
  function load() { if (!on) return; try { s = JSON.parse(localStorage.getItem(K)); } catch { } s ||= Store.meta.conta || null; if (s) keep(); }
  async function token() {
    if (tok && Date.now() < exp) return tok; const id = s.uid;
    let r; try { r = await call(`${TK}?key=${CONTA.apiKey}`, { grant_type: 'refresh_token', refresh_token: s.rt }); }
    catch (e) { if (/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN/.test(e.code)) throw err('ENTRAR'); throw e; }
    if (s?.uid !== id) throw err('REDE'); tok = r.id_token; exp = Date.now() + (+r.expires_in - 120) * 1000; if (r.refresh_token !== s.rt) { s.rt = r.refresh_token; keep(); } return tok;
  }
  const enter = (r, email) => { tok = r.idToken; exp = Date.now() + (+r.expiresIn - 120) * 1000; s = { uid: r.localId, email: r.email || email, rt: r.refreshToken }; keep(); };
  // confirmOther: chamado quando o aparelho guarda dados de outra conta
  async function login(kind, email, password, confirmOther) {
    const r = await auth(kind === 'criar' ? 'signUp' : 'signInWithPassword', { email, password, returnSecureToken: true });
    if (Store.meta.owner && Store.meta.owner !== r.localId) { if (!await confirmOther()) throw err('CANCELADO'); Store.reset(); }
    enter(r, email); await sync(); if (state !== 'ok') throw err(state === 'cota' ? 'COTA' : 'REDE_DADOS');
  }
  const forgot = email => auth('sendOobCode', { requestType: 'PASSWORD_RESET', email });
  async function pull(cur, each) {
    let last = null, top = cur || '';
    for (;;) {
      const q = { from: [{ collectionId: 'docs' }], orderBy: [{ field: { fieldPath: 't' } }, { field: { fieldPath: '__name__' } }], limit: 200 };
      if (cur) q.where = { fieldFilter: { field: { fieldPath: 't' }, op: 'GREATER_THAN_OR_EQUAL', value: { timestampValue: new Date(Date.parse(cur) - 10000).toISOString() } } };
      if (last) q.startAt = { values: [{ timestampValue: last.fields.t.timestampValue }, { referenceValue: last.name }], before: false };
      const rows = (await call(`${FS}/contas/${s.uid}:runQuery`, { structuredQuery: q }, await token())).filter(x => x.document).map(x => x.document);
      for (const d of rows) { const j = d.fields.j?.stringValue; each(d.name.split('/').pop(), j ? JSON.parse(j) : null); top = d.fields.t.timestampValue; }
      if (rows.length < 200) return top; last = rows.at(-1);
    }
  }
  const MINE = new Set(['profile', 'plan', 'avatar']);
  const skip = id => id.startsWith('p-') && !Store.meta.fotos && Store.D.has(id);
  async function round() {
    const uid = s.uid, first = Store.meta.owner !== uid || !Store.meta.cur, seen = new Set(), got = []; let changed = false;
    const top = await pull(first ? null : Store.meta.cur, (id, o) => got.push([id, o])); if (s?.uid !== uid) return;
    // Primeira vez neste aparelho: perfil e ficha da conta valem mais; o resto que só existe aqui sobe
    const hasRemote = got.some(([id, o]) => id === 'profile' && o);
    for (const [id, o] of got) {
      if (first && !o) continue; seen.add(id); const here = Store.D.get(id), same = JSON.stringify(here ?? null) === JSON.stringify(o);
      if (same) { if (first) Store.dirty.delete(id); continue; }
      if (first ? here && !(hasRemote && MINE.has(id)) : Store.dirty.has(id)) { if (first) Store.dirty.add(id); continue; }
      Store.dirty.delete(id); Store.remote(id, o); changed = true;
    }
    if (first) { for (const id of [...Store.dirty]) if (!Store.D.has(id) && !seen.has(id)) Store.dirty.delete(id); for (const id of Store.D.keys()) if (!seen.has(id)) Store.dirty.add(id); }
    Store.keepDirty(); Store.setMeta('owner', uid); Store.setMeta('cur', top || Store.meta.cur || '2020-01-01T00:00:00Z'); if (changed) Store.changed();
    for (;;) {
      const lot = []; let size = 0;
      for (const id of Store.dirty) { if (skip(id)) continue; const o = Store.D.get(id), j = o ? JSON.stringify(o) : null; if (lot.length && (size + (j?.length || 0) > 3e6 || lot.length >= 100)) break; size += j?.length || 0; lot.push([id, j]); }
      if (!lot.length) break;
      await call(FS + ':commit', { writes: lot.map(([id, j]) => ({ update: { name: `${BASE}/contas/${uid}/docs/${id}`, fields: { j: j === null ? { nullValue: null } : { stringValue: j } } }, updateTransforms: [{ fieldPath: 't', setToServerValue: 'REQUEST_TIME' }] })) }, await token());
      if (s?.uid !== uid) return; let left = 0;
      for (const [id, j] of lot) { const o = Store.D.get(id); if ((o ? JSON.stringify(o) : null) === j) Store.dirty.delete(id); else left++; }
      Store.keepDirty(); if (left === lot.length) break;
    }
  }
  // Uma sincronização por vez; quem chama no meio espera a próxima volta
  function sync() {
    if (!on || !s) return Promise.resolve(); if (run) { again = true; return run; } clearTimeout(timer);
    return run = (async () => {
      set('indo');
      try { do { again = false; await round(); } while (again && s); wait = 5000; set(s ? 'ok' : ''); }
      catch (e) { console.warn('conta', e.code || e); set(e.code === 'ENTRAR' ? 'entrar' : e.code === 'RESOURCE_EXHAUSTED' ? 'cota' : 'rede'); if (state === 'rede') { timer = setTimeout(sync, wait); wait = Math.min(wait * 2, 3e5); } }
      finally { run = null; }
    })();
  }
  const soon = () => { if (on && s && state !== 'entrar') { clearTimeout(timer); timer = setTimeout(sync, 2500); } };
  const pending = () => [...Store.dirty].filter(id => Store.D.has(id) || !id.startsWith('p-'));
  const leave = () => { s = null; tok = null; clearTimeout(timer); keep(); set(''); };
  async function logout() { if (run) await run; leave(); Store.reset(); }
  // Apaga tudo da internet e a própria conta; os dados deste aparelho continuam aqui
  async function erase(password) {
    if (run) await run; const r = await auth('signInWithPassword', { email: s.email, password, returnSecureToken: true }); enter(r, s.email);
    const ids = []; await pull(null, id => ids.push(id));
    for (let i = 0; i < ids.length; i += 200) await call(FS + ':commit', { writes: ids.slice(i, i + 200).map(id => ({ delete: `${BASE}/contas/${s.uid}/docs/${id}` })) }, tok);
    await auth('delete', { idToken: tok }); leave(); for (const k of ['owner', 'cur', 'fotos']) Store.setMeta(k); for (const id of Store.D.keys()) Store.dirty.add(id); Store.keepDirty();
  }
  if (on) { let last = 0; document.addEventListener('visibilitychange', () => { if (!document.hidden && s && state !== 'entrar' && Date.now() - last > 6e4) { last = Date.now(); sync(); } }); addEventListener('online', () => state !== 'entrar' && sync()); }
  return { on, load, login, forgot, sync, soon, pending, logout, erase, get user() { return s; }, get state() { return state; }, set onState(f) { onState = f; } };
})();
