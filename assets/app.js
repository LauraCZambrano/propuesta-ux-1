/* TarimaH — utilidades compartidas de la maqueta (sin frameworks, sin peticiones).
   Inyecta el shell del dashboard, y expone iconos, toasts, modales, tabs y pipeline. */
(function () {
  'use strict';

  const qs = (sel, ctx) => (ctx || document).querySelector(sel);
  const qsa = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- Iconos (SVG inline, trazo 2px) ---------- */
  const PATHS = {
    'pen': '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'megaphone': '<path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'calendar': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    'trash': '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    'pencil': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    'image': '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    'paperclip': '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    'mic': '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
    'send': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'play': '<polygon points="6 3 20 12 6 21 6 3"/>',
    'pause': '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    'instagram': '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
    'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'sparkles': '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    'refresh': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'eye': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    'music': '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    'credit-card': '<rect width="22" height="14" x="1" y="5" rx="2"/><path d="M1 10h22"/>',
    'alert-circle': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    'file-audio': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M10 16a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0z"/>',
    'video': '<path d="m16 13 5.22 3.13A.5.5 0 0 0 22 15.7V8.3a.5.5 0 0 0-.78-.42L16 11"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'
  };

  function icon(name, size) {
    const s = size || 18;
    return '<svg aria-hidden="true" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (PATHS[name] || '') + '</svg>';
  }

  /* ---------- Estado simulado (nombre del usuario, onboarding) ---------- */
  const store = {
    get(key, fallback) {
      try { return localStorage.getItem('tarimah.' + key) || fallback; } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('tarimah.' + key, value); } catch (e) { /* file:// sin storage: se ignora */ }
    }
  };

  function currentUser() {
    const base = window.MOCK ? MOCK.user : { name: 'Ana Robles', initials: 'AR', email: 'ana@parteaguas.mx', plan: 'Profesional' };
    const name = store.get('nombre', base.name);
    const initials = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || base.initials;
    return Object.assign({}, base, { name: name, initials: initials });
  }

  /* ---------- Shell del dashboard ---------- */
  const NAV = [
    { group: 'Crear' },
    { key: 'nueva', label: 'Nueva columna', href: 'nueva-columna.html', icon: 'pen' },
    { key: 'columnas', label: 'Mis columnas', href: 'columnas.html', icon: 'file-text' },
    { group: 'Difundir' },
    { key: 'publicidad', label: 'Espacio publicitario', href: 'publicidad.html', icon: 'megaphone' },
    { group: 'Sistema' },
    { key: 'logs', label: 'Logs de errores', href: 'logs.html', icon: 'alert-triangle' },
    { key: 'config', label: 'Configuración', href: 'configuracion.html', icon: 'settings' }
  ];

  function buildShell() {
    const body = document.body;
    if (!body.hasAttribute('data-shell')) return;
    const active = body.getAttribute('data-active') || '';
    const user = currentUser();

    const items = NAV.map(item => {
      if (item.group) return '<p class="side-label">' + item.group + '</p>';
      const current = item.key === active ? ' aria-current="page"' : '';
      return '<a class="nav-item" href="' + item.href + '"' + current + '>' + icon(item.icon) + '<span>' + item.label + '</span></a>';
    }).join('');

    const sidebar =
      '<nav class="sidebar" aria-label="Navegación principal">' +
      '<a class="side-logo" href="nueva-columna.html" aria-label="TarimaH, ir al inicio"><img class="logo-img logo-img--invert" src="assets/tarimah-logo.png" alt="TarimaH"></a>' +
      '<div class="side-nav">' + items + '</div>' +
      '<div class="side-foot"><div class="plan-chip"><span class="plan-name">Plan ' + user.plan + '</span><a href="plan.html">Gestionar</a></div></div>' +
      '</nav>';

    const crumb = body.getAttribute('data-crumb') || '';
    const parent = body.getAttribute('data-crumb-parent') || '';
    const parentHref = body.getAttribute('data-crumb-parent-href') || '#';
    let crumbs = '<span class="crumbs">';
    if (parent) crumbs += '<a href="' + parentHref + '">' + parent + '</a><span class="sep" aria-hidden="true">›</span>';
    crumbs += '<strong>' + crumb + '</strong></span>';

    const topbar =
      '<header class="topbar">' +
      '<a class="mobile-logo" href="nueva-columna.html" aria-label="TarimaH"><img class="logo-img logo-img--invert" src="assets/tarimah-logo.png" alt="TarimaH"></a>' +
      crumbs +
      '<div class="topbar-right">' +
      '<details class="user-menu"><summary aria-label="Menú de usuario"><span class="avatar">' + user.initials + '</span>' + icon('chevron-down', 16) + '</summary>' +
      '<div class="menu"><div class="menu-head"><p class="mh-name">' + user.name + '</p><p class="mh-mail">' + user.email + '</p></div>' +
      '<a class="menu-item" href="perfil.html">' + icon('user', 16) + 'Perfil</a>' +
      '<a class="menu-item" href="configuracion.html">' + icon('settings', 16) + 'Configuración</a>' +
      '<a class="menu-item" href="plan.html">' + icon('credit-card', 16) + 'Plan y facturación</a>' +
      '<a class="menu-item menu-item--danger" href="login.html">' + icon('log-out', 16) + 'Cerrar sesión</a>' +
      '</div></details></div></header>';

    const bottomItems = NAV.filter(i => !i.group && i.key !== 'logs').map(item => {
      const current = item.key === active ? ' aria-current="page"' : '';
      const short = { nueva: 'Nueva', columnas: 'Columnas', publicidad: 'Publicidad', config: 'Config' }[item.key] || item.label;
      return '<a href="' + item.href + '"' + current + '>' + icon(item.icon, 20) + '<span>' + short + '</span></a>';
    }).join('');
    const bottomnav = '<nav class="bottomnav" aria-label="Navegación móvil">' + bottomItems + '</nav>';

    const main = qs('.shell-main');
    body.insertAdjacentHTML('afterbegin', sidebar);
    if (main) main.insertAdjacentHTML('afterbegin', topbar);
    body.insertAdjacentHTML('beforeend', bottomnav);

    document.addEventListener('click', e => {
      const menu = qs('.user-menu[open]');
      if (menu && !menu.contains(e.target)) menu.removeAttribute('open');
    });
  }

  /* ---------- Toasts ---------- */
  function toast(title, desc, type) {
    let stack = qs('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      stack.setAttribute('role', 'status');
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    const el = document.createElement('div');
    el.className = 'toast' + (type ? ' toast--' + type : '');
    const ic = type === 'success' ? 'check' : type === 'error' ? 'alert-circle' : 'sparkles';
    el.innerHTML = icon(ic, 18) + '<div><strong>' + title + '</strong>' + (desc ? '<span class="toast-desc">' + desc + '</span>' : '') + '</div>';
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s';
      setTimeout(() => el.remove(), 320);
    }, 4200);
  }

  /* ---------- Modales ---------- */
  let lastFocus = null;
  function openModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    lastFocus = document.activeElement;
    backdrop.classList.add('is-open');
    const target = qs('[data-autofocus]', backdrop) || qs('button, a, input, textarea, select', backdrop);
    if (target) target.focus();
  }
  function closeModal(backdrop) {
    backdrop.classList.remove('is-open');
    if (lastFocus) { lastFocus.focus(); lastFocus = null; }
  }
  function wireModals() {
    document.addEventListener('click', e => {
      const opener = e.target.closest('[data-open-modal]');
      if (opener) { e.preventDefault(); openModal(opener.getAttribute('data-open-modal')); return; }
      const closer = e.target.closest('[data-close-modal]');
      if (closer) { closeModal(closer.closest('.modal-backdrop')); return; }
      if (e.target.classList && e.target.classList.contains('modal-backdrop')) closeModal(e.target);
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const open = qs('.modal-backdrop.is-open');
      if (open) closeModal(open);
    });
  }

  /* ---------- Tabs accesibles ---------- */
  function initTabs(root) {
    const tabs = qsa('[role="tab"]', root);
    const select = tab => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', e => {
        let next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next); }
      });
    });
  }

  /* ---------- Pipeline editorial (estado de una columna) ---------- */
  const STAGES = [
    { key: 'investigado', label: 'Investigado' },
    { key: 'multimedia', label: 'Multimedia' },
    { key: 'distribuido', label: 'Distribuido' },
    { key: 'completado', label: 'Completado' }
  ];
  const NEXT_ACTION = {
    investigado: 'Siguiente paso: generar multimedia',
    multimedia: 'Siguiente paso: publicar',
    distribuido: 'Finalizando PDF editorial…',
    completado: 'Flujo completo'
  };

  function pipeline(status) {
    const idx = STAGES.findIndex(s => s.key === status);
    let html = '<div class="pipeline" role="img" aria-label="Estado: ' + status + '. ' + NEXT_ACTION[status] + '">';
    STAGES.forEach((s, i) => {
      const cls = i < idx ? 'done' : i === idx ? 'current' : '';
      html += '<span class="pl-step ' + cls + '"><span class="pl-dot"></span><span class="pl-label">' + s.label + '</span></span>';
      if (i < STAGES.length - 1) html += '<span class="pl-bar' + (i < idx ? ' done' : '') + '"></span>';
    });
    return html + '</div>';
  }

  function statusBadge(status) {
    return '<span class="badge badge--' + status + '">' + status + '</span>';
  }

  /* ---------- Landing: nav al hacer scroll y aparición de secciones ---------- */
  function initLanding() {
    const nav = qs('.lnav');
    if (nav) {
      const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    const reveals = qsa('.fade-up');
    if (reveals.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      reveals.forEach(el => io.observe(el));
    } else {
      reveals.forEach(el => el.classList.add('in'));
    }
  }

  /* ---------- Mostrar/ocultar contraseña ---------- */
  function wirePasswordToggles() {
    qsa('[data-toggle-pw]').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.getAttribute('data-toggle-pw'));
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.innerHTML = icon(show ? 'eye-off' : 'eye', 18);
        btn.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
      });
    });
  }

  /* ---------- Iconos declarativos: <span data-icon="mic"></span> ---------- */
  function hydrateIcons(ctx) {
    qsa('[data-icon]', ctx).forEach(el => {
      el.innerHTML = icon(el.getAttribute('data-icon'), parseInt(el.getAttribute('data-icon-size') || '18', 10));
    });
  }

  /* ---------- Inicio ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    buildShell();
    hydrateIcons();
    wireModals();
    wirePasswordToggles();
    initLanding();
    qsa('[data-tabs]').forEach(initTabs);
  });

  window.TARIMAH = { icon, toast, openModal, closeModal, pipeline, statusBadge, store, currentUser, NEXT_ACTION, hydrateIcons, qs, qsa };
})();
