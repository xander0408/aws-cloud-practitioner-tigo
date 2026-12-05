window.Store = (() => {
  const DB_KEY = 'clfc02_db_v1';
  const SESSION_KEY = 'clfc02_session';

  const load = () => {
    try { return JSON.parse(localStorage.getItem(DB_KEY)) || { users: {} }; }
    catch { return { users: {} }; }
  };
  const save = (db) => localStorage.setItem(DB_KEY, JSON.stringify(db));

  async function hash(text) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (Math.imul(31, h) + text.charCodeAt(i)) | 0;
    return 'x' + (h >>> 0).toString(16);
  }

  const emptyProgress = () => ({
    completedLessons: [],
    quizzes: [],
    exams: [],
    stats: { 1: { c: 0, t: 0 }, 2: { c: 0, t: 0 }, 3: { c: 0, t: 0 }, 4: { c: 0, t: 0 } },
    missed: []
  });

  async function register({ name, email, company, password }) {
    const db = load();
    const id = email.trim().toLowerCase();
    if (db.users[id]) throw new Error('Ya existe una cuenta con ese correo.');
    const salt = Math.random().toString(36).slice(2);
    db.users[id] = {
      id, name: name.trim(), email: id, company: (company || '').trim(),
      salt, passHash: await hash(salt + password),
      createdAt: Date.now(), lastActive: Date.now(),
      ...emptyProgress()
    };
    save(db);
    localStorage.setItem(SESSION_KEY, id);
    return db.users[id];
  }

  async function login(email, password) {
    const db = load();
    const id = email.trim().toLowerCase();
    const u = db.users[id];
    if (!u || u.passHash !== await hash(u.salt + password)) throw new Error('Correo o contraseña incorrectos.');
    u.lastActive = Date.now();
    save(db);
    localStorage.setItem(SESSION_KEY, id);
    return u;
  }

  const logout = () => localStorage.removeItem(SESSION_KEY);

  function current() {
    const id = localStorage.getItem(SESSION_KEY);
    return id ? load().users[id] || null : null;
  }

  function update(mutator) {
    const db = load();
    const id = localStorage.getItem(SESSION_KEY);
    const u = db.users[id];
    if (!u) return null;
    mutator(u);
    u.lastActive = Date.now();
    save(db);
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
    localStorage.removeItem(examKey());
  }

  const examKey = () => 'clfc02_exam_' + localStorage.getItem(SESSION_KEY);
  const getExam = () => { try { return JSON.parse(localStorage.getItem(examKey())); } catch { return null; } };
  const setExam = (state) => localStorage.setItem(examKey(), JSON.stringify(state));
  const clearExam = () => localStorage.removeItem(examKey());

  function exportData() {
    const u = current();
    if (!u) return null;
    const { passHash, salt, ...rest } = u;
    return rest;
  }

  return { register, login, logout, current, update, recordAnswers, resetProgress, getExam, setExam, clearExam, exportData };
})();
