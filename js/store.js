window.Store = (() => {
  const cfg = window.APP_CONFIG || {};
  const configured = !!(cfg.supabaseUrl && cfg.supabaseKey);
  const sb = configured && window.supabase ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey) : null;
  const remote = configured;

  const DB_KEY = 'clfc02_db_v1';
  const SESSION_KEY = 'clfc02_session';

  const emptyProgress = () => ({
    completedLessons: [],
    quizzes: [],
    exams: [],
    stats: { 1: { c: 0, t: 0 }, 2: { c: 0, t: 0 }, 3: { c: 0, t: 0 }, 4: { c: 0, t: 0 } },
    missed: []
  });
  const progressOf = (u) => ({ completedLessons: u.completedLessons, quizzes: u.quizzes, exams: u.exams, stats: u.stats, missed: u.missed });

  let cache = null;
  let saveTimer = null;
  let onSyncError = () => {};

  /* Modo local */
  const loadDb = () => {
    try { return JSON.parse(localStorage.getItem(DB_KEY)) || { users: {} }; }
    catch { return { users: {} }; }
  };
  const saveDb = (db) => localStorage.setItem(DB_KEY, JSON.stringify(db));

  async function hash(text) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (Math.imul(31, h) + text.charCodeAt(i)) | 0;
    return 'x' + (h >>> 0).toString(16);
  }

  /* Modo nube (Supabase) */
  const AUTH_ERRORS = [
    [/invalid login credentials/i, 'Correo o contraseña incorrectos.'],
    [/already registered|already exists/i, 'Ya existe una cuenta con ese correo.'],
    [/email not confirmed/i, 'Debes confirmar tu correo antes de iniciar sesión. Revisa tu bandeja de entrada.'],
    [/password should be at least/i, 'La contraseña debe tener al menos 6 caracteres.'],
    [/rate limit|too many/i, 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.'],
    [/failed to fetch|network/i, 'No se pudo conectar con el servidor. Revisa tu conexión a Internet.']
  ];
  const authError = (err) => new Error((AUTH_ERRORS.find(([re]) => re.test(err.message)) || [, err.message])[1]);

  const fromProfile = (row) => ({
    id: row.id, email: row.email, name: row.name || row.email, company: row.company || '', role: row.role,
    createdAt: Date.parse(row.created_at), lastActive: Date.parse(row.updated_at),
    ...emptyProgress(), ...(row.progress || {})
  });

  async function loadProfile(userId) {
    const { data, error } = await sb.from('profiles').select('*').eq('id', userId).maybeSingle();
    if (error) throw new Error('No se pudo cargar tu perfil: ' + error.message);
    if (!data) throw new Error('Tu perfil no existe en la base de datos. Verifica que se ejecutó supabase/schema.sql.');
    return fromProfile(data);
  }

  async function pushNow() {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!remote || !cache) return;
    const { error } = await sb.from('profiles')
      .update({ progress: progressOf(cache), updated_at: new Date().toISOString() })
      .eq('id', cache.id);
    if (error) onSyncError(error);
  }
  const schedulePush = () => { clearTimeout(saveTimer); saveTimer = setTimeout(pushNow, 600); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && saveTimer) pushNow(); });

  /* API pública */
  async function init() {
    if (!remote) return;
    if (!sb) throw new Error('No se pudo cargar el cliente de Supabase. Revisa tu conexión a Internet.');
    const { data: { session } } = await sb.auth.getSession();
    if (session) {
      try { cache = await loadProfile(session.user.id); }
      catch (e) { await sb.auth.signOut(); throw e; }
    }
  }

  async function register({ name, email, company, password }) {
    if (remote) {
      const { data, error } = await sb.auth.signUp({
        email: email.trim(), password,
        options: { data: { name: name.trim(), company: (company || '').trim() } }
      });
      if (error) throw authError(error);
      if (!data.session) {
        const info = new Error('Te enviamos un correo para confirmar tu cuenta. Confírmalo y luego inicia sesión.');
        info.info = true;
        throw info;
      }
      cache = await loadProfile(data.user.id);
      return cache;
    }
    const db = loadDb();
    const id = email.trim().toLowerCase();
    if (db.users[id]) throw new Error('Ya existe una cuenta con ese correo.');
    const salt = Math.random().toString(36).slice(2);
    db.users[id] = {
      id, name: name.trim(), email: id, company: (company || '').trim(), role: 'student',
      salt, passHash: await hash(salt + password),
      createdAt: Date.now(), lastActive: Date.now(),
      ...emptyProgress()
    };
    saveDb(db);
    localStorage.setItem(SESSION_KEY, id);
    return db.users[id];
  }

  async function login(email, password) {
    if (remote) {
      const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw authError(error);
      cache = await loadProfile(data.user.id);
      return cache;
    }
    const db = loadDb();
    const id = email.trim().toLowerCase();
    const u = db.users[id];
    if (!u || u.passHash !== await hash(u.salt + password)) throw new Error('Correo o contraseña incorrectos.');
    u.lastActive = Date.now();
    saveDb(db);
    localStorage.setItem(SESSION_KEY, id);
    return u;
  }

  async function logout() {
    if (remote) {
      await pushNow();
      cache = null;
      await sb.auth.signOut();
      return;
    }
    localStorage.removeItem(SESSION_KEY);
  }

  function current() {
    if (remote) return cache;
    const id = localStorage.getItem(SESSION_KEY);
    return id ? loadDb().users[id] || null : null;
  }

  function update(mutator) {
    if (remote) {
      if (!cache) return null;
      mutator(cache);
      cache.lastActive = Date.now();
      schedulePush();
      return cache;
    }
    const db = loadDb();
    const u = db.users[localStorage.getItem(SESSION_KEY)];
    if (!u) return null;
    mutator(u);
    u.lastActive = Date.now();
    saveDb(db);
    return u;
  }

  function recordAnswers(u, results) {
    results.forEach(({ qid, d, ok }) => {
      u.stats[d].t++;
      if (ok) {
        u.stats[d].c++;
        u.missed = u.missed.filter(id => id !== qid);
      } else if (!u.missed.includes(qid)) {
        u.missed.push(qid);
      }
    });
  }

  function resetProgress() {
    update(u => Object.assign(u, emptyProgress()));
    clearExam();
  }

  const examKey = () => 'clfc02_exam_' + (current()?.id || '');
  const getExam = () => { try { return JSON.parse(localStorage.getItem(examKey())); } catch { return null; } };
  const setExam = (state) => localStorage.setItem(examKey(), JSON.stringify(state));
  const clearExam = () => localStorage.removeItem(examKey());

  function exportData() {
    const u = current();
    if (!u) return null;
    const { passHash, salt, ...rest } = u;
    return rest;
  }

  const isAdmin = () => current()?.role === 'admin';

  async function listUsers() {
    if (!remote) throw new Error('El panel de administración requiere conectar Supabase.');
    await pushNow();
    const { data, error } = await sb.from('profiles').select('*').order('updated_at', { ascending: false });
    if (error) throw new Error(error.message);
    return data.map(fromProfile);
  }

  const rpcError = (err) => {
    const msg = (err && err.message) || 'No se pudo completar la operación.';
    if (/Solo un administrador/i.test(msg)) return new Error('Solo un administrador puede realizar esta acción.');
    if (/Ya existe una cuenta/i.test(msg)) return new Error('Ya existe una cuenta con ese correo.');
    if (/contraseña debe tener/i.test(msg)) return new Error('La contraseña debe tener al menos 6 caracteres.');
    if (/único administrador|propia cuenta|propio rol/i.test(msg)) return new Error(msg.replace(/^.*?: /, ''));
    if (/permission denied|42501/i.test(msg)) return new Error('Falta ejecutar supabase/admin_rpc.sql en el SQL Editor de Supabase.');
    return new Error(msg);
  };

  async function adminCreateUser({ name, email, company, password, role }) {
    if (!remote) throw new Error('La gestión de usuarios requiere conectar Supabase.');
    const { data, error } = await sb.rpc('admin_create_user', {
      p_email: email.trim(),
      p_password: password,
      p_name: name.trim(),
      p_company: (company || '').trim(),
      p_role: role || 'student'
    });
    if (error) throw rpcError(error);
    return data;
  }

  async function adminUpdateUser(id, { name, company, role }) {
    if (!remote) throw new Error('La gestión de usuarios requiere conectar Supabase.');
    const { error } = await sb.rpc('admin_update_user', {
      p_id: id,
      p_name: name.trim(),
      p_company: (company || '').trim(),
      p_role: role || 'student'
    });
    if (error) throw rpcError(error);
    if (cache && cache.id === id) {
      cache.name = name.trim();
      cache.company = (company || '').trim();
      cache.role = role || 'student';
    }
  }

  async function adminSetPassword(id, password) {
    if (!remote) throw new Error('La gestión de usuarios requiere conectar Supabase.');
    const { error } = await sb.rpc('admin_set_password', { p_id: id, p_password: password });
    if (error) throw rpcError(error);
  }

  async function adminResetUser(id) {
    if (!remote) throw new Error('La gestión de usuarios requiere conectar Supabase.');
    const { error } = await sb.rpc('admin_reset_progress', { p_id: id });
    if (error) throw rpcError(error);
    if (cache && cache.id === id) Object.assign(cache, emptyProgress());
  }

  async function adminDeleteUser(id) {
    if (!remote) throw new Error('La gestión de usuarios requiere conectar Supabase.');
    if (cache && cache.id === id) throw new Error('No puedes eliminar tu propia cuenta desde el panel.');
    const { error } = await sb.rpc('admin_delete_user', { p_id: id });
    if (error) throw rpcError(error);
  }

  return {
    mode: remote ? 'cloud' : 'local',
    init, register, login, logout, current, update, recordAnswers, resetProgress,
    getExam, setExam, clearExam, exportData, isAdmin, listUsers,
    adminCreateUser, adminUpdateUser, adminSetPassword, adminResetUser, adminDeleteUser,
    onSyncError: (fn) => { onSyncError = fn; }
  };
})();
