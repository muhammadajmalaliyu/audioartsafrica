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
  const heights = [];
  for (let i = 0; i < barCount; i++) {
    // pseudo-random but pleasant height pattern
    const h = 18 + Math.abs(Math.sin(i * 0.45)) * 46 + Math.random() * 12;
    heights.push(Math.round(h));
  }
  heights.forEach((h, i) => {
    const bar = document.createElement('span');
    bar.style.height = h + 'px';
    bar.style.animationDelay = (i * 0.045) + 's';
    bar.style.background = i % 3 === 0 ? 'var(--orange)' : 'var(--blue)';
    waveform.appendChild(bar);
  });
}

// Scroll reveal for cards/sections
const revealTargets = document.querySelectorAll(
  '.service-card, .work-item, .group-card, .process-step, .about-copy, .contact-inner'
);
revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealTargets.forEach(el => observer.observe(el));

// Nav background intensifies on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.style.borderBottomColor = 'rgba(243,241,234,0.18)';
  } else {
    nav.style.borderBottomColor = 'rgba(243,241,234,0.10)';
  }
});
