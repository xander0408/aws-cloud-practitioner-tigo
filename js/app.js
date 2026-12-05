(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (c, t) => (t ? Math.round((c / t) * 100) : 0);
  const fmtDate = (ts) => new Date(ts).toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' });
  const fmtTime = (sec) => { sec = Math.max(0, Math.floor(sec)); const m = Math.floor(sec / 60), s = sec % 60; return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; };

  const LESSON = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const DOMAIN = Object.fromEntries(DOMAINS.map(d => [d.id, d]));
  QUESTIONS.forEach(q => { q.d = LESSON[q.l].d; });
  const Q = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));

  const FULL_COUNT = { 1: 16, 2: 20, 3: 22, 4: 7 };
  const seededShuffle = (arr, seed) => {
    const rand = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Los 3 simulacros completos no comparten preguntas: cada dominio necesita al menos 3 veces su cuota en el banco.
  const FULL_SETS = [0, 1, 2].map(k => Object.entries(FULL_COUNT).flatMap(([d, n]) =>
    seededShuffle(QUESTIONS.filter(q => q.d === +d).map(q => q.id), 2026 + +d).slice(k * n, (k + 1) * n)));
  const FULL_TYPES = ['full1', 'full2', 'full3'];
  const EXAMS = {
    full1: { title: 'Simulacro completo 1', set: FULL_SETS[0], minutes: 90 },
    full2: { title: 'Simulacro completo 2', set: FULL_SETS[1], minutes: 90 },
    full3: { title: 'Simulacro completo 3', set: FULL_SETS[2], minutes: 90 },
    mini: { title: 'Mini simulacro diagnóstico', count: { 1: 6, 2: 8, 3: 8, 4: 3 }, minutes: 35 }
  };
  const examSize = (cfg) => cfg.set ? cfg.set.length : Object.values(cfg.count).reduce((a, b) => a + b, 0);
  const isFull = (type) => type === 'full' || FULL_TYPES.includes(type);
  const PASS = 700;
  const app = document.getElementById('app');
  let cleanup = null;
  const scaled = (p) => Math.round(100 + 900 * p);

  const LINKS = {
    exam: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    guide: 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html',
    skillbuilder: 'https://skillbuilder.aws/',
    essentials: 'https://skillbuilder.aws/search?searchText=cloud-practitioner-essentials',
    wellarch: 'https://aws.amazon.com/architecture/well-architected/',
    overview: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html',
    calculator: 'https://calculator.aws/',
    schedule: 'https://aws.amazon.com/certification/certification-prep/testing/',
    tigo: 'https://tigobusiness.com/'
  };

  /* Iconos */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    book: '<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',
    quiz: '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    link: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    coin: '<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    play: '<path d="m6 3 14 9-14 9z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    refresh: '<path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    key: '<path d="m21 2-2 2m-7.6 7.6a5 5 0 1 1-2.8 2.8L2 22l2 2 1-1 2 2 2-2-2-2 1-1 3.4-3.4"/><circle cx="15.5" cy="8.5" r="1.2"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>'
  };
  const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

  /* UI utilitarios */
  function toast(msg, type = 'ok') {
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.innerHTML = `${icon(type === 'ok' ? 'check' : 'info')}<span>${esc(msg)}</span>`;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
  }

  function modal({ title, body, confirm = 'Aceptar', cancel = 'Cancelar', danger = false, wide = false }) {
    return new Promise(resolve => {
      const m = document.createElement('div');
      m.className = 'modal-backdrop';
      m.innerHTML = `
        <div class="modal${wide ? ' modal-wide' : ''}" role="dialog" aria-modal="true">
          <h3>${esc(title)}</h3>
          <div class="modal-body">${body}</div>
          <div class="modal-actions">
            ${cancel ? `<button type="button" class="btn btn-ghost" data-r="0">${esc(cancel)}</button>` : ''}
            <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-r="1">${esc(confirm)}</button>
          </div>
        </div>`;
      document.body.appendChild(m);
      requestAnimationFrame(() => m.classList.add('show'));
      const close = (r) => { m.classList.remove('show'); setTimeout(() => m.remove(), 200); resolve(r); };
      m.addEventListener('click', e => {
        if (e.target === m) return close(false);
        const b = e.target.closest('[data-r]');
        if (b) close(b.dataset.r === '1');
      });
    });
  }

  function formModal({ title, fields, confirm = 'Guardar', cancel = 'Cancelar', danger = false }) {
    const body = `
      <form id="admin-form" class="admin-form" autocomplete="off">
        ${fields.map(f => {
          if (f.type === 'select') {
            return `<label>${esc(f.label)}<select name="${esc(f.name)}" ${f.required ? 'required' : ''}>${(f.options || []).map(o =>
              `<option value="${esc(o.value)}" ${o.value === f.value ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}</select></label>`;
          }
          return `<label>${esc(f.label)}<input type="${esc(f.type || 'text')}" name="${esc(f.name)}" value="${esc(f.value || '')}"
            placeholder="${esc(f.placeholder || '')}" ${f.required ? 'required' : ''} ${f.minlength ? `minlength="${f.minlength}"` : ''}
            ${f.readonly ? 'readonly' : ''} ${f.autocomplete ? `autocomplete="${esc(f.autocomplete)}"` : 'autocomplete="off"'}></label>`;
        }).join('')}
        <p class="form-error" id="admin-form-error" hidden></p>
      </form>`;
    return new Promise(resolve => {
      const m = document.createElement('div');
      m.className = 'modal-backdrop';
      m.innerHTML = `
        <div class="modal modal-wide" role="dialog" aria-modal="true">
          <h3>${esc(title)}</h3>
          <div class="modal-body">${body}</div>
          <div class="modal-actions">
            <button type="button" class="btn btn-ghost" data-r="0">${esc(cancel)}</button>
            <button type="submit" form="admin-form" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-r="1">${esc(confirm)}</button>
          </div>
        </div>`;
      document.body.appendChild(m);
      requestAnimationFrame(() => {
        m.classList.add('show');
        const first = m.querySelector('input:not([readonly]), select');
        if (first) first.focus();
      });
      const close = (r) => { m.classList.remove('show'); setTimeout(() => m.remove(), 200); resolve(r); };
      const form = m.querySelector('#admin-form');
      const err = m.querySelector('#admin-form-error');
      m.addEventListener('click', e => { if (e.target === m) close(null); });
      m.querySelector('[data-r="0"]').onclick = () => close(null);
      form.onsubmit = (e) => {
        e.preventDefault();
        err.hidden = true;
        if (!form.reportValidity()) return;
        const data = Object.fromEntries(new FormData(form).entries());
        if (data.password2 !== undefined && data.password !== data.password2) {
          err.hidden = false;
          err.textContent = 'Las contraseñas no coinciden.';
          return;
        }
        close(data);
      };
    });
  }

  function ring(value, size = 132, stroke = 12, color = 'var(--aws)', label = '') {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.min(100, value) / 100);
    return `
      <div class="ring" style="width:${size}px;height:${size}px">
        <svg viewBox="0 0 ${size} ${size}">
          <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="var(--line)" stroke-width="${stroke}" fill="none"/>
          <circle class="ring-val" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color}" stroke-width="${stroke}" fill="none"
            stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
        </svg>
        <div class="ring-label"><strong>${label || value + '%'}</strong></div>
      </div>`;
  }

  const bar = (value, color = 'var(--tigo)') => `<div class="bar"><span style="width:${Math.min(100, value)}%;background:${color}"></span></div>`;

  /* Métricas del usuario */
  function metrics(u) {
    const lessonsDone = u.completedLessons.length;
    const bestQuiz = (d) => Math.max(0, ...u.quizzes.filter(q => q.scope === 'd' + d).map(q => pct(q.c, q.t)));
    const domainQuiz = DOMAINS.map(d => bestQuiz(d.id));
    const quizAvg = domainQuiz.reduce((a, b) => a + b, 0) / 4;
    const lastExams = u.exams.slice(-3);
    const examAvg = lastExams.length ? lastExams.reduce((a, e) => a + e.pct, 0) / lastExams.length * 100 : 0;
    const readiness = Math.round(0.2 * (lessonsDone / LESSONS.length) * 100 + 0.3 * quizAvg + 0.5 * examAvg);
    const fullExams = u.exams.filter(e => isFull(e.type));
    const bestOf = (type) => Math.max(0, ...u.exams.filter(e => e.type === type).map(e => e.scaled));
    const fullOver800 = FULL_TYPES.filter(t => bestOf(t) >= 800).length;
    const nextFull = '#/examen/' + (FULL_TYPES.find(t => bestOf(t) < 800) || 'full1');
    const bestScore = Math.max(0, ...u.exams.map(e => e.scaled));
    const steps = [
      { title: 'Diagnóstico inicial', desc: 'Haz un mini simulacro para conocer tu punto de partida.', done: u.exams.length > 0, href: '#/examen/mini', cta: 'Iniciar diagnóstico' },
      { title: 'Estudia la teoría', desc: `Completa las ${LESSONS.length} lecciones de los 4 dominios (${lessonsDone}/${LESSONS.length}).`, done: lessonsDone === LESSONS.length, href: '#/aprender', cta: 'Ir a las lecciones', progress: pct(lessonsDone, LESSONS.length) },
      { title: 'Domina los quizzes', desc: `Obtén 80 % o más en el quiz de cada dominio (${domainQuiz.filter(v => v >= 80).length}/4).`, done: domainQuiz.every(v => v >= 80), href: '#/aprender', cta: 'Practicar quizzes', progress: domainQuiz.filter(v => v >= 80).length * 25 },
      { title: 'Aprueba un simulacro completo', desc: '65 preguntas en 90 minutos con 700 puntos o más.', done: fullExams.some(e => e.passed), href: nextFull, cta: 'Iniciar simulacro' },
      { title: 'Consolida tu preparación', desc: `Obtén 800 o más en los 3 simulacros completos (${fullOver800}/3).`, done: fullOver800 === 3, href: nextFull, cta: 'Siguiente simulacro' },
      { title: 'Agenda tu examen oficial', desc: 'Programa el examen AWS Certified Cloud Practitioner en Pearson VUE (en línea o presencial).', done: false, href: LINKS.schedule, cta: 'Agendar examen', external: true }
    ];
    const currentStep = steps.findIndex(s => !s.done);
    return { lessonsDone, domainQuiz, readiness, bestScore, steps, currentStep, fullExams, bestOf };
  }

  const readinessLabel = (r) => r >= 85 ? ['Listo para certificarte', 'ok'] : r >= 70 ? ['Casi listo', 'aws'] : r >= 40 ? ['En progreso', 'tigo'] : ['Iniciando el camino', 'muted'];

  /* Layout */
  const NAV = [
    ['inicio', 'home', 'Mi ruta'],
    ['aprender', 'book', 'Aprender'],
    ['simulacros', 'clock', 'Simulacros'],
    ['progreso', 'chart', 'Mi progreso'],
    ['recursos', 'link', 'Recursos']
  ];

  let lastShellKey = null;
  function shell(active, content, { bare = false, top = false } = {}) {
    const u = Store.current();
    const sameView = lastShellKey === location.hash;
    lastShellKey = location.hash;
    const initials = u.name.split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();
    app.innerHTML = `
      <header class="topbar">
        <button class="icon-btn menu-btn" aria-label="Menú">${icon('menu')}</button>
        <a class="brand" href="#/inicio" aria-label="Inicio">
          <img src="assets/tigo-business-logo.svg" alt="Tigo Business" class="logo-tigo">
          <span class="brand-sep"></span>
          <img src="assets/aws-logo.svg" alt="Amazon Web Services" class="logo-aws">
        </a>
        <div class="brand-title">Academia Cloud Practitioner <span class="chip">CLF-C02</span></div>
        <div class="user-box">
          <div class="avatar">${esc(initials)}</div>
          <div class="user-meta"><strong>${esc(u.name)}</strong><small>${esc(u.company || u.email)}</small></div>
          <button class="icon-btn" id="logout" title="Cerrar sesión" aria-label="Cerrar sesión">${icon('logout')}</button>
        </div>
      </header>
      <div class="layout ${bare ? 'bare' : ''}">
        <aside class="sidebar">
          <nav>
            ${NAV.map(([r, ic, label]) => `<a href="#/${r}" class="${active === r ? 'active' : ''}">${icon(ic)}<span>${label}</span></a>`).join('')}
            ${Store.isAdmin() ? `<span class="nav-sep">Administración</span><a href="#/admin" class="${active === 'admin' ? 'active' : ''}">${icon('users')}<span>Panel de usuarios</span></a>` : ''}
          </nav>
          <div class="sidebar-card">
            <img src="assets/aws-logo.svg" alt="" class="side-aws">
            <p><strong>Meta:</strong> AWS Certified Cloud Practitioner</p>
            <a href="${LINKS.exam}" target="_blank" rel="noopener">Ver certificación ${icon('link')}</a>
          </div>
        </aside>
        <main class="content ${sameView ? 'no-anim' : ''}" id="main">${content}</main>
      </div>
      <footer class="footer">
        <span>Academia Cloud Practitioner ${new Date().getFullYear()} | Tigo Business</span>
        <span>Tigo Business te acompaña en tu camino hacia la nube y la certificación AWS.</span>
      </footer>`;
    $('#logout').onclick = async () => {
      if (await modal({ title: 'Cerrar sesión', body: '<p>¿Deseas salir de la plataforma? Tu progreso queda guardado.</p>', confirm: 'Salir' })) {
        await Store.logout(); location.hash = '#/login';
      }
    };
    $('.menu-btn').onclick = () => document.body.classList.toggle('nav-open');
    $$('.sidebar a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));
    if (!sameView || top) window.scrollTo(0, 0);
  }

  /* Autenticación */
  function viewAuth(mode) {
    const isLogin = mode === 'login';
    app.innerHTML = `
      <div class="auth">
        <section class="auth-hero">
          <div class="auth-hero-inner">
            <span class="eyebrow">Programa de certificación</span>
            <h1>Tu camino hacia <span>AWS Certified Cloud Practitioner</span></h1>
            <p>Plataforma de preparación para el examen CLF-C02 creada por Tigo Business para acompañarte desde los fundamentos hasta el día del examen.</p>
            <ul class="auth-steps">
              <li><span>1</span><div><strong>Teoría guiada</strong><small>${LESSONS.length} lecciones de los 4 dominios oficiales</small></div></li>
              <li><span>2</span><div><strong>Quizzes interactivos</strong><small>Retroalimentación inmediata con explicaciones</small></div></li>
              <li><span>3</span><div><strong>Simulacros de examen</strong><small>3 exámenes completos de 65 preguntas en 90 minutos, como el examen real</small></div></li>
            </ul>
            <div class="auth-badges">
              <span>${icon('check')} Contenido alineado a la guía oficial CLF-C02</span>
              <span>${icon('check')} Acompañamiento de Tigo Business</span>
              <span>${icon('check')} Accede desde cualquier dispositivo</span>
            </div>
          </div>
        </section>
        <section class="auth-panel">
          <div class="auth-card">
            <div class="auth-logos">
              <img src="assets/tigo-business-logo.svg" alt="Tigo Business">
              <span class="brand-sep"></span>
              <img src="assets/aws-logo.svg" alt="Amazon Web Services">
            </div>
            <h2>${isLogin ? 'Inicia sesión' : 'Crea tu cuenta'}</h2>
            <p class="muted">${isLogin ? 'Continúa tu preparación donde la dejaste.' : 'Regístrate para guardar tu progreso y tu historial de simulacros.'}</p>
            <form id="authForm" novalidate>
              ${isLogin ? '' : `
                <label>Nombre completo<input name="name" required autocomplete="name" placeholder="Ej. María Pérez"></label>
                <label><span>Empresa <small class="muted">(opcional)</small></span><input name="company" autocomplete="organization" placeholder="Ej. Mi Empresa S.A."></label>`}
              <label>Correo electrónico<input name="email" type="email" required autocomplete="email" placeholder="tu@empresa.com"></label>
              <label>Contraseña<input name="password" type="password" required minlength="6" autocomplete="${isLogin ? 'current-password' : 'new-password'}" placeholder="Mínimo 6 caracteres"></label>
              <div class="form-error" id="authError" role="alert"></div>
              <button class="btn btn-primary btn-block" type="submit">${isLogin ? 'Entrar' : 'Crear cuenta y comenzar'}</button>
            </form>
            <p class="auth-switch">${isLogin ? '¿No tienes cuenta? <a href="#/registro">Regístrate</a>' : '¿Ya tienes cuenta? <a href="#/login">Inicia sesión</a>'}</p>
          </div>
        </section>
      </div>`;
    $('#authForm').onsubmit = async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      const err = $('#authError');
      err.textContent = '';
      if (!isLogin && !f.name.trim()) return (err.textContent = 'Ingresa tu nombre.');
      if (!/^\S+@\S+\.\S+$/.test(f.email)) return (err.textContent = 'Ingresa un correo válido.');
      if ((f.password || '').length < 6) return (err.textContent = 'La contraseña debe tener al menos 6 caracteres.');
      const btn = e.target.querySelector('button[type=submit]');
      btn.disabled = true;
      try {
        if (isLogin) await Store.login(f.email, f.password);
        else await Store.register(f);
        location.hash = '#/inicio';
        if (!isLogin) setTimeout(() => toast('¡Bienvenido! Tu ruta de certificación está lista.'), 300);
      } catch (ex) {
        err.classList.toggle('info', !!ex.info);
        err.textContent = ex.message;
        btn.disabled = false;
      }
    };
  }

  /* Inicio / Ruta */
  function viewHome() {
    const u = Store.current();
    const m = metrics(u);
    const [rLabel, rClass] = readinessLabel(m.readiness);
    const next = m.steps[m.currentStep];
    const inProgress = activeExam();
    shell('inicio', `
      ${inProgress ? `
        <div class="banner">
          ${icon('clock')}<div><strong>Tienes un simulacro en curso.</strong> ${esc(inProgress.title)} | ${Object.keys(inProgress.answers).length}/${inProgress.qids.length} respondidas.</div>
          <a class="btn btn-aws btn-sm" href="#/examen/${inProgress.type}">Continuar</a>
        </div>` : ''}
      <section class="hero-card">
        <div class="hero-text">
          <span class="eyebrow">Hola, ${esc(u.name.split(' ')[0])}</span>
          <h1>Tu ruta hacia la certificación AWS</h1>
          <p>Sigue los pasos en orden: estudia cada dominio, valida lo aprendido con quizzes y mide tu nivel real con simulacros iguales al examen oficial.</p>
          ${next ? `<a class="btn btn-aws" href="${next.href}" ${next.external ? 'target="_blank" rel="noopener"' : ''}>${icon('play')} Siguiente paso: ${esc(next.title)}</a>` : ''}
        </div>
        <div class="hero-ring">
          ${ring(m.readiness, 150, 14, 'var(--aws)')}
          <span class="pill pill-${rClass}">${rLabel}</span>
          <small class="muted">Índice de preparación</small>
        </div>
      </section>

      <div class="stats">
        <div class="stat">${icon('book')}<div><strong>${m.lessonsDone}/${LESSONS.length}</strong><small>Lecciones completadas</small></div></div>
        <div class="stat">${icon('quiz')}<div><strong>${u.quizzes.length}</strong><small>Quizzes realizados</small></div></div>
        <div class="stat">${icon('clock')}<div><strong>${u.exams.length}</strong><small>Simulacros realizados</small></div></div>
        <div class="stat">${icon('trophy')}<div><strong>${m.bestScore || '-'}</strong><small>Mejor puntaje</small></div></div>
      </div>

      <div class="grid-2-1">
        <section class="card">
          <div class="card-head"><h2>${icon('route')} Ruta de certificación</h2></div>
          <ol class="roadmap">
            ${m.steps.map((s, i) => `
              <li class="${s.done ? 'done' : i === m.currentStep ? 'current' : ''}">
                <div class="rm-dot">${s.done ? icon('check') : i + 1}</div>
                <div class="rm-body">
                  <strong>${esc(s.title)}</strong>
                  <p>${esc(s.desc)}</p>
                  ${s.progress !== undefined && !s.done ? bar(s.progress, 'var(--tigo-cyan)') : ''}
                  ${i === m.currentStep ? `<a class="btn btn-primary btn-sm" href="${s.href}" ${s.external ? 'target="_blank" rel="noopener"' : ''}>${esc(s.cta)} ${icon('right')}</a>` : ''}
                </div>
              </li>`).join('')}
          </ol>
        </section>
        <section class="card">
          <div class="card-head"><h2>${icon('target')} Dominio por dominio</h2></div>
          <div class="domain-list">
            ${DOMAINS.map(d => {
              const s = u.stats[d.id];
              const lessons = LESSONS.filter(l => l.d === d.id);
              const done = lessons.filter(l => u.completedLessons.includes(l.id)).length;
              return `
                <a class="domain-row" href="#/aprender#d${d.id}">
                  <div class="domain-ico" style="background:${d.color}1a;color:${d.color}">${icon(d.icon)}</div>
                  <div class="domain-info">
                    <div class="domain-top"><strong>D${d.id}. ${esc(d.name)}</strong><span>${d.weight}%</span></div>
                    ${bar(s.t ? pct(s.c, s.t) : 0, d.color)}
                    <small>${done}/${lessons.length} lecciones | Precisión ${s.t ? pct(s.c, s.t) + '%' : 'sin datos'} | Mejor quiz ${m.domainQuiz[d.id - 1]}%</small>
                  </div>
                </a>`;
            }).join('')}
          </div>
          <div class="exam-facts">
            <div><strong>65</strong><small>preguntas</small></div>
            <div><strong>90</strong><small>minutos</small></div>
            <div><strong>700</strong><small>para aprobar</small></div>
            <div><strong>100 USD</strong><small>costo</small></div>
          </div>
        </section>
      </div>`);
  }

  /* Aprender */
  function viewLearn() {
    const u = Store.current();
    shell('aprender', `
      <div class="page-head">
        <div><span class="eyebrow">Teoría</span><h1>Aprende los 4 dominios del examen</h1>
        <p class="muted">El contenido sigue la guía oficial del examen CLF-C02. Completa cada lección y valida con su quiz.</p></div>
      </div>
      ${DOMAINS.map(d => {
        const lessons = LESSONS.filter(l => l.d === d.id);
        const done = lessons.filter(l => u.completedLessons.includes(l.id)).length;
        const best = Math.max(0, ...u.quizzes.filter(q => q.scope === 'd' + d.id).map(q => pct(q.c, q.t)));
        return `
        <section class="card domain-block" id="d${d.id}">
          <div class="domain-header">
            <div class="domain-ico lg" style="background:${d.color}1a;color:${d.color}">${icon(d.icon)}</div>
            <div class="grow">
              <span class="eyebrow">Dominio ${d.id} | ${d.weight}% del examen</span>
              <h2>${esc(d.name)}</h2>
              <div class="inline-progress">${bar(pct(done, lessons.length), d.color)}<small>${done}/${lessons.length} lecciones</small></div>
            </div>
            <div class="domain-cta">
              <a class="btn btn-primary" href="#/quiz/d${d.id}">${icon('quiz')} Quiz del dominio</a>
              <small class="muted">Mejor resultado: ${best ? best + '%' : '-'}</small>
            </div>
          </div>
          <div class="lesson-grid">
            ${lessons.map((l, i) => {
              const isDone = u.completedLessons.includes(l.id);
              return `
              <a class="lesson-card ${isDone ? 'done' : ''}" href="#/aprender/${l.id}">
                <div class="lesson-num" style="--c:${d.color}">${isDone ? icon('check') : `${d.id}.${i + 1}`}</div>
                <div>
                  <strong>${esc(l.title)}</strong>
                  <p>${esc(l.summary)}</p>
                  <small>${icon('clock')} ${l.minutes} min | ${QUESTIONS.filter(q => q.l === l.id).length} preguntas</small>
                </div>
              </a>`;
            }).join('')}
          </div>
        </section>`;
      }).join('')}`);
    const anchor = location.hash.split('#')[2];
    if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }

  function viewLesson(id) {
    const l = LESSON[id];
    if (!l) return (location.hash = '#/aprender');
    const u = Store.current();
    const d = DOMAIN[l.d];
    const idx = LESSONS.indexOf(l);
    const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    const isDone = u.completedLessons.includes(id);
    shell('aprender', `
      <nav class="crumbs"><a href="#/aprender">Aprender</a> ${icon('right')} <a href="#/aprender#d${d.id}">Dominio ${d.id}</a> ${icon('right')} <span>${esc(l.title)}</span></nav>
      <article class="card lesson">
        <header class="lesson-head" style="--c:${d.color}">
          <span class="eyebrow">Dominio ${d.id} | ${esc(d.name)}</span>
          <h1>${esc(l.title)}</h1>
          <div class="lesson-meta"><span>${icon('clock')} ${l.minutes} min de lectura</span><span>${icon('quiz')} ${QUESTIONS.filter(q => q.l === id).length} preguntas de práctica</span>${isDone ? `<span class="pill pill-ok">${icon('check')} Completada</span>` : ''}</div>
        </header>
        <div class="lesson-body">${l.html}</div>
        <div class="grid2 lesson-extras">
          <div class="keypoints"><h3>${icon('target')} Puntos clave</h3><ul>${l.keyPoints.map(k => `<li>${icon('check')} ${esc(k)}</li>`).join('')}</ul></div>
          <div class="tipbox"><h3>${icon('bulb')} Tip para el examen</h3><p>${esc(l.tip)}</p></div>
        </div>
        <div class="lesson-actions">
          <button class="btn ${isDone ? 'btn-ghost' : 'btn-primary'}" id="toggleDone">${isDone ? 'Marcar como pendiente' : `${icon('check')} Marcar como completada`}</button>
          <a class="btn btn-aws" href="#/quiz/${id}">${icon('quiz')} Quiz rápido de esta lección</a>
        </div>
      </article>
      <div class="pager">
        ${prev ? `<a href="#/aprender/${prev.id}" class="pager-link">${icon('left')}<div><small>Anterior</small><strong>${esc(prev.title)}</strong></div></a>` : '<span></span>'}
        ${next ? `<a href="#/aprender/${next.id}" class="pager-link right"><div><small>Siguiente</small><strong>${esc(next.title)}</strong></div>${icon('right')}</a>` : `<a href="#/simulacros" class="pager-link right"><div><small>¡Terminaste la teoría!</small><strong>Ir a los simulacros</strong></div>${icon('right')}</a>`}
      </div>`);
    $('#toggleDone').onclick = () => {
      Store.update(x => {
        x.completedLessons = isDone ? x.completedLessons.filter(i => i !== id) : [...new Set([...x.completedLessons, id])];
      });
      if (!isDone) toast('Lección completada. ¡Sigue así!');
      viewLesson(id);
    };
  }

  /* Quiz */
  function buildQuiz(scope) {
    const u = Store.current();
    let pool, title, back;
    if (LESSON[scope]) { pool = QUESTIONS.filter(q => q.l === scope); title = 'Quiz: ' + LESSON[scope].title; back = '#/aprender/' + scope; }
    else if (/^d[1-4]$/.test(scope)) { const d = +scope[1]; pool = QUESTIONS.filter(q => q.d === d); title = `Quiz del dominio ${d}: ${DOMAIN[d].name}`; back = '#/aprender#d' + d; }
    else if (scope === 'errores') { pool = u.missed.map(id => Q[id]).filter(Boolean); title = 'Repaso de errores'; back = '#/simulacros'; }
    else { pool = QUESTIONS; title = 'Quiz mixto de repaso'; back = '#/simulacros'; scope = 'mix'; }
    const limit = scope === 'errores' ? 15 : 10;
    const items = shuffle(pool).slice(0, limit).map(q => ({ qid: q.id, order: shuffle(q.o.map((_, i) => i)) }));
    return { scope, title, back, items, i: 0, selected: [], checked: false, results: [] };
  }

  function optionList(q, order, selected, { checked = false, name = 'opt' } = {}) {
    const multi = q.a.length > 1;
    return `
      <div class="options ${checked ? 'checked' : ''}">
        ${order.map((oi, k) => {
          const sel = selected.includes(oi);
          let cls = sel ? 'selected' : '';
          if (checked) cls += q.a.includes(oi) ? ' correct' : sel ? ' wrong' : '';
          return `
            <button type="button" class="option ${cls}" data-oi="${oi}" ${checked ? 'disabled' : ''} role="${multi ? 'checkbox' : 'radio'}" aria-checked="${sel}">
              <span class="opt-key ${multi ? 'square' : ''}">${String.fromCharCode(65 + k)}</span>
              <span class="opt-text">${esc(q.o[oi])}</span>
              ${checked && q.a.includes(oi) ? icon('check', 'opt-mark') : checked && sel ? icon('x', 'opt-mark') : ''}
            </button>`;
        }).join('')}
      </div>`;
  }

  const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));

  function viewQuiz(scope) {
    const st = buildQuiz(scope);
    if (!st.items.length) {
      shell('simulacros', `<div class="empty card">${icon('check')}<h2>No tienes preguntas pendientes</h2><p class="muted">Aquí aparecerán las preguntas que respondas de forma incorrecta en quizzes y simulacros.</p><a class="btn btn-primary" href="#/simulacros">Volver</a></div>`);
      return;
    }
    const active = st.back.startsWith('#/aprender') ? 'aprender' : 'simulacros';

    function render() {
      if (st.i >= st.items.length) return finish();
      const { qid, order } = st.items[st.i];
      const q = Q[qid];
      const multi = q.a.length > 1;
      const ok = st.checked && sameSet(st.selected, q.a);
      shell(active, `
        <div class="quiz-wrap">
          <div class="quiz-top">
            <a href="${st.back}" class="link-back">${icon('left')} Salir</a>
            <div class="grow"><strong>${esc(st.title)}</strong>${bar(pct(st.i, st.items.length), 'var(--tigo-cyan)')}</div>
            <span class="pill">${st.i + 1} / ${st.items.length}</span>
          </div>
          <section class="card question-card">
            <div class="q-meta"><span class="pill" style="background:${DOMAIN[q.d].color}1a;color:${DOMAIN[q.d].color}">Dominio ${q.d}</span>${multi ? `<span class="pill pill-aws">Elige ${q.a.length}</span>` : ''}</div>
            <h2 class="q-text">${esc(q.q)}</h2>
            ${optionList(q, order, st.selected, { checked: st.checked })}
            ${st.checked ? `
              <div class="feedback ${ok ? 'ok' : 'bad'}">
                <strong>${ok ? icon('check') + ' ¡Correcto!' : icon('x') + ' Incorrecto'}</strong>
                <p>${esc(q.e)}</p>
                <a href="#/aprender/${q.l}" class="small-link">Repasar: ${esc(LESSON[q.l].title)}</a>
              </div>` : ''}
            <div class="q-actions">
              ${st.checked
                ? `<button class="btn btn-primary" id="next">${st.i + 1 === st.items.length ? 'Ver resultados' : 'Siguiente pregunta'} ${icon('right')}</button>`
                : `<button class="btn btn-primary" id="check" ${st.selected.length === q.a.length ? '' : 'disabled'}>Comprobar respuesta</button>`}
            </div>
          </section>
        </div>`);
      if (!st.checked) {
        $$('.option').forEach(b => b.onclick = () => {
          const oi = +b.dataset.oi;
          if (multi) {
            if (st.selected.includes(oi)) st.selected = st.selected.filter(x => x !== oi);
            else if (st.selected.length < q.a.length) st.selected.push(oi);
          } else st.selected = [oi];
          render();
        });
        $('#check').onclick = () => {
          st.checked = true;
          st.results.push({ qid, d: q.d, ok: sameSet(st.selected, q.a) });
          render();
        };
      } else {
        $('#next').onclick = () => { st.i++; st.selected = []; st.checked = false; render(); window.scrollTo(0, 0); };
      }
    }

    function finish() {
      const c = st.results.filter(r => r.ok).length, t = st.results.length, p = pct(c, t);
      Store.update(u => {
        u.quizzes.push({ scope: st.scope, title: st.title, c, t, date: Date.now() });
        Store.recordAnswers(u, st.results);
      });
      const msg = p >= 80 ? ['¡Excelente dominio del tema!', 'ok'] : p >= 60 ? ['Vas bien, repasa los puntos débiles.', 'aws'] : ['Te recomendamos repasar la teoría.', 'bad'];
      shell(active, `
        <section class="card result-card">
          ${ring(p, 150, 14, p >= 80 ? 'var(--ok)' : p >= 60 ? 'var(--aws)' : 'var(--bad)')}
          <h1>${c} de ${t} correctas</h1>
          <p class="pill pill-${msg[1]}">${msg[0]}</p>
          <p class="muted">${esc(st.title)}</p>
          <div class="btn-row">
            <button class="btn btn-primary" id="again">${icon('refresh')} Repetir quiz</button>
            <a class="btn btn-ghost" href="${st.back}">Volver</a>
            <a class="btn btn-aws" href="#/simulacros">Ir a simulacros</a>
          </div>
        </section>`);
      $('#again').onclick = () => viewQuiz(scope);
    }
    render();
  }

  /* Simulacros */
  function viewExams() {
    const u = Store.current();
    const inProgress = activeExam();
    const m = metrics(u);
    shell('simulacros', `
      <div class="page-head"><div><span class="eyebrow">Práctica</span><h1>Simulacros de examen</h1>
      <p class="muted">Tres exámenes completos y diferentes entre sí, en condiciones reales: tiempo límite, marcado para revisión y puntaje escalado como en el examen oficial.</p></div></div>
      ${inProgress ? `<div class="banner">${icon('clock')}<div><strong>Simulacro en curso:</strong> ${esc(inProgress.title)}</div><a class="btn btn-aws btn-sm" href="#/examen/${inProgress.type}">Continuar</a></div>` : ''}
      <div class="exam-cards full-row">
        ${FULL_TYPES.map((t, i) => {
          const tries = u.exams.filter(e => e.type === t).length;
          const best = m.bestOf(t);
          return `
          <article class="exam-card featured">
            <div class="exam-badge">${best >= PASS ? 'Aprobado' : tries ? `${tries} ${tries === 1 ? 'intento' : 'intentos'}` : 'Nuevo'}</div>
            ${icon('trophy', 'big')}
            <h2>Simulacro completo ${i + 1}</h2>
            <p>Examen CLF-C02 con preguntas propias, distintas a las de los otros simulacros.</p>
            <ul><li>${icon('quiz')} ${EXAMS[t].set.length} preguntas</li><li>${icon('clock')} 90 minutos</li><li>${icon('target')} Mejor puntaje: ${best || 'sin intentos'}</li></ul>
            <a class="btn btn-aws btn-block" href="#/examen/${t}">${icon('play')} ${tries ? 'Volver a presentar' : 'Iniciar simulacro'}</a>
          </article>`;
        }).join('')}
      </div>
      <div class="exam-cards">
        <article class="exam-card">
          ${icon('target', 'big')}
          <h2>Mini simulacro</h2>
          <p>Diagnóstico rápido para medir tu nivel o practicar con poco tiempo.</p>
          <ul><li>${icon('quiz')} 25 preguntas</li><li>${icon('clock')} 35 minutos</li><li>${icon('grid')} 4 dominios</li></ul>
          <a class="btn btn-primary btn-block" href="#/examen/mini">${icon('play')} Iniciar</a>
        </article>
        <article class="exam-card">
          ${icon('refresh', 'big')}
          <h2>Repaso de errores</h2>
          <p>Vuelve a practicar las preguntas que respondiste mal hasta dominarlas.</p>
          <ul><li>${icon('x')} ${u.missed.length} preguntas pendientes</li><li>${icon('check')} Retroalimentación inmediata</li></ul>
          <a class="btn btn-primary btn-block ${u.missed.length ? '' : 'disabled'}" href="#/quiz/errores">Repasar</a>
        </article>
        <article class="exam-card">
          ${icon('grid', 'big')}
          <h2>Quiz mixto</h2>
          <p>10 preguntas aleatorias de todos los dominios con explicación.</p>
          <ul><li>${icon('quiz')} 10 preguntas</li><li>${icon('bulb')} Explicaciones al instante</li></ul>
          <a class="btn btn-primary btn-block" href="#/quiz/mix">Practicar</a>
        </article>
      </div>
      <section class="card">
        <div class="card-head"><h2>${icon('chart')} Historial de simulacros</h2></div>
        ${u.exams.length ? examTable(u) : '<p class="muted">Aún no has realizado simulacros. ¡Empieza con el mini simulacro diagnóstico!</p>'}
      </section>`);
  }

  function examTable(u, links = true) {
    return `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>Fecha</th><th>Tipo</th><th>Correctas</th><th>Puntaje</th><th>Resultado</th><th></th></tr></thead>
        <tbody>
          ${u.exams.map((e, i) => ({ e, i })).reverse().map(({ e, i }) => `
            <tr>
              <td>${fmtDate(e.date)}</td>
              <td>${esc(e.title)}</td>
              <td>${e.correct}/${e.total}</td>
              <td><strong>${e.scaled}</strong></td>
              <td><span class="pill pill-${e.passed ? 'ok' : 'bad'}">${e.passed ? 'Aprobado' : 'No aprobado'}</span></td>
              <td>${links ? `<a href="#/resultado/${i}" class="small-link">Ver detalle</a>` : `${DOMAINS.map(d => `D${d.id} ${pct(e.byDomain[d.id].c, e.byDomain[d.id].t)}%`).join(' | ')}`}</td>
            </tr>`).join('')}
        </tbody>
      </table></div>`;
  }

  function activeExam() {
    const st = Store.getExam();
    if (st && !EXAMS[st.type]) { Store.clearExam(); return null; }
    return st;
  }

  function newExam(type) {
    const cfg = EXAMS[type];
    const qids = shuffle(cfg.set || Object.entries(cfg.count).flatMap(([d, n]) => shuffle(QUESTIONS.filter(q => q.d === +d)).slice(0, n).map(q => q.id)));
    return {
      type, title: cfg.title, qids,
      orders: Object.fromEntries(qids.map(id => [id, shuffle(Q[id].o.map((_, i) => i))])),
      answers: {}, flags: [], current: 0, startedAt: Date.now(), duration: cfg.minutes * 60
    };
  }

  async function viewExam(type) {
    if (!EXAMS[type]) return (location.hash = '#/simulacros');
    let st = activeExam();
    if (st && st.type !== type) {
      const go = await modal({ title: 'Simulacro en curso', body: `<p>Tienes un <strong>${esc(st.title)}</strong> sin terminar. ¿Deseas descartarlo e iniciar uno nuevo?</p>`, confirm: 'Descartar e iniciar', cancel: 'Continuar el actual', danger: true });
      if (!go) return (location.hash = '#/examen/' + st.type);
      Store.clearExam(); st = null;
    }
    if (!st) {
      const cfg = EXAMS[type];
      shell('simulacros', `<div class="card empty">${icon('clock')}<h2>${esc(cfg.title)}</h2><p class="muted">Lee las instrucciones para comenzar.</p></div>`);
      const start = await modal({
        title: cfg.title,
        body: `<ul class="modal-list">
          <li>${icon('quiz')} <span><strong>${examSize(cfg)}</strong> preguntas de opción múltiple y respuesta múltiple</span></li>
          <li>${icon('clock')} <span><strong>${cfg.minutes} minutos</strong>. Al terminar el tiempo el examen se envía automáticamente.</span></li>
          <li>${icon('flag')} <span>Puedes <strong>marcar preguntas</strong> para revisarlas antes de enviar.</span></li>
          <li>${icon('target')} <span>Puntaje escalado de 100 a 1000. Se aprueba con <strong>700</strong>.</span></li>
          <li>${icon('info')} <span>Tu avance se guarda si cierras la pestaña.</span></li>
        </ul>`,
        confirm: 'Comenzar ahora', cancel: 'Cancelar'
      });
      if (!start) return (location.hash = '#/simulacros');
      st = newExam(type);
      Store.setExam(st);
    }
    runExam(st);
  }

  function runExam(st) {
    const remaining = () => st.duration - (Date.now() - st.startedAt) / 1000;
    let timer;

    function render() {
      const qid = st.qids[st.current];
      const q = Q[qid];
      const sel = st.answers[qid] || [];
      const multi = q.a.length > 1;
      const flagged = st.flags.includes(qid);
      const answered = Object.keys(st.answers).length;
      shell('simulacros', `
        <div class="exam">
          <div class="exam-bar">
            <div><strong>${esc(st.title)}</strong><small>${answered} de ${st.qids.length} respondidas</small></div>
            <div class="timer" id="timer">${icon('clock')} <span>${fmtTime(remaining())}</span></div>
            <button class="btn btn-aws btn-sm" id="finish">Terminar y enviar</button>
          </div>
          ${bar(pct(answered, st.qids.length), 'var(--aws)')}
          <div class="exam-grid">
            <section class="card question-card">
              <div class="q-meta">
                <span class="pill">Pregunta ${st.current + 1} de ${st.qids.length}</span>
                ${multi ? `<span class="pill pill-aws">Elige ${q.a.length}</span>` : ''}
                <button class="flag-btn ${flagged ? 'on' : ''}" id="flag">${icon('flag')} ${flagged ? 'Marcada' : 'Marcar para revisar'}</button>
              </div>
              <h2 class="q-text">${esc(q.q)}</h2>
              ${optionList(q, st.orders[qid], sel)}
              <div class="q-actions split">
                <button class="btn btn-ghost" id="prev" ${st.current === 0 ? 'disabled' : ''}>${icon('left')} Anterior</button>
                ${st.current < st.qids.length - 1
                  ? `<button class="btn btn-primary" id="nextQ">Siguiente ${icon('right')}</button>`
                  : `<button class="btn btn-aws" id="finish2">Revisar y enviar</button>`}
              </div>
            </section>
            <aside class="card navigator">
              <h3>Navegación</h3>
              <div class="nav-grid">
                ${st.qids.map((id, i) => `<button class="nav-cell ${st.answers[id] ? 'ans' : ''} ${st.flags.includes(id) ? 'flag' : ''} ${i === st.current ? 'cur' : ''}" data-i="${i}">${i + 1}</button>`).join('')}
              </div>
              <div class="legend"><span><i class="lg-ans"></i>Respondida</span><span><i class="lg-flag"></i>Marcada</span><span><i class="lg-cur"></i>Actual</span></div>
            </aside>
          </div>
        </div>`);

      $$('.option').forEach(b => b.onclick = () => {
        const oi = +b.dataset.oi;
        let cur = st.answers[qid] || [];
        if (multi) cur = cur.includes(oi) ? cur.filter(x => x !== oi) : (cur.length < q.a.length ? [...cur, oi] : cur);
        else cur = [oi];
        if (cur.length) st.answers[qid] = cur; else delete st.answers[qid];
        save(); render();
      });
      $('#flag').onclick = () => { st.flags = flagged ? st.flags.filter(x => x !== qid) : [...st.flags, qid]; save(); render(); };
      const go = (i) => { st.current = i; save(); render(); window.scrollTo(0, 0); };
      $('#prev').onclick = () => go(st.current - 1);
      $('#nextQ') && ($('#nextQ').onclick = () => go(st.current + 1));
      $$('.nav-cell').forEach(b => b.onclick = () => go(+b.dataset.i));
      $('#finish').onclick = confirmFinish;
      $('#finish2') && ($('#finish2').onclick = confirmFinish);
    }

    const save = () => Store.setExam(st);

    async function confirmFinish() {
      const unanswered = st.qids.length - Object.keys(st.answers).length;
      const ok = await modal({
        title: 'Enviar simulacro',
        body: `<p>${unanswered ? `Tienes <strong>${unanswered} preguntas sin responder</strong>` : 'Respondiste todas las preguntas'}${st.flags.length ? ` y <strong>${st.flags.length} marcadas</strong> para revisar` : ''}.</p><p>¿Deseas enviar el simulacro y ver tus resultados?</p>`,
        confirm: 'Enviar y calificar', cancel: 'Seguir revisando'
      });
      if (ok) submit();
    }

    function submit() {
      clearInterval(timer);
      const byDomain = { 1: { c: 0, t: 0 }, 2: { c: 0, t: 0 }, 3: { c: 0, t: 0 }, 4: { c: 0, t: 0 } };
      const results = st.qids.map(id => {
        const q = Q[id];
        const ok = sameSet(st.answers[id] || [], q.a);
        byDomain[q.d].t++; if (ok) byDomain[q.d].c++;
        return { qid: id, d: q.d, ok };
      });
      const correct = results.filter(r => r.ok).length;
      const p = correct / st.qids.length;
      let index;
      Store.update(u => {
        u.exams.push({
          type: st.type, title: st.title, date: Date.now(),
          durationSec: Math.min(st.duration, Math.round((Date.now() - st.startedAt) / 1000)),
          correct, total: st.qids.length, pct: p, scaled: scaled(p), passed: scaled(p) >= PASS,
          byDomain, qids: st.qids, orders: st.orders, answers: st.answers, flags: st.flags
        });
        index = u.exams.length - 1;
        Store.recordAnswers(u, results);
      });
      Store.clearExam();
      location.hash = '#/resultado/' + index;
    }

    function tick() {
      const r = remaining();
      const el = $('#timer');
      if (el) {
        el.querySelector('span').textContent = fmtTime(r);
        el.classList.toggle('warn', r < 600);
        el.classList.toggle('danger', r < 120);
      }
      if (r <= 0) { toast('Se acabó el tiempo. El simulacro se envió automáticamente.', 'info'); submit(); }
    }

    render();
    timer = setInterval(tick, 1000);
    tick();
    cleanup = () => clearInterval(timer);
  }

  /* Resultados */
  function viewResult(idx) {
    const u = Store.current();
    const e = u.exams[+idx];
    if (!e) return (location.hash = '#/simulacros');
    const weakest = DOMAINS.map(d => ({ d, p: pct(e.byDomain[d.id].c, e.byDomain[d.id].t) })).sort((a, b) => a.p - b.p);
    let filter = 'all';

    function render() {
      const list = e.qids.map((id, i) => ({ id, i, q: Q[id], sel: e.answers[id] || [] }))
        .map(x => ({ ...x, ok: sameSet(x.sel, x.q.a), flagged: e.flags.includes(x.id) }))
        .filter(x => filter === 'all' || (filter === 'bad' && !x.ok) || (filter === 'flag' && x.flagged));
      shell('simulacros', `
        <nav class="crumbs"><a href="#/simulacros">Simulacros</a> ${icon('right')} <span>Resultado</span></nav>
        <section class="card score-hero ${e.passed ? 'pass' : 'fail'}">
          <div class="score-main">
            ${ring(Math.round(((e.scaled - 100) / 900) * 100), 170, 16, e.passed ? 'var(--ok)' : 'var(--bad)', e.scaled)}
            <div>
              <span class="pill pill-${e.passed ? 'ok' : 'bad'} lg">${e.passed ? `${icon('trophy')} APROBADO` : 'NO APROBADO'}</span>
              <h1>${e.scaled} <small>/ 1000</small></h1>
              <p>${e.correct} de ${e.total} correctas (${Math.round(e.pct * 100)} %) | Tiempo: ${fmtTime(e.durationSec)} | ${fmtDate(e.date)}</p>
              <p class="muted">Puntaje mínimo para aprobar: 700. El puntaje es una aproximación al escalado oficial de AWS.</p>
            </div>
          </div>
        </section>
        <div class="grid-2-1">
          <section class="card">
            <div class="card-head"><h2>${icon('grid')} Desempeño por dominio</h2></div>
            ${DOMAINS.map(d => {
              const s = e.byDomain[d.id], p = pct(s.c, s.t);
              return `<div class="dom-result">
                <div class="domain-top"><strong>D${d.id}. ${esc(d.name)}</strong><span>${s.c}/${s.t} | ${p}%</span></div>
                ${bar(p, p >= 70 ? 'var(--ok)' : p >= 50 ? 'var(--aws)' : 'var(--bad)')}
              </div>`;
            }).join('')}
          </section>
          <section class="card reco">
            <div class="card-head"><h2>${icon('bulb')} Recomendación</h2></div>
            ${e.passed && weakest[0].p >= 70
              ? `<p>¡Gran resultado! Estás en buen camino. Repite simulacros hasta superar <strong>800 puntos</strong> de forma constante y luego agenda tu examen oficial.</p>
                 <a class="btn btn-aws btn-block" href="${LINKS.schedule}" target="_blank" rel="noopener">Agendar examen oficial ${icon('link')}</a>`
              : `<p>Enfoca tu estudio en <strong>${esc(weakest[0].d.name)}</strong> (${weakest[0].p}%)${weakest[1].p < 70 ? ` y <strong>${esc(weakest[1].d.name)}</strong> (${weakest[1].p}%)` : ''}.</p>
                 <a class="btn btn-primary btn-block" href="#/aprender#d${weakest[0].d.id}">Repasar dominio ${weakest[0].d.id}</a>
                 <a class="btn btn-ghost btn-block" href="#/quiz/d${weakest[0].d.id}">Quiz del dominio ${weakest[0].d.id}</a>`}
            <a class="btn btn-ghost btn-block" href="#/quiz/errores">Repasar mis errores</a>
          </section>
        </div>
        <section class="card">
          <div class="card-head">
            <h2>${icon('quiz')} Revisión de respuestas</h2>
            <div class="tabs">
              <button class="${filter === 'all' ? 'on' : ''}" data-f="all">Todas (${e.total})</button>
              <button class="${filter === 'bad' ? 'on' : ''}" data-f="bad">Incorrectas (${e.total - e.correct})</button>
              <button class="${filter === 'flag' ? 'on' : ''}" data-f="flag">Marcadas (${e.flags.length})</button>
            </div>
          </div>
          <div class="review-list">
            ${list.length ? list.map(x => `
              <details class="review ${x.ok ? 'ok' : 'bad'}">
                <summary>
                  <span class="rv-icon">${icon(x.ok ? 'check' : 'x')}</span>
                  <span class="rv-text"><small>Pregunta ${x.i + 1} | Dominio ${x.q.d}${x.flagged ? ' | Marcada' : ''}</small>${esc(x.q.q)}</span>
                  ${icon('right', 'rv-chev')}
                </summary>
                ${optionList(x.q, e.orders[x.id], x.sel, { checked: true })}
                <div class="feedback ${x.ok ? 'ok' : 'bad'}"><p>${esc(x.q.e)}</p><a href="#/aprender/${x.q.l}" class="small-link">Repasar: ${esc(LESSON[x.q.l].title)}</a></div>
              </details>`).join('') : '<p class="muted">No hay preguntas en este filtro.</p>'}
          </div>
        </section>`);
      $$('.tabs button').forEach(b => b.onclick = () => { filter = b.dataset.f; render(); });
    }
    render();
  }

  /* Progreso */
  function chart(exams) {
    if (exams.length < 1) return '<p class="muted">Completa simulacros para ver tu evolución.</p>';
    const W = 640, H = 220, P = 36;
    const x = (i) => exams.length === 1 ? W / 2 : P + (i * (W - 2 * P)) / (exams.length - 1);
    const y = (v) => H - P - ((v - 100) / 900) * (H - 2 * P);
    const pts = exams.map((e, i) => `${x(i)},${y(e.scaled)}`).join(' ');
    return `
      <svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Evolución de puntajes">
        ${[100, 400, 700, 1000].map(v => `<line x1="${P}" x2="${W - P}" y1="${y(v)}" y2="${y(v)}" class="${v === 700 ? 'pass-line' : 'grid-line'}"/><text x="${P - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
        <text x="${W - P}" y="${y(700) - 6}" text-anchor="end" class="pass-label">Aprobación 700</text>
        <polyline points="${pts}" class="line"/>
        ${exams.map((e, i) => `<circle cx="${x(i)}" cy="${y(e.scaled)}" r="5" class="${e.passed ? 'pt-ok' : 'pt-bad'}"><title>${e.scaled} | ${fmtDate(e.date)}</title></circle>`).join('')}
      </svg>`;
  }

  function viewProgress() {
    const u = Store.current();
    const m = metrics(u);
    const totalAns = Object.values(u.stats).reduce((a, s) => a + s.t, 0);
    const totalOk = Object.values(u.stats).reduce((a, s) => a + s.c, 0);
    shell('progreso', `
      <div class="page-head">
        <div><span class="eyebrow">Seguimiento</span><h1>Mi progreso</h1><p class="muted">Miembro desde ${fmtDate(u.createdAt)}</p></div>
        <div class="btn-row">
          <button class="btn btn-ghost" id="export">${icon('download')} Exportar progreso</button>
          <button class="btn btn-ghost danger-text" id="reset">${icon('refresh')} Reiniciar</button>
        </div>
      </div>
      <div class="stats">
        <div class="stat">${icon('target')}<div><strong>${m.readiness}%</strong><small>Índice de preparación</small></div></div>
        <div class="stat">${icon('quiz')}<div><strong>${totalAns}</strong><small>Preguntas respondidas</small></div></div>
        <div class="stat">${icon('check')}<div><strong>${pct(totalOk, totalAns)}%</strong><small>Precisión global</small></div></div>
        <div class="stat">${icon('trophy')}<div><strong>${m.bestScore || '-'}</strong><small>Mejor simulacro</small></div></div>
      </div>
      <section class="card"><div class="card-head"><h2>${icon('chart')} Evolución en simulacros</h2></div>${chart(u.exams)}</section>
      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2>${icon('grid')} Precisión por dominio</h2></div>
          ${DOMAINS.map(d => { const s = u.stats[d.id]; return `<div class="dom-result"><div class="domain-top"><strong>D${d.id}. ${esc(d.name)}</strong><span>${s.c}/${s.t} | ${pct(s.c, s.t)}%</span></div>${bar(pct(s.c, s.t), d.color)}</div>`; }).join('')}
        </section>
        <section class="card">
          <div class="card-head"><h2>${icon('quiz')} Últimos quizzes</h2></div>
          ${u.quizzes.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Quiz</th><th>Resultado</th></tr></thead><tbody>
            ${u.quizzes.slice(-8).reverse().map(q => `<tr><td>${fmtDate(q.date)}</td><td>${esc(q.title)}</td><td><span class="pill pill-${pct(q.c, q.t) >= 80 ? 'ok' : pct(q.c, q.t) >= 60 ? 'aws' : 'bad'}">${q.c}/${q.t}</span></td></tr>`).join('')}
          </tbody></table></div>` : '<p class="muted">Aún no has realizado quizzes.</p>'}
        </section>
      </div>
      <section class="card"><div class="card-head"><h2>${icon('clock')} Historial de simulacros</h2></div>${u.exams.length ? examTable(u) : '<p class="muted">Aún no has realizado simulacros.</p>'}</section>`);
    $('#export').onclick = () => {
      const blob = new Blob([JSON.stringify(Store.exportData(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `progreso-clf-c02-${u.name.replace(/\s+/g, '-').toLowerCase()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    };
    $('#reset').onclick = async () => {
      if (await modal({ title: 'Reiniciar progreso', body: '<p>Se eliminarán tus lecciones completadas, quizzes y simulacros. Esta acción no se puede deshacer.</p>', confirm: 'Reiniciar', danger: true })) {
        Store.resetProgress(); toast('Progreso reiniciado.'); viewProgress();
      }
    };
  }

  /* Recursos */
  function viewResources() {
    const res = [
      ['Página oficial de la certificación', 'Requisitos, costo, idiomas y registro.', LINKS.exam],
      ['Guía oficial del examen CLF-C02', 'Dominios, tareas y servicios dentro del alcance.', LINKS.guide],
      ['AWS Skill Builder', 'Cursos gratuitos y de pago, laboratorios y exámenes de práctica oficiales.', LINKS.skillbuilder],
      ['AWS Cloud Practitioner Essentials', 'Curso fundamental gratuito de AWS (aproximadamente 6 horas).', LINKS.essentials],
      ['AWS Well-Architected Framework', 'Los 6 pilares y buenas prácticas.', LINKS.wellarch],
      ['Whitepaper: Overview of AWS', 'Resumen oficial de todos los servicios.', LINKS.overview],
      ['AWS Pricing Calculator', 'Practica estimando costos de arquitecturas.', LINKS.calculator],
      ['Agendar el examen', 'Programa tu examen con Pearson VUE (en línea o en centro de pruebas).', LINKS.schedule]
    ];
    shell('recursos', `
      <div class="page-head"><div><span class="eyebrow">Orientación</span><h1>Recursos y datos del examen</h1><p class="muted">Todo lo que necesitas saber para presentar tu examen con confianza.</p></div></div>
      <section class="card">
        <div class="card-head"><h2>${icon('info')} El examen AWS Certified Cloud Practitioner (CLF-C02)</h2></div>
        <div class="facts-grid">
          <div><small>Preguntas</small><strong>65</strong><span>50 puntuables + 15 no puntuables</span></div>
          <div><small>Duración</small><strong>90 min</strong><span>Opción múltiple y respuesta múltiple</span></div>
          <div><small>Puntaje</small><strong>700 / 1000</strong><span>Escalado; no hay penalización por errores</span></div>
          <div><small>Costo</small><strong>100 USD</strong><span>En línea o en centro Pearson VUE</span></div>
          <div><small>Vigencia</small><strong>3 años</strong><span>Disponible en español</span></div>
          <div><small>Nivel</small><strong>Fundamental</strong><span>Recomendado: 6 meses de exposición a AWS</span></div>
        </div>
        <h3>Distribución de dominios</h3>
        ${DOMAINS.map(d => `<div class="dom-result"><div class="domain-top"><strong>D${d.id}. ${esc(d.name)}</strong><span>${d.weight}%</span></div>${bar(d.weight * 2.5, d.color)}</div>`).join('')}
      </section>
      <div class="grid-2-1">
        <section class="card">
          <div class="card-head"><h2>${icon('link')} Recursos oficiales</h2></div>
          <div class="res-list">
            ${res.map(([t, d, href]) => `<a class="res-item" href="${href}" target="_blank" rel="noopener"><div><strong>${esc(t)}</strong><small>${esc(d)}</small></div>${icon('link')}</a>`).join('')}
          </div>
        </section>
        <section class="card tigo-cta">
          <img src="assets/tigo-business-logo.svg" alt="Tigo Business">
          <h2>Acompañamiento Tigo Business</h2>
          <p>Como socio de AWS, Tigo Business te acompaña en la adopción de la nube y en la formación de tu equipo.</p>
          <ul>
            <li>${icon('check')} Asesoría para elegir tu ruta de certificación</li>
            <li>${icon('check')} Soluciones cloud gestionadas para tu empresa</li>
            <li>${icon('check')} Acompañamiento de tu ejecutivo de cuenta</li>
          </ul>
          <a class="btn btn-primary btn-block" href="${LINKS.tigo}" target="_blank" rel="noopener">Conocer Tigo Business ${icon('link')}</a>
          <h3>Consejos para el día del examen</h3>
          <ul class="tips">
            <li>Lee la pregunta completa y busca palabras clave: "más económico", "menor esfuerzo operativo", "alta disponibilidad".</li>
            <li>Descarta primero las opciones claramente incorrectas.</li>
            <li>No dejes preguntas en blanco: no se penalizan los errores.</li>
            <li>Marca las dudosas y vuelve a ellas al final.</li>
          </ul>
        </section>
      </div>`);
  }

  /* Administración */
  const daysAgo = (ts) => { const d = Math.floor((Date.now() - ts) / 86400000); return d <= 0 ? 'Hoy' : d === 1 ? 'Ayer' : `Hace ${d} días`; };

  async function viewAdmin(id) {
    if (!Store.isAdmin()) return (location.hash = '#/inicio');
    shell('admin', `<div class="card empty">${icon('users')}<h2>Cargando usuarios...</h2></div>`);
    let users;
    const hash = location.hash;
    try {
      users = await Store.listUsers();
      if (location.hash !== hash) return;
    } catch (e) {
      shell('admin', `<div class="card empty">${icon('info')}<h2>No se pudo cargar la información</h2><p class="muted">${esc(e.message)}</p></div>`);
      return;
    }
    if (id) return adminDetail(users.find(u => u.id === id));

    const rows = users.map(u => ({ u, m: metrics(u) }));
    const active7 = users.filter(u => Date.now() - u.lastActive < 7 * 86400000).length;
    const avgReady = rows.length ? Math.round(rows.reduce((a, r) => a + r.m.readiness, 0) / rows.length) : 0;
    const passed = rows.filter(r => r.m.fullExams.some(e => e.passed)).length;

    shell('admin', `
      <div class="page-head">
        <div><span class="eyebrow">Administración</span><h1>Panel de usuarios</h1><p class="muted">Crea, edita y da seguimiento al avance de cada cliente en su ruta de certificación.</p></div>
        <div class="btn-row" style="justify-content:flex-end">
          <button class="btn btn-ghost" id="pdf">${icon('download')} Informe PDF</button>
          <button class="btn btn-primary" id="create">${icon('plus')} Crear usuario</button>
        </div>
      </div>
      <div class="stats">
        <div class="stat">${icon('users')}<div><strong>${users.length}</strong><small>Usuarios registrados</small></div></div>
        <div class="stat">${icon('clock')}<div><strong>${active7}</strong><small>Activos últimos 7 días</small></div></div>
        <div class="stat">${icon('target')}<div><strong>${avgReady}%</strong><small>Preparación promedio</small></div></div>
        <div class="stat">${icon('trophy')}<div><strong>${passed}</strong><small>Aprobaron un simulacro completo</small></div></div>
      </div>
      <section class="card">
        <div class="card-head">
          <h2>${icon('users')} Usuarios</h2>
          <label class="search">${icon('search')}<input id="q" type="search" placeholder="Buscar usuario o empresa"></label>
        </div>
        <div class="table-wrap"><table class="tbl admin-tbl">
          <thead><tr><th>Usuario</th><th>Empresa</th><th>Lecciones</th><th>Quizzes</th><th>Simulacros</th><th>Mejor puntaje</th><th>Preparación</th><th>Última actividad</th></tr></thead>
          <tbody id="rows"></tbody>
        </table></div>
      </section>`);

    const filtered = (q) => {
      const term = q.trim().toLowerCase();
      return rows.filter(({ u }) => !term || [u.name, u.email, u.company].some(v => (v || '').toLowerCase().includes(term)));
    };
    const renderRows = (q) => {
      const list = filtered(q);
      $('#rows').innerHTML = list.length ? list.map(({ u, m }) => {
        const [label, cls] = readinessLabel(m.readiness);
        return `
          <tr class="clickable" data-id="${u.id}">
            <td><strong>${esc(u.name)}</strong>${u.role === 'admin' ? ' <span class="pill pill-tigo">Admin</span>' : ''}<br><small class="muted">${esc(u.email)}</small></td>
            <td>${esc(u.company || '-')}</td>
            <td>${m.lessonsDone}/${LESSONS.length}</td>
            <td>${u.quizzes.length}</td>
            <td>${u.exams.length}</td>
            <td>${m.bestScore ? `<strong>${m.bestScore}</strong>` : '-'}</td>
            <td><span class="pill pill-${cls}" title="${label}">${m.readiness}%</span></td>
            <td>${daysAgo(u.lastActive)}</td>
          </tr>`;
      }).join('') : '<tr><td colspan="8" class="muted">Sin resultados.</td></tr>';
      $$('#rows tr[data-id]').forEach(tr => tr.onclick = () => { location.hash = '#/admin/' + tr.dataset.id; });
    };
    renderRows('');
    $('#q').oninput = (e) => renderRows(e.target.value);

    $('#pdf').onclick = async (e) => {
      const btn = e.currentTarget;
      const term = $('#q').value.trim();
      const list = filtered(term);
      if (!list.length) return toast('No hay usuarios para incluir en el informe.', 'info');
      btn.disabled = true;
      try {
        await adminReport(list, term);
        toast('Informe descargado.');
      } catch (err) {
        toast(err.message || 'No se pudo generar el informe.', 'info');
      } finally {
        btn.disabled = false;
      }
    };

    $('#create').onclick = async () => {
      const data = await formModal({
        title: 'Crear usuario',
        confirm: 'Crear cuenta',
        fields: [
          { name: 'name', label: 'Nombre completo', required: true, placeholder: 'Ej. María Pérez' },
          { name: 'email', label: 'Correo electrónico', type: 'email', required: true, placeholder: 'usuario@empresa.com', autocomplete: 'off' },
          { name: 'company', label: 'Empresa (opcional)', placeholder: 'Ej. Mi Empresa S.A.' },
          { name: 'password', label: 'Contraseña temporal', type: 'password', required: true, minlength: 6, placeholder: 'Mínimo 6 caracteres', autocomplete: 'new-password' },
          { name: 'password2', label: 'Confirmar contraseña', type: 'password', required: true, minlength: 6, autocomplete: 'new-password' },
          { name: 'role', label: 'Rol', type: 'select', required: true, value: 'student', options: [
            { value: 'student', label: 'Estudiante' },
            { value: 'admin', label: 'Administrador' }
          ]}
        ]
      });
      if (!data) return;
      try {
        await Store.adminCreateUser(data);
        toast('Usuario creado.');
        viewAdmin();
      } catch (err) {
        toast(err.message, 'info');
      }
    };
  }

  const loadScript = (src) => new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('No se pudo cargar el generador de PDF. Revisa tu conexión.'));
    document.head.appendChild(s);
  });

  const svgToPng = (src, w, h) => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = w * 4; c.height = h * 4;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL('image/png'));
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });

  async function adminReport(list, term) {
    if (!window.jspdf) await loadScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js');
    if (!window.jspdf.jsPDF.API.autoTable) await loadScript('https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js');
    const [tigoLogo, awsLogo] = await Promise.all([svgToPng('assets/tigo-business-logo.svg', 140, 44), svgToPng('assets/aws-logo.svg', 304, 182)]);

    const doc = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const W = 297, H = 210, M = 14;
    const C = {
      tigo: [0, 55, 125], cyan: [0, 200, 255], aws: [255, 153, 0], ink: [35, 47, 62], muted: [100, 116, 139],
      line: [226, 232, 240], soft: [244, 247, 251], ok: [43, 182, 115], bad: [220, 38, 38], track: [233, 238, 245]
    };
    const LEVEL_COLOR = { ok: C.ok, aws: C.aws, tigo: C.tigo, muted: C.muted };
    const now = new Date();
    const stamp = now.toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + now.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
    const rows = [...list].sort((a, b) => b.m.readiness - a.m.readiness || a.u.name.localeCompare(b.u.name));
    const n = rows.length;
    const share = (k) => n ? Math.round(k / n * 100) : 0;
    const text = (s, x, y, { size = 9, color = C.ink, bold = false, align = 'left' } = {}) => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setFontSize(size);
      doc.setTextColor(...color);
      doc.text(String(s), x, y, { align });
    };

    // Encabezado
    if (tigoLogo) doc.addImage(tigoLogo, 'PNG', M, 10, 35, 11);
    if (awsLogo) doc.addImage(awsLogo, 'PNG', M + 41, 9.5, 20, 12);
    text('Informe de avance', W - M, 15.5, { size: 17, bold: true, color: C.tigo, align: 'right' });
    text('Generado el ' + stamp, W - M, 21, { size: 8.5, color: C.muted, align: 'right' });
    doc.setFillColor(...C.tigo); doc.rect(M, 25, W - 2 * M - 40, 1.2, 'F');
    doc.setFillColor(...C.aws); doc.rect(W - M - 40, 25, 40, 1.2, 'F');
    text('Academia Cloud Practitioner | Seguimiento de usuarios', M, 35, { size: 13, bold: true });
    text(`${n} ${n === 1 ? 'usuario incluido' : 'usuarios incluidos'}${term ? ` | Filtro aplicado: "${term}"` : ''} | Examen AWS Certified Cloud Practitioner CLF-C02`, M, 41, { size: 8.5, color: C.muted });

    // Indicadores
    const active7 = rows.filter(r => Date.now() - r.u.lastActive < 7 * 86400000).length;
    const avgReady = n ? Math.round(rows.reduce((a, r) => a + r.m.readiness, 0) / n) : 0;
    const passedAny = rows.filter(r => r.m.fullExams.some(e => e.passed)).length;
    const kpis = [
      [String(n), 'Usuarios registrados', C.tigo],
      [`${active7} (${share(active7)}%)`, 'Activos en los últimos 7 días', C.cyan],
      [`${avgReady}%`, 'Preparación promedio', C.aws],
      [`${passedAny} (${share(passedAny)}%)`, 'Aprobaron un simulacro completo', C.ok]
    ];
    const kw = (W - 2 * M - 3 * 6) / 4;
    kpis.forEach(([v, label, color], i) => {
      const x = M + i * (kw + 6);
      doc.setFillColor(...C.soft); doc.roundedRect(x, 46, kw, 22, 2, 2, 'F');
      doc.setFillColor(...color); doc.rect(x, 46, 1.6, 22, 'F');
      text(v, x + 7, 57, { size: 17, bold: true });
      text(label, x + 7, 63.5, { size: 8.5, color: C.muted });
    });

    // Gráficas
    const panel = (x, y, w, h, title, items, note) => {
      doc.setDrawColor(...C.line); doc.setLineWidth(0.3); doc.roundedRect(x, y, w, h, 2, 2, 'S');
      text(title, x + 5, y + 8, { size: 10.5, bold: true, color: C.tigo });
      const labelW = 58, valueW = 24;
      const trackX = x + 5 + labelW, trackW = w - 10 - labelW - valueW;
      const rowH = Math.min(9, (h - 14 - (note ? 6 : 0)) / items.length);
      items.forEach((it, i) => {
        const cy = y + 15 + i * rowH + rowH / 2;
        text(it.label, x + 5, cy + 1.2, { size: 8.2 });
        doc.setFillColor(...C.track); doc.roundedRect(trackX, cy - 2, trackW, 4, 1, 1, 'F');
        if (it.value > 0) { doc.setFillColor(...it.color); doc.roundedRect(trackX, cy - 2, Math.max(2, trackW * it.value / 100), 4, 1, 1, 'F'); }
        text(it.text, x + w - 5, cy + 1.2, { size: 8.2, bold: true, align: 'right' });
      });
      if (note) text(note, x + 5, y + h - 4, { size: 7.5, color: C.muted });
    };
    const pw = (W - 2 * M - 6) / 2, ph = 61, py1 = 74, py2 = py1 + ph + 5;

    const levels = [['Listo para certificarte', 'ok'], ['Casi listo', 'aws'], ['En progreso', 'tigo'], ['Iniciando el camino', 'muted']];
    panel(M, py1, pw, ph, 'Usuarios por nivel de preparación', levels.map(([label, cls]) => {
      const k = rows.filter(r => readinessLabel(r.m.readiness)[1] === cls).length;
      return { label, value: share(k), text: `${k} (${share(k)}%)`, color: LEVEL_COLOR[cls] };
    }), 'Listo: 85% o más | Casi listo: 70% a 84% | En progreso: 40% a 69% | Iniciando: menos de 40%');

    panel(M + pw + 6, py1, pw, ph, 'Precisión promedio por dominio', DOMAINS.map(d => {
      const c = rows.reduce((a, r) => a + r.u.stats[d.id].c, 0), t = rows.reduce((a, r) => a + r.u.stats[d.id].t, 0);
      const v = pct(c, t);
      return { label: `D${d.id} ${d.name}`, value: v, text: t ? `${v}%` : 'Sin datos', color: v >= 70 ? C.ok : v >= 50 ? C.aws : C.bad };
    }), 'Porcentaje de respuestas correctas en quizzes y simulacros de todos los usuarios.');

    panel(M, py2, pw, ph, 'Avance en la ruta de certificación', rows[0] ? rows[0].m.steps.slice(0, 5).map((s, i) => {
      const k = rows.filter(r => r.m.steps[i].done).length;
      return { label: `${i + 1}. ${s.title}`, value: share(k), text: `${k} (${share(k)}%)`, color: C.tigo };
    }) : [], 'Usuarios que completaron cada etapa de la ruta.');

    const fullStats = FULL_TYPES.map(t => {
      const tried = rows.filter(r => r.u.exams.some(e => e.type === t));
      return {
        tried: tried.length,
        ok: tried.filter(r => r.m.bestOf(t) >= PASS).length,
        avg: tried.length ? Math.round(tried.reduce((a, r) => a + r.m.bestOf(t), 0) / tried.length) : 0
      };
    });
    panel(M + pw + 6, py2, pw, ph, 'Aprobados en simulacros completos', fullStats.map((s, i) => ({
      label: `Simulacro ${i + 1} (${s.tried} ${s.tried === 1 ? 'lo presentó' : 'lo presentaron'})`, value: share(s.ok), text: `${s.ok} (${share(s.ok)}%)`, color: C.aws
    })), 'Mejor puntaje promedio: ' + fullStats.map((s, i) => `S${i + 1} ${s.tried ? s.avg : '-'}`).join(' | ') + '. Aprobación: 700.');

    // Detalle por usuario
    const levelOf = (r) => readinessLabel(r)[1];
    const domCell = (u, d) => u.stats[d].t ? pct(u.stats[d].c, u.stats[d].t) + '%' : '-';
    doc.addPage();
    text('Detalle por usuario', M, 30, { size: 13, bold: true });
    text('Ordenado de mayor a menor preparación. Precisión por dominio: D1 Conceptos | D2 Seguridad | D3 Tecnología | D4 Facturación.', M, 35.5, { size: 8.5, color: C.muted });
    const READY_COL = 7;
    doc.autoTable({
      startY: 40,
      margin: { top: 28, bottom: 18, left: M, right: M },
      head: [['#', 'Usuario', 'Empresa', 'Lecciones', 'Quizzes', 'Simulacros', 'Mejor puntaje', 'Preparación', 'Nivel', 'D1', 'D2', 'D3', 'D4', 'Última actividad']],
      body: rows.map(({ u, m }, i) => [
        i + 1, `${u.name}\n${u.email}`, u.company || '-', `${m.lessonsDone}/${LESSONS.length}`, u.quizzes.length, u.exams.length,
        m.bestScore || '-', `${m.readiness}%`, readinessLabel(m.readiness)[0], ...DOMAINS.map(d => domCell(u, d.id)), fmtDate(u.lastActive)
      ]),
      theme: 'grid',
      styles: { font: 'helvetica', fontSize: 8, cellPadding: 2, textColor: C.ink, lineColor: C.line, lineWidth: 0.2, valign: 'middle' },
      headStyles: { fillColor: C.tigo, textColor: 255, fontStyle: 'bold', halign: 'center' },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { halign: 'center', cellWidth: 8 }, 1: { cellWidth: 52 }, 2: { cellWidth: 30 },
        3: { halign: 'center' }, 4: { halign: 'center' }, 5: { halign: 'center' }, 6: { halign: 'center', fontStyle: 'bold' },
        7: { cellWidth: 30 }, 8: { cellWidth: 30, fontStyle: 'bold' },
        9: { halign: 'center' }, 10: { halign: 'center' }, 11: { halign: 'center' }, 12: { halign: 'center' }, 13: { halign: 'center', cellWidth: 24 }
      },
      didParseCell: (h) => {
        if (h.section !== 'body') return;
        const r = rows[h.row.index];
        if (h.column.index === 8) h.cell.styles.textColor = LEVEL_COLOR[levelOf(r.m.readiness)];
        if (h.column.index >= 9 && h.column.index <= 12) {
          const s = r.u.stats[h.column.index - 8];
          if (s.t) { const v = pct(s.c, s.t); h.cell.styles.textColor = v >= 70 ? C.ok : v >= 50 ? [196, 120, 0] : C.bad; }
        }
      },
      didDrawCell: (h) => {
        if (h.section !== 'body' || h.column.index !== READY_COL) return;
        const v = rows[h.row.index].m.readiness;
        const bx = h.cell.x + 12, bw = h.cell.width - 15, by = h.cell.y + h.cell.height / 2 - 1.4;
        doc.setFillColor(...C.track); doc.roundedRect(bx, by, bw, 2.8, 1, 1, 'F');
        if (v > 0) { doc.setFillColor(...LEVEL_COLOR[levelOf(v)]); doc.roundedRect(bx, by, Math.max(1.5, bw * v / 100), 2.8, 1, 1, 'F'); }
      }
    });

    // Historial de simulacros
    const attempts = rows.flatMap(({ u }) => u.exams.map(e => ({ u, e }))).sort((a, b) => a.u.name.localeCompare(b.u.name) || a.e.date - b.e.date);
    if (attempts.length) {
      let y = doc.lastAutoTable.finalY + 14;
      if (y > H - 50) { doc.addPage(); y = 30; }
      text('Historial de simulacros', M, y, { size: 13, bold: true });
      text('Todos los intentos registrados, agrupados por usuario y en orden cronológico.', M, y + 5.5, { size: 8.5, color: C.muted });
      doc.autoTable({
        startY: y + 10,
        margin: { top: 28, bottom: 18, left: M, right: M },
        head: [['Usuario', 'Simulacro', 'Fecha', 'Correctas', 'Precisión', 'Puntaje', 'Resultado']],
        body: attempts.map(({ u, e }) => [u.name, e.title, fmtDate(e.date), `${e.correct}/${e.total}`, `${pct(e.correct, e.total)}%`, e.scaled, e.passed ? 'Aprobado' : 'No aprobado']),
        theme: 'grid',
        styles: { font: 'helvetica', fontSize: 8, cellPadding: 2, textColor: C.ink, lineColor: C.line, lineWidth: 0.2 },
        headStyles: { fillColor: C.tigo, textColor: 255, fontStyle: 'bold', halign: 'center' },
        alternateRowStyles: { fillColor: [248, 250, 252] },
        columnStyles: { 2: { halign: 'center' }, 3: { halign: 'center' }, 4: { halign: 'center' }, 5: { halign: 'center', fontStyle: 'bold' }, 6: { halign: 'center', fontStyle: 'bold' } },
        didParseCell: (h) => { if (h.section === 'body' && h.column.index === 6) h.cell.styles.textColor = attempts[h.row.index].e.passed ? C.ok : C.bad; }
      });
    }

    // Encabezado reducido y pie de página
    const pages = doc.getNumberOfPages();
    for (let p = 1; p <= pages; p++) {
      doc.setPage(p);
      if (p > 1) {
        if (tigoLogo) doc.addImage(tigoLogo, 'PNG', M, 9, 25, 7.9);
        if (awsLogo) doc.addImage(awsLogo, 'PNG', M + 29, 8.6, 14, 8.4);
        text('Informe de avance | Academia Cloud Practitioner', W - M, 14.5, { size: 9, bold: true, color: C.tigo, align: 'right' });
        doc.setDrawColor(...C.line); doc.setLineWidth(0.3); doc.line(M, 20, W - M, 20);
      }
      doc.setDrawColor(...C.line); doc.setLineWidth(0.3); doc.line(M, H - 12, W - M, H - 12);
      text('Academia Cloud Practitioner | Tigo Business', M, H - 7, { size: 7.5, color: C.muted });
      text(`Página ${p} de ${pages}`, W - M, H - 7, { size: 7.5, color: C.muted, align: 'right' });
    }

    doc.save(`informe-academia-clf-c02-${now.toISOString().slice(0, 10)}.pdf`);
  }

  function adminDetail(u) {
    if (!u) return (location.hash = '#/admin');
    const me = Store.current();
    const isSelf = me && me.id === u.id;
    const m = metrics(u);
    const [label, cls] = readinessLabel(m.readiness);
    shell('admin', `
      <nav class="crumbs"><a href="#/admin">Panel de usuarios</a> ${icon('right')} <span>${esc(u.name)}</span></nav>
      <section class="card admin-profile">
        <div class="avatar lg">${esc(u.name.split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase())}</div>
        <div class="grow">
          <h1>${esc(u.name)}${u.role === 'admin' ? ' <span class="pill pill-tigo">Admin</span>' : ''}</h1>
          <p class="muted">${esc(u.email)}${u.company ? ' | ' + esc(u.company) : ''}</p>
          <p class="muted">Registrado el ${fmtDate(u.createdAt)} | Última actividad: ${daysAgo(u.lastActive)}</p>
        </div>
        <div class="hero-ring plain">${ring(m.readiness, 120, 12)}<span class="pill pill-${cls}">${label}</span></div>
      </section>
      <section class="card admin-actions">
        <div class="card-head"><h2>${icon('users')} Gestión de la cuenta</h2></div>
        <div class="btn-row" style="justify-content:flex-start">
          <button class="btn btn-primary" id="edit">${icon('edit')} Editar datos</button>
          <button class="btn btn-ghost" id="pass">${icon('key')} Cambiar contraseña</button>
          <button class="btn btn-ghost" id="reset">${icon('refresh')} Reiniciar progreso</button>
          <button class="btn btn-danger" id="del" ${isSelf ? 'disabled title="No puedes eliminar tu propia cuenta"' : ''}>${icon('trash')} Eliminar usuario</button>
        </div>
      </section>
      <div class="stats">
        <div class="stat">${icon('book')}<div><strong>${m.lessonsDone}/${LESSONS.length}</strong><small>Lecciones completadas</small></div></div>
        <div class="stat">${icon('quiz')}<div><strong>${u.quizzes.length}</strong><small>Quizzes realizados</small></div></div>
        <div class="stat">${icon('clock')}<div><strong>${u.exams.length}</strong><small>Simulacros realizados</small></div></div>
        <div class="stat">${icon('trophy')}<div><strong>${m.bestScore || '-'}</strong><small>Mejor puntaje</small></div></div>
      </div>
      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2>${icon('route')} Ruta de certificación</h2></div>
          <ol class="roadmap compact">
            ${m.steps.map((s, i) => `<li class="${s.done ? 'done' : i === m.currentStep ? 'current' : ''}"><div class="rm-dot">${s.done ? icon('check') : i + 1}</div><div class="rm-body"><strong>${esc(s.title)}</strong><p>${esc(s.desc)}</p></div></li>`).join('')}
          </ol>
        </section>
        <section class="card">
          <div class="card-head"><h2>${icon('grid')} Precisión por dominio</h2></div>
          ${DOMAINS.map(d => { const s = u.stats[d.id]; return `<div class="dom-result"><div class="domain-top"><strong>D${d.id}. ${esc(d.name)}</strong><span>${s.c}/${s.t} | ${pct(s.c, s.t)}%</span></div>${bar(pct(s.c, s.t), d.color)}</div>`; }).join('')}
        </section>
      </div>
      <section class="card"><div class="card-head"><h2>${icon('chart')} Evolución en simulacros</h2></div>${chart(u.exams)}</section>
      <section class="card"><div class="card-head"><h2>${icon('clock')} Historial de simulacros</h2></div>${u.exams.length ? examTable(u, false) : '<p class="muted">Aún no ha realizado simulacros.</p>'}</section>`);

    $('#edit').onclick = async () => {
      const data = await formModal({
        title: 'Editar usuario',
        confirm: 'Guardar cambios',
        fields: [
          { name: 'email', label: 'Correo electrónico', value: u.email, readonly: true },
          { name: 'name', label: 'Nombre completo', required: true, value: u.name },
          { name: 'company', label: 'Empresa (opcional)', value: u.company || '' },
          { name: 'role', label: 'Rol', type: 'select', required: true, value: u.role, options: [
            { value: 'student', label: 'Estudiante' },
            { value: 'admin', label: 'Administrador' }
          ]}
        ]
      });
      if (!data) return;
      try {
        await Store.adminUpdateUser(u.id, data);
        toast('Datos actualizados.');
        if (isSelf && data.role !== 'admin') location.hash = '#/inicio';
        else viewAdmin(u.id);
      } catch (err) {
        toast(err.message, 'info');
      }
    };

    $('#pass').onclick = async () => {
      const data = await formModal({
        title: 'Cambiar contraseña',
        confirm: 'Actualizar contraseña',
        fields: [
          { name: 'password', label: 'Nueva contraseña', type: 'password', required: true, minlength: 6, placeholder: 'Mínimo 6 caracteres', autocomplete: 'new-password' },
          { name: 'password2', label: 'Confirmar contraseña', type: 'password', required: true, minlength: 6, autocomplete: 'new-password' }
        ]
      });
      if (!data) return;
      try {
        await Store.adminSetPassword(u.id, data.password);
        toast('Contraseña actualizada.');
      } catch (err) {
        toast(err.message, 'info');
      }
    };

    $('#reset').onclick = async () => {
      const ok = await modal({
        title: 'Reiniciar progreso',
        body: `<p>Se borrarán lecciones, quizzes, simulacros y estadísticas de <strong>${esc(u.name)}</strong>. Esta acción no se puede deshacer.</p>`,
        confirm: 'Reiniciar',
        danger: true
      });
      if (!ok) return;
      try {
        await Store.adminResetUser(u.id);
        toast('Progreso reiniciado.');
        viewAdmin(u.id);
      } catch (err) {
        toast(err.message, 'info');
      }
    };

    $('#del').onclick = async () => {
      if (isSelf) return;
      const ok = await modal({
        title: 'Eliminar usuario',
        body: `<p>Se eliminará permanentemente la cuenta de <strong>${esc(u.name)}</strong> (${esc(u.email)}) y todo su progreso.</p>`,
        confirm: 'Eliminar',
        danger: true
      });
      if (!ok) return;
      try {
        await Store.adminDeleteUser(u.id);
        toast('Usuario eliminado.');
        location.hash = '#/admin';
      } catch (err) {
        toast(err.message, 'info');
      }
    };
  }

  /* Router */
  function router() {
    if (cleanup) { cleanup(); cleanup = null; }
    document.body.classList.remove('nav-open');
    $$('.modal-backdrop').forEach(m => m.remove());
    const hash = location.hash || '#/inicio';
    const [route, param] = hash.slice(2).split('#')[0].split('/');
    const user = Store.current();
    if (!user && !['login', 'registro'].includes(route)) return (location.hash = '#/login');
    if (user && ['login', 'registro'].includes(route)) return (location.hash = '#/inicio');
    switch (route) {
      case 'login': return viewAuth('login');
      case 'registro': return viewAuth('registro');
      case 'inicio': return viewHome();
      case 'aprender': return param ? viewLesson(param) : viewLearn();
      case 'quiz': return viewQuiz(param);
      case 'simulacros': return viewExams();
      case 'examen': return viewExam(param);
      case 'resultado': return viewResult(param);
      case 'progreso': return viewProgress();
      case 'recursos': return viewResources();
      case 'admin': return viewAdmin(param);
      default: location.hash = '#/inicio';
    }
  }

  Store.onSyncError(() => toast('No se pudo guardar tu progreso en la nube. Revisa tu conexión.', 'info'));
  app.innerHTML = '<div class="boot"><img src="assets/tigo-business-logo.svg" alt="Tigo Business"><span class="brand-sep"></span><img src="assets/aws-logo.svg" alt="AWS"></div>';
  Store.init()
    .catch(e => setTimeout(() => toast(e.message, 'info'), 300))
    .finally(() => {
      window.addEventListener('hashchange', router);
      router();
    });
})();
