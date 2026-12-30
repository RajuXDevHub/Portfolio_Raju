// Smooth reveal on scroll (skipped if the AOS library did not load)
if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60 });

// Close the mobile menu after a link is tapped
const menu = document.getElementById('menu');
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

// Scroll progress bar and active nav link
const links = menu.querySelectorAll('.nav-link');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('progress').style.width = (max ? scrollY / max * 100 : 0) + '%';
  let current = '';
  document.querySelectorAll('section[id]').forEach(s => {
    if (s.getBoundingClientRect().top < innerHeight / 2) current = '#' + s.id;
  });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === current));
}, { passive: true });

// Soft glow that follows the mouse
addEventListener('pointermove', e => {
  document.body.style.setProperty('--x', e.clientX + 'px');
  document.body.style.setProperty('--y', e.clientY + 'px');
});

// Typing effect in the hero
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = ['REST APIs', 'Spring Boot apps', 'secure backends', 'clean web pages'];
  const typed = document.getElementById('typed');
  let w = 0, n = words[0].length, step = -1;
  (function type() {
    n += step;
    typed.textContent = words[w].slice(0, n);
    let wait = step > 0 ? 90 : 45;
    if (n === 0) { step = 1; w = (w + 1) % words.length; }
    else if (n === words[w].length) { step = -1; wait = 1600; }
    setTimeout(type, wait);
  })();
}

// 3D tilt on project cards and count-up numbers
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.project').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });

  const counter = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    counter.unobserve(target);
    const end = +target.dataset.count, from = end > 1000 ? end - 40 : 0, start = performance.now();
    requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / 1200, 1);
      target.textContent = Math.round(from + (end - from) * t);
      if (t < 1) requestAnimationFrame(tick);
    });
  }));
  document.querySelectorAll('[data-count]').forEach(el => counter.observe(el));
}
