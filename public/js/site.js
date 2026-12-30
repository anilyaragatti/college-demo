(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const progress = document.querySelector('.header-progress span');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (toggle && header && nav) {
    const closeMenu = (returnFocus = false) => {
      header.classList.remove('is-menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.querySelector('.sr-only').textContent = 'Open menu';
      if (returnFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      if (open) closeMenu();
      else {
        header.classList.add('is-menu-open');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.querySelector('.sr-only').textContent = 'Close menu';
      }
    });
    nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && header.classList.contains('is-menu-open')) closeMenu(true);
    });
    document.addEventListener('click', event => {
      if (header.classList.contains('is-menu-open') && !header.contains(event.target)) closeMenu();
    });
    header.classList.add('menu-ready');
  }

  if (progress) {
    let scheduled = false;
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${range > 0 ? Math.min(100, Math.max(0, window.scrollY / range * 100)) : 0}%`;
      scheduled = false;
    };
    window.addEventListener('scroll', () => {
      if (!scheduled) { scheduled = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-enter');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('main > .inner-section, main > .museum-section, main > .campus-section, main > .closing-banner, main > .intro-section').forEach(section => observer.observe(section));
    reducedMotion.addEventListener('change', event => { if (event.matches) observer.disconnect(); });
  }

  const strip = document.querySelector('.home-photo-strip');
  if (strip) {
    const track = strip.querySelector('.home-photo-strip__track');
    const control = strip.querySelector('.photo-strip-toggle');
    if (!track || !control || track.children.length < 2) return;
    const duplicate = [...track.children].map(item => {
      const clone = item.cloneNode(true);
      clone.alt = '';
      clone.setAttribute('aria-hidden', 'true');
      return clone;
    });
    duplicate.forEach(item => track.appendChild(item));
    let paused = false;
    const sync = () => {
      strip.classList.toggle('strip-running', !reducedMotion.matches);
      strip.classList.toggle('strip-paused', paused);
      control.hidden = reducedMotion.matches;
      control.textContent = paused ? control.dataset.playLabel : control.dataset.pauseLabel;
    };
    control.addEventListener('click', () => { paused = !paused; sync(); });
    strip.addEventListener('touchstart', () => { paused = true; sync(); }, { passive: true });
    reducedMotion.addEventListener('change', sync);
    sync();
  }
})();
