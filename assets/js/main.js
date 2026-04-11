(() => {
  const body = document.body;
  const preloader = document.getElementById('preloader');
  const nav = document.getElementById('site-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navAnchors = [...document.querySelectorAll('.nav-links a, .mobile-menu a')];

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hide');
      body.classList.add('loaded');
    }, 1250);
  });

  menuToggle?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navAnchors.forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('tool-card')) {
          entry.target.querySelectorAll('.skill').forEach((skill, i) => {
            const bar = skill.querySelector('i');
            setTimeout(() => (bar.style.width = `${skill.dataset.level}%`), i * 100);
          });
        }
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  document.querySelectorAll('.reveal-stagger').forEach(parent => {
    [...parent.children].forEach((child, i) => {
      if (child.classList.contains('reveal')) child.style.transitionDelay = `${i * 80}ms`;
    });
  });

  const sections = [...document.querySelectorAll('section')];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navAnchors.forEach(link => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', isActive);
      });
    });
  }, { threshold: 0.35 });
  sections.forEach(section => sectionObserver.observe(section));
})();
