// Remove referral tracking from the visible address while preserving other parameters and anchors.
(() => {
  const url = new URL(window.location.href);
  let changed = false;
  for (const key of [...url.searchParams.keys()]) {
    if (key.toLowerCase().startsWith('utm_')) { url.searchParams.delete(key); changed = true; }
  }
  if (changed) window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
})();
(() => {
  'use strict';
  const menu = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');

  const closeMenu = () => {
    if (!menu || !links) return;
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  };

  if (menu && links) {
    menu.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) && !links.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if (!reducedMotion && 'IntersectionObserver' in window && revealItems.length) {
    document.documentElement.classList.add('js');
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 35px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  const progress = document.getElementById('reading-progress');
  let progressScheduled = false;
  const updateProgress = () => {
    if (!progress) return;
    const pageDistance = document.documentElement.scrollHeight - window.innerHeight;
    const percent = pageDistance > 0 ? Math.min(100, Math.max(0, window.scrollY / pageDistance * 100)) : 0;
    progress.style.width = percent + '%';
    progressScheduled = false;
  };
  if (progress) {
    window.addEventListener('scroll', () => {
      if (!progressScheduled) {
        window.requestAnimationFrame(updateProgress);
        progressScheduled = true;
      }
    }, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window && sectionLinks.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sectionLinks.forEach(link => {
            const active = link.getAttribute('href') === '#' + entry.target.id;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-18% 0px -66% 0px', threshold: 0 });
    document.querySelectorAll('main section[id]').forEach(section => navObserver.observe(section));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const printButton = document.getElementById('print-resume');
  if (printButton) printButton.addEventListener('click', () => window.print());
})();