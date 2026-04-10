/* ══════════════════════════════════════
   main.js — Mihika Portfolio
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initScrollReveal();
  initActiveNav();
  initOrbs();
  initPageTransitions();
  initCounters();
  initSparkles();
  initSkillBars();
});

/* ─── CURSOR ─── */
function initCursor() {
  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  (function lerp() {
    rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(lerp);
  })();
}

/* ─── SCROLL REVEAL ─── */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ─── ACTIVE NAV ─── */
function initActiveNav() {
  const cur = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href').split('/').pop() === cur) a.classList.add('active');
  });
}

/* ─── ORBS ─── */
function initOrbs() {
  const wrap = document.querySelector('.orb-layer');
  if (!wrap) return;
  const cfgs = [
    { size: 520, x: '8%',  y: '12%', color: 'rgba(201,168,76,.05)',  dur: '22s', tx: '40px',  ty: '-50px', delay: '0s' },
    { size: 400, x: '72%', y: '5%',  color: 'rgba(224,82,82,.035)',  dur: '18s', tx: '-30px', ty: '40px',  delay: '4s' },
    { size: 300, x: '50%', y: '62%', color: 'rgba(91,155,213,.03)',   dur: '26s', tx: '20px',  ty: '-20px', delay: '8s' },
    { size: 260, x: '20%', y: '70%', color: 'rgba(93,184,122,.025)',  dur: '20s', tx: '-15px', ty: '25px',  delay: '12s' },
  ];
  cfgs.forEach(c => {
    const o = document.createElement('div'); o.className = 'orb';
    o.style.cssText = `width:${c.size}px;height:${c.size}px;left:${c.x};top:${c.y};background:${c.color};--dur:${c.dur};--tx:${c.tx};--ty:${c.ty};--delay:${c.delay};`;
    wrap.appendChild(o);
  });
}

/* ─── PAGE TRANSITIONS ─── */
function initPageTransitions() {
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
    a.addEventListener('click', e => {
      e.preventDefault();
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity .3s ease';
      setTimeout(() => { window.location = href; }, 300);
    });
  });
}

/* ─── COUNTERS ─── */
function initCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { animateCounter(el, parseInt(el.dataset.count)); obs.unobserve(el); }
    }, { threshold: 0.5 });
    obs.observe(el);
  });
}
function animateCounter(el, target, dur = 1200) {
  const start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(e * target);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ─── SPARKLE ON CLICK ─── */
function initSparkles() {
  const colors = ['#C9A84C', '#E05252', '#5B9BD5', '#E8C94A', '#5DB87A'];
  document.addEventListener('click', e => {
    for (let i = 0; i < 6; i++) {
      const s = document.createElement('div');
      const size = Math.random() * 10 + 4;
      s.style.cssText = `
        position:fixed;
        left:${e.clientX + (Math.random() - .5) * 40}px;
        top:${e.clientY + (Math.random() - .5) * 40}px;
        width:${size}px; height:${size}px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        border-radius:50%;
        pointer-events:none; z-index:9999;
        animation:fadeUp .8s ease forwards;
      `;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  });
}

/* ─── SKILL BARS ─── */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('anim'); obs.unobserve(e.target); } });
  }, { threshold: 0.3 });
  fills.forEach(f => obs.observe(f));
}
