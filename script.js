const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
const current = window.location.pathname.split('/').pop() || 'index.html';

navLinks.forEach((link) => {
  const href = link.getAttribute('href');
  if (href === current || (current === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: '0px 0px -6% 0px',
    },
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

const menuToggle = document.querySelector('.menu-toggle');
const headerNav = document.querySelector('.site-nav');

if (menuToggle && headerNav) {
  menuToggle.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
    const expanded = document.body.classList.contains('nav-open');
    menuToggle.setAttribute('aria-expanded', String(expanded));
  });

  headerNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      document.body.classList.remove('nav-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) {
      document.body.classList.remove('nav-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const yearNode = document.querySelector('[data-year]');
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}
