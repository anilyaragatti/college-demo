(() => {
  const header = document.querySelector('[data-header]');
  const toggle = header?.querySelector('.menu-toggle');
  const nav = header?.querySelector('.primary-nav');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const moreWrap = header?.querySelector('[data-more-menu]');
  const moreTrigger = moreWrap?.querySelector('.nav-more__trigger');
  const morePanel = moreWrap?.querySelector('.nav-more__panel');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileMq = window.matchMedia('(max-width: 767px)');
  const compactMq = window.matchMedia('(max-width: 1050px)');

  if (header && toggle && nav && moreTrigger && morePanel) {
    morePanel.hidden = true;
    document.documentElement.classList.add('nav-ready');
  }
  const setMoreOpen = open => {
    if (!moreTrigger || !morePanel) return;
    moreTrigger.setAttribute('aria-expanded', String(open));
    morePanel.hidden = !open;
  };
  moreTrigger?.addEventListener('click', event => {
    event.stopPropagation();
    setMoreOpen(moreTrigger.getAttribute('aria-expanded') !== 'true');
  });
  morePanel?.addEventListener('keydown', event => {
    if (event.key === 'Escape') { setMoreOpen(false); moreTrigger.focus(); }
  });

  if (toggle && header && nav) {
    const closeDrawer = (restoreFocus = false) => {
      header.classList.remove('is-menu-open');
      document.body.classList.remove('drawer-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.querySelector('.sr-only').textContent = 'Open menu';
      if (backdrop) backdrop.hidden = true;
      setMoreOpen(false);
      if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => {
      if (toggle.getAttribute('aria-expanded') === 'true') { closeDrawer(false); return; }
      header.classList.add('is-menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.querySelector('.sr-only').textContent = 'Close menu';
      if (mobileMq.matches && backdrop) {
        backdrop.hidden = false;
        document.body.classList.add('drawer-open');
      }
      if (compactMq.matches) nav.querySelector('a')?.focus();
    });
    nav.addEventListener('click', event => { if (event.target.closest('a')) closeDrawer(false); });
    backdrop?.addEventListener('click', () => closeDrawer(true));
    compactMq.addEventListener('change', () => closeDrawer(false));
    mobileMq.addEventListener('change', () => closeDrawer(false));
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (header.classList.contains('is-menu-open')) closeDrawer(true);
      else if (moreTrigger?.getAttribute('aria-expanded') === 'true') { setMoreOpen(false); moreTrigger.focus(); }
    });
    document.addEventListener('click', event => {
      if (!header.contains(event.target)) {
        setMoreOpen(false);
        if (header.classList.contains('is-menu-open')) closeDrawer(false);
      }
    });
  }

  let rafScheduled = false;
  const syncScroll = () => {
    const y = window.scrollY || 0;
    header?.classList.toggle('is-shrunk', y > 24);
    const progress = document.querySelectorAll(".header-progress span");
    if (progress.length) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.forEach(bar => { bar.style.width = `${max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0}%`; });
    }
    rafScheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!rafScheduled) {
      rafScheduled = true;
      window.requestAnimationFrame(syncScroll);
    }
  }, { passive: true });
  window.addEventListener('resize', syncScroll, { passive: true });
  syncScroll();

  const revealEls = [...document.querySelectorAll('[data-reveal]')];
  if (revealEls.length && 'IntersectionObserver' in window && !reducedMotion.matches) {
    document.documentElement.classList.add('js-reveal-ready');
    const observer = new IntersectionObserver((entries) => {
      let delay = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.transitionDelay = `${Math.min(delay, 210)}ms`;
        delay += 70;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => observer.observe(el));
  }

  const strip = document.querySelector('.home-photo-strip');
  if (strip) {
    const track = strip.querySelector('.home-photo-strip__track');
    const control = strip.querySelector('.photo-strip-toggle');
    if (!track || !control || track.children.length < 2) return;
    const clones = [...track.children].map((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('img').forEach((img) => { img.alt = ''; });
      return clone;
    });
    clones.forEach((c) => track.appendChild(c));
    let paused = false;
    const syncStrip = () => {
      strip.classList.toggle('strip-running', !reducedMotion.matches);
      strip.classList.toggle('strip-paused', paused);
      control.hidden = reducedMotion.matches;
      control.textContent = paused ? control.dataset.playLabel : control.dataset.pauseLabel;
    };
    control.addEventListener('click', () => { paused = !paused; syncStrip(); });
    strip.addEventListener('touchstart', () => { paused = true; syncStrip(); }, { passive: true });
    reducedMotion.addEventListener('change', syncStrip);
    syncStrip();
  }
})();
