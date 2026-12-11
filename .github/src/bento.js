(function () {
  'use strict';

  const navEntry = typeof performance !== 'undefined' && performance.getEntriesByType
    ? performance.getEntriesByType('navigation')[0]
    : null;
  const isPageReload = Boolean(navEntry && navEntry.type === 'reload');
  const shouldForceTop = isPageReload || !window.location.hash;

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  if (shouldForceTop) {
    window.scrollTo(0, 0);
  }
  window.addEventListener('beforeunload', () => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted || shouldForceTop) window.scrollTo(0, 0);
  });
  window.addEventListener('load', () => {
    if (shouldForceTop) window.scrollTo(0, 0);
  }, { once: true });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCursorPaused = () => Boolean(window.__khalidCursorCycle && window.__khalidCursorCycle.isPaused());

  window.addEventListener('DOMContentLoaded', () => {
    if (shouldForceTop) window.scrollTo(0, 0);
    if (!reduced && window.gsap) {
      window.gsap.from('.bento-card', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out'
      });
      window.gsap.from('.stack-tile', {
        scale: 0.9,
        opacity: 0,
        duration: 0.55,
        stagger: 0.04,
        delay: 0.25,
        ease: 'back.out(1.4)'
      });
    }

    document.getElementById('bento-cv-btn')?.addEventListener('click', () => {
      const toast = document.getElementById('toast-note');
      if (!toast) return;
      toast.textContent = 'Connect your PDF CV URL on #bento-cv-btn to download.';
      toast.classList.add('is-show');
      setTimeout(() => toast.classList.remove('is-show'), 2600);
    });
  });

  if (reduced) return;

  const canvas = document.getElementById('mouse-particles');
  const ctx = canvas?.getContext('2d');
  const particles = [];
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resizeCanvas = () => {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const spawnParticles = (x, y, count = 3, burst = false) => {
    if (isCursorPaused()) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? (1.5 + Math.random() * 4.5) : (0.3 + Math.random() * 1.4);
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0 : 0.25),
        size: burst ? (2 + Math.random() * 3) : (1.4 + Math.random() * 2.2),
        life: 1,
        decay: burst ? (0.018 + Math.random() * 0.015) : (0.022 + Math.random() * 0.02)
      });
    }
    if (particles.length > 160) particles.splice(0, particles.length - 160);
  };

  let lastMouseX = 0;
  let lastMouseY = 0;
  const spotlight = document.getElementById('cursor-spotlight');
  const followBox = document.getElementById('mouse-follow-img');
  const followImg = document.getElementById('mouse-follow-el');
  const followCap = document.getElementById('mouse-follow-cap');

  const resetBentoCursorFX = () => {
    particles.length = 0;
    if (ctx) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (spotlight) {
      spotlight.style.setProperty('--gx', '-999px');
      spotlight.style.setProperty('--gy', '-999px');
    }
    followBox?.classList.remove('is-visible');
    document.querySelectorAll('.bento-card, .stack-tile').forEach((card) => {
      card.style.transform = '';
    });
  };

  window.addEventListener('khalid:cursor-state', (e) => {
    if (e.detail && e.detail.paused) resetBentoCursorFX();
  });

  const renderParticles = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (!isCursorPaused()) {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 158, 11, ${p.life * 0.85})`;
        ctx.fill();

        for (let j = i - 1; j >= Math.max(0, i - 10); j--) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 4200) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(245, 158, 11, ${Math.min(p.life, q.life) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      const coordsEl = document.getElementById('cursor-coords');
      if (coordsEl) {
        coordsEl.textContent = `CURSOR: X ${String(lastMouseX).padStart(4, '0')} • Y ${String(lastMouseY).padStart(4, '0')} | PARTICLES: ${String(particles.length).padStart(2, '0')}`;
      }
    }
    requestAnimationFrame(renderParticles);
  };

  requestAnimationFrame(renderParticles);

  window.addEventListener('pointerdown', (e) => {
    if (isCursorPaused()) return;
    spawnParticles(e.clientX, e.clientY, 18, true);
  });

  let fx = null;
  let fy = null;
  let frot = null;
  if (followBox && window.gsap) {
    fx = window.gsap.quickTo(followBox, 'x', { duration: 0.32, ease: 'power3.out' });
    fy = window.gsap.quickTo(followBox, 'y', { duration: 0.32, ease: 'power3.out' });
    frot = window.gsap.quickTo(followBox, 'rotation', { duration: 0.35, ease: 'power2.out' });
  }

  const placeFollow = (cx, cy, dx = 0) => {
    if (!fx || !fy || !frot || !followBox) return;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    const bw = followBox.offsetWidth || 210;
    const bh = followBox.offsetHeight || 160;
    fx(Math.max(12, Math.min(vw - bw - 12, cx + (vw < 640 ? -bw / 2 : 24))));
    fy(Math.max(12, Math.min(vh - bh - 12, cy - (vw < 640 ? bh + 16 : 60))));
    frot(Math.max(-8, Math.min(8, dx * 0.35)));
  };

  window.addEventListener('pointermove', (e) => {
    if (isCursorPaused()) return;
    const dx = e.clientX - lastMouseX;
    lastMouseX = Math.round(e.clientX);
    lastMouseY = Math.round(e.clientY);

    if (spotlight) {
      spotlight.style.setProperty('--gx', `${e.clientX}px`);
      spotlight.style.setProperty('--gy', `${e.clientY}px`);
    }

    if (e.pointerType !== 'mouse') {
      spawnParticles(e.clientX, e.clientY, 2, false);
    }

    if (followBox?.classList.contains('is-visible')) {
      placeFollow(e.clientX, e.clientY, dx);
    }
  }, { passive: true });

  let touchPreviewTimer = 0;
  window.addEventListener('touchstart', (e) => {
    if (isCursorPaused()) return;
    const t = e.touches && e.touches[0];
    if (!t) return;
    lastMouseX = Math.round(t.clientX);
    lastMouseY = Math.round(t.clientY);
    if (spotlight) {
      spotlight.style.setProperty('--gx', `${t.clientX}px`);
      spotlight.style.setProperty('--gy', `${t.clientY}px`);
    }
    const row = e.target?.closest?.('[data-follow-img]');
    if (row && followBox) {
      const src = row.getAttribute('data-follow-img');
      const lbl = row.getAttribute('data-follow-label') || '';
      if (followImg && src) followImg.src = src;
      if (followCap) followCap.textContent = lbl;
      followBox.classList.add('is-visible');
      placeFollow(t.clientX, t.clientY, 0);
      clearTimeout(touchPreviewTimer);
      touchPreviewTimer = setTimeout(() => followBox.classList.remove('is-visible'), 1800);
    }
  }, { passive: true });

  document.querySelectorAll('[data-follow-img]').forEach((el) => {
    el.addEventListener('pointerenter', () => {
      if (!followBox || isCursorPaused()) return;
      const src = el.getAttribute('data-follow-img');
      const lbl = el.getAttribute('data-follow-label') || '';
      if (followImg && src) followImg.src = src;
      if (followCap) followCap.textContent = lbl;
      followBox.classList.add('is-visible');
    });
    el.addEventListener('pointerleave', () => {
      followBox?.classList.remove('is-visible');
    });
  });

  document.querySelectorAll('.bento-card, .stack-tile').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (isCursorPaused()) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${px * 100}%`);
      card.style.setProperty('--my', `${py * 100}%`);

      const strength = Number(card.getAttribute('data-tilt-strength') || 8);
      const rx = (0.5 - py) * strength;
      const ry = (px - 0.5) * strength;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
})();
