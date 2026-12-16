'use strict';

(() => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const mobileQuery = window.matchMedia('(max-width: 760px)');
  const track = document.querySelector('#project-track');
  const progress = document.querySelector('#carousel-progress');
  const count = document.querySelector('#carousel-count');

  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  function closeMenu() {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Открыть меню');
    nav?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    nav?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (!mobileQuery.matches) closeMenu();
  });

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.project-card')];
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      const filter = button.dataset.filter;
      cards.forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      });
      updateCarouselProgress();
      track?.scrollTo({ left: 0, behavior: 'smooth' });
    });
  });

  function visibleCards() {
    return cards.filter((card) => !card.hidden);
  }

  function updateCarouselProgress() {
    if (!track || !progress || !count) return;
    const visible = visibleCards();
    if (!visible.length) {
      progress.style.width = '0%';
      count.textContent = '00 — 00';
      return;
    }
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const fraction = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
    const current = Math.min(visible.length, Math.max(1, Math.round(fraction * (visible.length - 1)) + 1));
    progress.style.width = `${Math.max(14, fraction * 100)}%`;
    count.textContent = `${String(current).padStart(2, '0')} — ${String(visible.length).padStart(2, '0')}`;
  }

  track?.addEventListener('scroll', updateCarouselProgress, { passive: true });
  document.querySelectorAll('[data-carousel]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!track) return;
      const direction = button.dataset.carousel === 'next' ? 1 : -1;
      const firstCard = visibleCards()[0];
      const distance = firstCard ? firstCard.getBoundingClientRect().width + 18 : track.clientWidth * .8;
      track.scrollBy({ left: direction * distance, behavior: 'smooth' });
    });
  });
  updateCarouselProgress();
  window.addEventListener('resize', updateCarouselProgress);

  const form = document.querySelector('#contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    const type = form.elements.type.value;
    const status = document.querySelector('#form-status');
    status.textContent = `Спасибо${name ? `, ${name}` : ''}! Запрос по направлению «${type || 'не указано'}» подготовлен. Это демонстрационная форма — серверная отправка не настроена.`;
    form.querySelector('button[type="submit"]').innerHTML = 'Запрос подготовлен <span aria-hidden="true">✓</span>';
  });
})();
