// ============ Constellation background ============
(function () {
  const canvas = document.getElementById('constellation');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, points;

  function resize() {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const density = Math.min(90, Math.floor((w * h) / 18000));
    points = Array.from({ length: density }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.4
    }));
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of points) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(74, 158, 248, 0.55)';
      ctx.fill();
    }
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.strokeStyle = `rgba(74, 158, 248, ${0.18 * (1 - dist / 140)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ============ Cursor glow + 3D tilt ============
(function () {
  const card = document.getElementById('card');
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;

  let rafId = null;
  let targetX = 0, targetY = 0;

  function onMove(e) {
    const x = e.clientX, y = e.clientY;
    glow.style.opacity = '1';
    glow.style.left = x + 'px';
    glow.style.top  = y + 'px';

    if (card) {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (x - cx) / rect.width;
      const dy = (y - cy) / rect.height;
      targetX = Math.max(-1, Math.min(1, dx)) * 6;
      targetY = Math.max(-1, Math.min(1, dy)) * -6;
      if (!rafId) rafId = requestAnimationFrame(apply);
    }
  }

  function apply() {
    if (card) card.style.transform = `rotateX(${targetY}deg) rotateY(${targetX}deg)`;
    rafId = null;
  }

  function onLeave() {
    glow.style.opacity = '0';
    if (card) card.style.transform = 'rotateX(0) rotateY(0)';
  }

  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseleave', onLeave);
})();

// ============ Typewriter slogan ============
(function () {
  const el = document.getElementById('typed');
  if (!el) return;
  const text = 'Protegemos tu negocio, auditamos tu tecnología y aseguramos tu futuro digital.';
  let i = 0;

  setTimeout(function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i++);
      setTimeout(type, 28 + Math.random() * 30);
    } else {
      el.classList.add('done');
    }
  }, 1500);
})();
