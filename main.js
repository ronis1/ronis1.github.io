/* =============================================
   main.js — Portfolio JavaScript
   ============================================= */

// ---- Snow Background ----
(function initSnow() {
  const canvas = document.getElementById('snow-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  let particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Create snowflakes
  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2.5 + 0.5, // radius
      d: Math.random() * 100 // density
    });
  }

  let angle = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    for (let i = 0; i < particles.length; i++) {
      let p = particles[i];
      ctx.moveTo(p.x, p.y);
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
    }
    ctx.fill();
    update();
  }

  function update() {
    angle += 0.005;
    for (let i = 0; i < particles.length; i++) {
      let p = particles[i];
      // Slow drifting downward
      p.y += Math.cos(angle + p.d) + 0.5 + p.r / 2;
      p.x += Math.sin(angle) * 1.5;

      // Wrap around
      if (p.x > W + 5 || p.x < -5 || p.y > H) {
        if (i % 3 > 0) { // 66% of flakes
          particles[i] = { x: Math.random() * W, y: -10, r: p.r, d: p.d };
        } else {
          // If flake exits from side
          if (Math.sin(angle) > 0) {
            particles[i] = { x: -5, y: Math.random() * H, r: p.r, d: p.d };
          } else {
            particles[i] = { x: W + 5, y: Math.random() * H, r: p.r, d: p.d };
          }
        }
      }
    }
  }

  // Slower refresh for "slowly moving" snow
  setInterval(draw, 33);
})();


// ---- Typing Effect ----
(function initTyping() {
  const el = document.getElementById('typing-target');
  if (!el) return;
  const phrases = [
    'Offensive Security Enthusiast',
    'Web Hacker in Training',
    'Penetration Tester',
    'CS Student @ TICOM',
    'Building offensive tools...',
  ];
  let pi = 0, ci = 0, deleting = false;

  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        setTimeout(() => { deleting = true; }, 1800);
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 45 : 75);
  }
  type();
})();


// ---- Navbar scroll effect ----
(function initNav() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 40
      ? 'rgba(5,10,7,0.97)'
      : 'rgba(5,10,7,0.85)';
  });
})();


// ---- Hamburger menu ----
(function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    links.classList.toggle('open');
  });
  // close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
})();


// ---- Intersection Observer — skill bar animation reset trigger ----
(function initSkillBars() {
  const cards = document.querySelectorAll('.skill-card');
  if (!cards.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const bar = e.target.querySelector('.skill-fill');
        if (bar) {
          bar.style.animation = 'none';
          bar.offsetHeight; // reflow
          bar.style.animation = '';
        }
      }
    });
  }, { threshold: 0.3 });
  cards.forEach(c => obs.observe(c));
})();


// ---- Scroll-triggered fade-in for cards ----
(function initFadeIn() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-in-ready { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
    .fade-in-ready.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll('.skill-card, .project-card, .contact-card, .cta-inner > *');
  targets.forEach((el, i) => {
    el.classList.add('fade-in-ready');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  targets.forEach(t => obs.observe(t));
})();


// ---- Project Filter ----
(function initFilter() {
  const select = document.getElementById('project-filter');
  const cards = document.querySelectorAll('.project-card');
  if (!select) return;

  select.addEventListener('change', (e) => {
    const filter = e.target.value;
    cards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
})();

// ---- Scroll Animations ----
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));
})();


// ---- Contact Form ----
function handleContact(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-contact-submit');
  const msg = document.getElementById('form-success');
  if (!btn || !msg) return;
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.disabled = false;
    msg.style.display = 'block';
    e.target.reset();
    setTimeout(() => { msg.style.display = 'none'; }, 4000);
  }, 1200);
}
