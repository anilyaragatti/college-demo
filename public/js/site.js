(() => {
  const themeButton = document.querySelector('.theme-toggle');
  const applyTheme = theme => {
    document.documentElement.dataset.theme = theme;
    themeButton?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    const browserColor = document.getElementById('browser-theme-color');
    if (browserColor) browserColor.content = theme === 'dark' ? '#0E1A33' : '#1E3A6E';
  };
  applyTheme(document.documentElement.dataset.theme || 'light');
  themeButton?.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('college-theme', theme); } catch (error) {}
  });
  const header = document.querySelector('[data-header]');
  const toggle = header?.querySelector('.menu-toggle');
  const nav = header?.querySelector('.primary-nav');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const groups = [...(header?.querySelectorAll('[data-more-menu]') || [])];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileMq = window.matchMedia('(max-width: 767px)');
  const compactMq = window.matchMedia('(max-width: 1050px)');

  const closeGroups = (except = null) => groups.forEach(group => {
    if (group === except) return;
    group.querySelector('.nav-more__trigger').setAttribute('aria-expanded', 'false');
    group.querySelector('.nav-more__panel').hidden = true;
  });
  if (header && toggle && nav) {
    document.documentElement.classList.add('nav-ready');
    closeGroups();
    groups.forEach(group => {
      const trigger = group.querySelector('.nav-more__trigger');
      const panel = group.querySelector('.nav-more__panel');
      trigger.addEventListener('click', () => {
        const open = trigger.getAttribute('aria-expanded') !== 'true';
        closeGroups(group);
        trigger.setAttribute('aria-expanded', String(open));
        panel.hidden = !open;
      });
    });
  }

  if (toggle && header && nav) {
    const closeDrawer = (restoreFocus = false) => {
      header.classList.remove('is-menu-open');
      document.body.classList.remove('drawer-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.querySelector('.sr-only').textContent = 'Open menu';
      if (backdrop) backdrop.hidden = true;
      closeGroups();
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
      const openGroup = groups.find(group => group.querySelector('.nav-more__trigger').getAttribute('aria-expanded') === 'true');
      if (openGroup) { closeGroups(); openGroup.querySelector('.nav-more__trigger').focus(); }
      else if (header.classList.contains('is-menu-open')) closeDrawer(true);
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('[data-more-menu]')) closeGroups();
      if (!header.contains(event.target)) {
        closeGroups();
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
    const viewport = strip.querySelector('.home-photo-strip__viewport');
    if (!track || !viewport || track.children.length < 2) return;
    const clones = [...track.children].map(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('img').forEach(img => { img.alt = ''; });
      return clone;
    });
    clones.forEach(clone => track.appendChild(clone));

    let paused = false;
    let tapStart = null;
    const syncStrip = () => {
      strip.classList.toggle('strip-running', !reducedMotion.matches);
      strip.classList.toggle('strip-paused', paused);
      viewport.setAttribute('aria-label', reducedMotion.matches
        ? 'College photo strip'
        : 'College photo strip. Press Space to ' + (paused ? 'resume' : 'pause') + '.');
    };
    const togglePlayback = () => {
      if (reducedMotion.matches) return;
      paused = !paused;
      syncStrip();
    };
    viewport.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') strip.classList.add('strip-hovered');
    });
    viewport.addEventListener('pointerleave', () => strip.classList.remove('strip-hovered'));
    viewport.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch') tapStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    });
    viewport.addEventListener('pointerup', event => {
      if (tapStart && event.pointerId === tapStart.id) {
        if (Math.hypot(event.clientX - tapStart.x, event.clientY - tapStart.y) < 14) togglePlayback();
        tapStart = null;
      }
    });
    viewport.addEventListener('pointercancel', () => { tapStart = null; });
    viewport.addEventListener('keydown', event => {
      if (event.key === ' ' && !event.repeat) {
        event.preventDefault();
        togglePlayback();
      }
    });
    reducedMotion.addEventListener('change', syncStrip);
    syncStrip();
  }
})();
