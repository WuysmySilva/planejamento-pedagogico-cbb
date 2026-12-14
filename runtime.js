/* Camada de conexão: oferece à plataforma os mesmos recursos que ela usava no claude.ai
   (banco compartilhado, identificação, anexos e downloads), agora sobre o Supabase. */
(() => {
  const CFG = window.CBB_CONFIG || {};
  if (!window.supabase || !CFG.supabaseUrl || !CFG.supabaseAnonKey || /COLE_AQUI/.test(CFG.supabaseUrl + CFG.supabaseAnonKey)) {
    console.error('Configure supabaseUrl e supabaseAnonKey em config.js');
    return;
  }
  // a sessão fica só nesta aba: ao fechar o navegador, é preciso entrar de novo
  const sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, storage: window.sessionStorage, detectSessionInUrl: false } });
  const T = 'docs', BUCKET = 'uploads';
  const parent = p => p.split('/').slice(0, -1).join('/');
  const err = e => { const m = String((e && (e.message || e.code)) || e); const x = new Error(m); x.code = /row-level security|permission|violates|42501/i.test(m) ? 'invalid_argument' : 'unavailable'; return x; };
  const meta = { fromCache: false, hasPendingWrites: false };
  const snapDoc = (path, row) => ({ id: path.split('/').pop(), exists: !!row, data: () => (row ? row.data : undefined), metadata: meta });

  /* ---------- sessão (e-mail e senha do Supabase) ---------- */
  let sessionP = null;
  const session = () => sessionP || (sessionP = sb.auth.getSession().then(r => (r.data && r.data.session) || null));
  const msg = e => { const m = String((e && e.message) || e || '');
    if (/invalid login credentials/i.test(m)) return 'E-mail ou senha incorretos.';
    if (/email not confirmed/i.test(m)) return 'Confirme seu e-mail pelo link que enviamos e depois entre.';
    if (/already registered|already exists/i.test(m)) return 'Este e-mail já tem cadastro. Use “Entrar” ou peça à Coordenação para redefinir a senha.';
    if (/rate limit|too many/i.test(m)) return 'Muitas tentativas. Aguarde alguns minutos.';
    if (/password/i.test(m)) return 'A senha não foi aceita: use 8 caracteres ou mais, com letras e números.';
    return 'Não foi possível concluir agora. Tente de novo.'; };
  window.CBB_AUTH = {
    session,
    async signIn(email, senha) { const { data, error } = await sb.auth.signInWithPassword({ email, password: senha });
      if (error) return { erro: msg(error) }; sessionP = Promise.resolve(data.session); return { ok: true }; },
    async signUp(email, senha) { const { data, error } = await sb.auth.signUp({ email, password: senha });
      if (error) return { erro: msg(error) };
      if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) return { erro: msg('already registered') };
      if (!data.session) return { confirmar: true };
      sessionP = Promise.resolve(data.session); return { ok: true }; },
    async trocarSenha(nova) { const { error } = await sb.auth.updateUser({ password: nova }); return error ? { erro: msg(error) } : { ok: true }; },
    async redefinir(uid, nova) { const { error } = await sb.rpc('redefinir_senha', { alvo: uid, nova }); return error ? { erro: /gest/.test(error.message) ? 'Contas de gestão só podem ser alteradas pelo painel do Supabase.' : 'Não foi possível redefinir agora.' } : { ok: true }; },
    signOut: () => sb.auth.signOut()
  };

  /* ---------- banco: documentos em caminhos, como no claude.ai ---------- */
  let chN = 0;
  const realtime = (filter, cb) => { let t; const ch = sb.channel('c' + (++chN)).on('postgres_changes', { event: '*', schema: 'public', table: T, filter }, () => { clearTimeout(t); t = setTimeout(cb, 250); }).subscribe(); return () => sb.removeChannel(ch); };
  function doc(path) {
    const ref = {
      id: path.split('/').pop(), path,
      async get() { const { data, error } = await sb.from(T).select('data').eq('path', path).maybeSingle(); if (error) throw err(error); return snapDoc(path, data); },
      async set(d) { const { error } = await sb.from(T).upsert({ path, colecao: parent(path), data: d }); if (error) throw err(error); },
      async update(d) { const s = await ref.get(); if (!s.exists) { const e = new Error('não existe'); e.code = 'invalid_argument'; throw e; } await ref.set(Object.assign({}, s.data(), d)); },
      async delete() { const { error } = await sb.from(T).delete().eq('path', path); if (error) throw err(error); },
      onSnapshot(next, onErr) { let vivo = true; const load = () => ref.get().then(s => vivo && next(s), e => onErr && onErr(e));
        load(); const off = realtime('path=eq.' + path, load); return () => { vivo = false; off(); }; },
      collection: sub => coll(path + '/' + sub)
    };
    return ref;
  }
  function coll(c, filtros = []) {
    const OPS = { '==': 'eq', '!=': 'neq', '<': 'lt', '<=': 'lte', '>': 'gt', '>=': 'gte' };
    const q = {
      path: c,
      where: (f, op, v) => coll(c, [...filtros, [f, op, v]]),
      orderBy: () => q, limit: () => q,
      doc: id => doc(c + '/' + (id || (crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '') : Math.random().toString(36).slice(2)))),
      async add(d) { const r = q.doc(); await r.set(d); return r; },
      async rows() { const out = []; for (let i = 0; ; i += 1000) {
          let b = sb.from(T).select('path,data').eq('colecao', c).order('path').range(i, i + 999);
          filtros.forEach(([f, op, v]) => { b = OPS[op] ? b[OPS[op]]('data->>' + f, v) : b; });
          const { data, error } = await b; if (error) throw err(error); out.push(...data); if (data.length < 1000) return out; } },
      async get() { const r = await q.rows(); const docs = r.map(x => snapDoc(x.path, x)); return { docs, size: docs.length, empty: !docs.length, docChanges: () => docs.map(d => ({ type: 'added', doc: d })), metadata: meta }; },
      onSnapshot(next, onErr) { let vivo = true, prev = new Map();
        const load = () => q.rows().then(r => { if (!vivo) return;
          const now = new Map(r.map(x => [x.path, x])), ch = [];
          now.forEach((x, p) => { const o = prev.get(p); if (!o) ch.push({ type: 'added', doc: snapDoc(p, x) }); else if (JSON.stringify(o.data) !== JSON.stringify(x.data)) ch.push({ type: 'modified', doc: snapDoc(p, x) }); });
          prev.forEach((x, p) => { if (!now.has(p)) ch.push({ type: 'removed', doc: snapDoc(p, x) }); });
          prev = now; const docs = [...now].map(([p, x]) => snapDoc(p, x));
          next({ docs, size: docs.length, empty: !docs.length, docChanges: () => ch, metadata: meta }); }, e => onErr && onErr(e));
        load(); const off = realtime('colecao=eq.' + c, load); return () => { vivo = false; off(); }; }
    };
    return q;
  }
  const DB = { doc, collection: coll };

  /* ---------- quem está usando ---------- */
  let adminP = null;
  const isAdmin = () => adminP || (adminP = sb.rpc('is_admin').then(r => !!r.data, () => false));
  const USER = {
    async me() { const s = await session(); if (!s) return { id: null, email: null, name: '', isOwner: false, canEdit: false, avatarUrl: '', color: '' };
      const u = s.user, email = String(u.email || (u.user_metadata || {}).email || '').toLowerCase(), adm = await isAdmin(),
        name = (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || '';
      sb.from('perfis').upsert({ uid: u.id, email, nome: name }).then(() => {}, () => {});
      return { id: u.id, email, name, isOwner: adm && email !== (CFG.gestora || '').toLowerCase(), canEdit: adm, avatarUrl: '', color: '' }; },
    async profiles(ids) { const out = {}; ids = [...new Set([].concat(ids))];
      ids.forEach(i => out[i] = { id: i, name: '', email: null, avatarUrl: '', color: '', isMe: false, guest: false, roles: null });
      if (ids.length) { const { data } = await sb.from('perfis').select('uid,nome,email').in('uid', ids); (data || []).forEach(p => out[p.uid] = Object.assign(out[p.uid] || {}, { name: p.nome || '', email: p.email || null })); }
      return out; },
    async isOwner() { return (await USER.me()).isOwner; }, async canEdit() { return isAdmin(); }, async can() { return null; },
    async id() { const s = await session(); return s ? s.user.id : null; }
  };

  /* ---------- anexos (Supabase Storage) e downloads ---------- */
  const ASSETS = {
    async upload(blob, o) { const s = await session(); const tipo = (o && o.type) || blob.type || 'application/octet-stream';
      const ext = { 'application/pdf': '.pdf', 'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp' }[tipo] || '';
      const id = s.user.id + '/' + (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)) + ext;
      const { error } = await sb.storage.from(BUCKET).upload(id, blob, { contentType: tipo }); if (error) { const e = new Error(error.message); e.code = /mime|type/i.test(error.message) ? 'unsupported_type' : 'upstream_error'; throw e; }
      return { id, url: '/_blob/' + encodeURIComponent(id), sizeBytes: blob.size, contentType: tipo }; },
    async delete(id) { const { error } = await sb.storage.from(BUCKET).remove([id]); if (error) { const e = new Error(error.message); e.code = 'not_uploader'; throw e; } return { deleted: true }; },
    async list() { return { assets: [], usage: {} }; }
  };
  const _fetch = window.fetch.bind(window);
  window.fetch = async (u, o) => {
    const url = typeof u === 'string' ? u : (u && u.url) || '';
    const m = url.match(/^(?:https?:\/\/[^/]+)?\/_blob\/(.+)$/);
    if (!m) return _fetch(u, o);
    const { data, error } = await sb.storage.from(BUCKET).download(decodeURIComponent(m[1]));
    return error ? new Response('', { status: 404 }) : new Response(data, { status: 200 });
  };
  const DOWN = { async save({ filename, data }) { const blob = data instanceof Blob ? data : new Blob([data]); const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); return { status: 'saved' }; } };

  window.claude = { use: async name => { const s = await session(); if (!s) return null;
    return { db: DB, user: USER, assets: ASSETS, downloads: DOWN }[name] || null; } };
})();
