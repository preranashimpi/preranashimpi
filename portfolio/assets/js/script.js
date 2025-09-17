(() => {
  const storeKey = 'theme-preference';

  const getStoredTheme = () => localStorage.getItem(storeKey);
  const getPreferredTheme = () => {
    const stored = getStoredTheme();
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme) => {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  };

  const setTheme = (theme) => {
    localStorage.setItem(storeKey, theme);
    applyTheme(theme);
  };

  // Initialize theme
  applyTheme(getPreferredTheme());

  // Theme toggle
  const themeToggle = document.querySelector('.theme-toggle');
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.classList.contains('light') ? 'dark' : 'light';
    setTheme(next);
  });

  // Mobile nav
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('#nav-menu');
  navToggle?.addEventListener('click', () => {
    const isOpen = navMenu?.classList.toggle('open');
    if (navToggle && typeof isOpen === 'boolean') {
      navToggle.setAttribute('aria-expanded', String(isOpen));
    }
  });
  navMenu?.querySelectorAll('a')?.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Smooth scrolling for same-page links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', href);
      }
    });
  });

  // Footer year
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());
})();
