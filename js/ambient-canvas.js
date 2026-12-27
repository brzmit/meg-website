(() => {
  'use strict';

  const canvas = document.getElementById('hero-canvas');
  const heroSection = document.getElementById('home');
  const toggleBtn = document.getElementById('motion-toggle');
  const toggleLabel = document.getElementById('motion-toggle-label');

  if (!canvas || !heroSection) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = reducedMotionQuery.matches;
  let isVisible = true;
  let isTabVisible = !document.hidden;
  let rafId = null;
  let width = 0;
  let height = 0;
  let phase = 1.4; // Aesthetic initial phase even when static

  const pointer = { x: 0.5, y: 0.45, targetX: 0.5, targetY: 0.45 };

  // Luminous sapphire/azure wave layers inspired by executive architectural light fields
  const ribbons = [
    { yRatio: 0.68, amp: 58, freq: 0.0022, speed: 0.0042, offset: 0.0, stroke: 'rgba(56, 189, 248, 0.34)', fillTop: 'rgba(14, 165, 233, 0.16)', fillBottom: 'rgba(5, 8, 15, 0)' },
    { yRatio: 0.74, amp: 74, freq: 0.0017, speed: -0.0031, offset: 2.1, stroke: 'rgba(0, 153, 204, 0.30)', fillTop: 'rgba(0, 119, 182, 0.14)', fillBottom: 'rgba(5, 8, 15, 0)' },
    { yRatio: 0.58, amp: 44, freq: 0.0027, speed: 0.0026, offset: 4.3, stroke: 'rgba(125, 211, 252, 0.22)', fillTop: 'rgba(0, 85, 153, 0.12)', fillBottom: 'rgba(5, 8, 15, 0)' },
    { yRatio: 0.82, amp: 62, freq: 0.0015, speed: 0.0036, offset: 1.2, stroke: 'rgba(56, 189, 248, 0.18)', fillTop: 'rgba(2, 132, 199, 0.10)', fillBottom: 'rgba(5, 8, 15, 0)' },
  ];

  function resize() {
    const rect = heroSection.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawFrame(phase);
  }

  function drawRibbon(r, t) {
    const step = Math.max(18, Math.floor(width / 56));
    const baseY = height * r.yRatio + (pointer.y - 0.5) * 28;
    const parallaxX = (pointer.x - 0.5) * 90;

    ctx.beginPath();
    ctx.moveTo(0, height);

    const points = [];
    for (let x = 0; x <= width + step; x += step) {
      const wave1 = Math.sin((x + parallaxX) * r.freq + t * r.speed * 60 + r.offset) * r.amp;
      const wave2 = Math.cos(x * r.freq * 0.55 - t * r.speed * 35 + r.offset) * (r.amp * 0.42);
      const y = baseY + wave1 + wave2;
      points.push([x, y]);
      ctx.lineTo(x, y);
    }

    ctx.lineTo(width + step, height);
    ctx.closePath();

    const fillGrad = ctx.createLinearGradient(0, baseY - r.amp, 0, height);
    fillGrad.addColorStop(0, r.fillTop);
    fillGrad.addColorStop(1, r.fillBottom);
    ctx.fillStyle = fillGrad;
    ctx.fill();

    // Luminous razor-thin crest highlight
    ctx.beginPath();
    for (let i = 0; i < points.length; i++) {
      const [x, y] = points[i];
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = r.stroke;
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, width, height);

    // Subtle atmospheric spotlight behind the dossier column
    const glowX = width * (0.72 + (pointer.x - 0.5) * 0.05);
    const glowY = height * (0.34 + (pointer.y - 0.5) * 0.05);
    const glowRadius = Math.max(width, height) * 0.52;
    const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
    glow.addColorStop(0, 'rgba(14, 165, 233, 0.18)');
    glow.addColorStop(0.45, 'rgba(0, 85, 153, 0.08)');
    glow.addColorStop(1, 'rgba(5, 8, 15, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < ribbons.length; i++) {
      drawRibbon(ribbons[i], t);
    }
  }

  function tick() {
    pointer.x += (pointer.targetX - pointer.x) * 0.04;
    pointer.y += (pointer.targetY - pointer.y) * 0.04;
    phase += 0.016;
    drawFrame(phase);
    rafId = requestAnimationFrame(tick);
  }

  function syncAnimation() {
    const shouldRun = !userPaused && isVisible && isTabVisible;
    if (shouldRun && rafId === null) {
      rafId = requestAnimationFrame(tick);
    } else if (!shouldRun && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    updateToggleUI();
  }

  function updateToggleUI() {
    if (!toggleBtn || !toggleLabel) return;
    toggleBtn.dataset.paused = String(userPaused);
    toggleLabel.textContent = userPaused ? 'Resume ambient motion' : 'Pause ambient motion';
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      userPaused = !userPaused;
      syncAnimation();
    });
  }

  // Subtle pointer response on fine-pointer devices only
  if (window.matchMedia('(pointer: fine)').matches) {
    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = (e.clientY - rect.top) / rect.height;
    }, { passive: true });
  }

  // Pause rendering when hero leaves viewport
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      syncAnimation();
    }, { rootMargin: '120px' });
    observer.observe(heroSection);
  }

  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
    syncAnimation();
  });

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (e) => {
      userPaused = e.matches;
      syncAnimation();
    });
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
  syncAnimation();
})();
