/* ==========================================================
   RAIANE BEAUTYS — comportamento do site
   - Links do WhatsApp com mensagem automática
   - Menu mobile, cabeçalho e item ativo do menu
   - Animações ao rolar
   - Filtro e lightbox da galeria
   ========================================================== */
(() => {
  'use strict';

  /* ---------- WhatsApp ---------- */
  const WA_NUMBER = '5563992456774';
  const DEFAULT_MSG =
    'Olá, Raiane! Conheci seu site e gostaria de saber mais sobre os procedimentos e agendar um horário.';
  const serviceMsg = (nome) =>
    `Olá, Raiane! Tenho interesse no procedimento de ${nome}. Gostaria de saber mais e verificar os horários disponíveis.`;
  const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  document.querySelectorAll('[data-wa]').forEach((a) => {
    const nome = a.dataset.service;
    a.href = waLink(nome ? serviceMsg(nome) : DEFAULT_MSG);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });

  /* ---------- Cabeçalho ---------- */
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');

  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Item ativo do menu ---------- */
  const links = [...document.querySelectorAll('.nav__link')];
  const sections = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => {
          const on = l.getAttribute('href') === `#${entry.target.id}`;
          l.classList.toggle('is-active', on);
          if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Animações ao entrar na tela ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Galeria: filtro ---------- */
  const items = [...document.querySelectorAll('.g-item')];
  const chips = [...document.querySelectorAll('.chip')];

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      items.forEach((item) => {
        const show = f === 'todos' || item.dataset.category === f;
        item.hidden = !show;
        if (show) item.classList.add('is-visible');
      });
    });
  });

  /* ---------- Galeria: lightbox ---------- */
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('figcaption');
  const btnClose = lb.querySelector('.lb-close');
  const btnPrev = lb.querySelector('.lb-prev');
  const btnNext = lb.querySelector('.lb-next');

  let current = 0;
  let list = [];
  let lastFocus = null;

  const openable = () => items.filter((i) => !i.hidden && i.querySelector('.g-open'));

  const show = (index) => {
    current = (index + list.length) % list.length;
    const item = list[current];
    const img = item.querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = item.dataset.label || '';
    const multiple = list.length > 1;
    btnPrev.hidden = !multiple;
    btnNext.hidden = !multiple;
  };

  const open = (item) => {
    list = openable();
    const idx = list.indexOf(item);
    if (idx < 0) return;
    lastFocus = document.activeElement;
    show(idx);
    lb.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    btnClose.focus();
  };

  const close = () => {
    lb.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => { lb.hidden = true; lbImg.removeAttribute('src'); }, 250);
    if (lastFocus) lastFocus.focus();
  };

  items.forEach((item) => {
    const btn = item.querySelector('.g-open');
    if (btn) btn.addEventListener('click', () => open(item));
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => show(current - 1));
  btnNext.addEventListener('click', () => show(current + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'Tab') {
      // mantém o foco dentro do lightbox
      const focusables = [...lb.querySelectorAll('button')].filter((b) => !b.hidden);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Gesto de deslizar no celular
  let startX = null;
  lb.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50 && list.length > 1) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });
})();
