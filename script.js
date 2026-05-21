// =============================================================
// RENEGADE ROLL CO. — Interactions
// =============================================================

(function () {
  'use strict';

  // -----------------------------------------------------------
  // Mobile nav toggle
  // -----------------------------------------------------------
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('menu-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('menu-open');
        navToggle.setAttribute('aria-expanded', false);
      });
    });
  }

  // -----------------------------------------------------------
  // Scroll-triggered reveals
  // -----------------------------------------------------------
  const revealTargets = document.querySelectorAll(
    '.manifesto-content, .menu-section, .schedule-card, .catering-info, .catering-form, .pillar'
  );

  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    // Fallback: just show them
    revealTargets.forEach((el) => el.classList.add('in-view'));
  }

  // -----------------------------------------------------------
  // Nav background opacity on scroll
  // -----------------------------------------------------------
  let lastScroll = 0;
  const navEl = document.querySelector('.nav');

  function handleScroll() {
    const y = window.scrollY;
    if (navEl) {
      if (y > 40) {
        navEl.style.background = 'rgba(13, 10, 8, 0.95)';
      } else {
        navEl.style.background = 'rgba(13, 10, 8, 0.85)';
      }
    }
    lastScroll = y;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // -----------------------------------------------------------
  // Smooth anchor scroll with nav offset
  // -----------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = navEl ? navEl.offsetHeight : 70;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // -----------------------------------------------------------
  // Form submission feedback (Netlify handles POST)
  // -----------------------------------------------------------
  const form = document.querySelector('.catering-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.innerHTML = '<span>Sending...</span>';
        btn.disabled = true;
      }
    });
  }
})();
