// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Generate waveform bars
const waveform = document.getElementById('waveform');
if (waveform) {
  const barCount = 48;
  for (let i = 0; i < barCount; i++) {
    const h = 18 + Math.abs(Math.sin(i * 0.45)) * 46 + Math.random() * 12;
    const bar = document.createElement('span');
    bar.style.height = Math.round(h) + 'px';
    bar.style.animationDelay = (i * 0.045) + 's';
    bar.style.background = i % 3 === 0 ? 'var(--orange)' : 'var(--blue)';
    waveform.appendChild(bar);
  }
}

// Scroll reveal
const revealTargets = document.querySelectorAll(
  '.service-featured-card, .service-card, .work-item, .group-card, .process-step, .about-copy, .contact-inner, .who-card'
);
revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealTargets.forEach(el => observer.observe(el));

// Nav border on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.borderBottomColor = window.scrollY > 20
    ? 'rgba(243,241,234,0.18)'
    : 'rgba(243,241,234,0.10)';
}, { passive: true });