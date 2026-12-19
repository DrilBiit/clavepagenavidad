/* =========================================================
   CLAVE — EDICIÓN NAVIDEÑA (navidad.js)
   1) Partículas interactivas en <canvas> (polvo dorado + destellos ✦
      con glow cálido #FFC800 que reaccionan sutilmente al mouse)
   2) Mini ráfaga de chispas doradas al hacer :hover en los CTAs
   - Sin bloquear clics (pointer-events: none)
   - Pausa automática cuando la pestaña no está visible
   - Respeta prefers-reduced-motion
   - No toca app.js ni la lógica de precios
========================================================= */

(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  function initNavidadParticles() {
    let canvas = document.getElementById("navidad-particles");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "navidad-particles";
      canvas.className = "navidad-particles";
      canvas.setAttribute("aria-hidden", "true");
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const COLORS = [
      { r: 229, g: 193, b: 88 },  // Champagne gold #E5C158
      { r: 255, g: 200, b: 0 },   // Bright gold #FFC800
      { r: 255, g: 238, b: 185 }, // Warm champagne highlight
      { r: 216, g: 180, b: 254 }  // Subtle violet shimmer
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let lastTime = 0;
    let resizeTimer = null;
    let isRunning = true;

    // Estado del cursor para reacción sutil (parallax + brisa suave)
    const pointer = {
      x: -9999,
      y: -9999,
      nx: 0, // -1 a 1
      ny: 0,
      targetNx: 0,
      targetNy: 0,
      active: false
    };

    function getTargetCount() {
      if (width < 520) return 26;
      if (width < 960) return 42;
      return Math.min(64, Math.max(46, Math.round(width / 25)));
    }

    function pickColor() {
      const roll = Math.random();
      if (roll < 0.45) return COLORS[0];
      if (roll < 0.8) return COLORS[1];
      if (roll < 0.94) return COLORS[2];
      return COLORS[3];
    }

    function createParticle(randomY) {
      const isSparkle = Math.random() < 0.24;
      const color = pickColor();
      const depth = 0.4 + Math.random() * 0.8; // Para parallax suave con mouse
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -14 - Math.random() * 44,
        baseX: 0,
        ox: 0, // Desplazamiento elástico por repulsión del mouse
        oy: 0,
        depth,
        radius: isSparkle ? 1.5 + Math.random() * 1.5 : 0.8 + Math.random() * 1.8,
        speedY: (9 + Math.random() * 19) * (0.7 + depth * 0.35),
        driftAmp: 6 + Math.random() * 16,
        driftFreq: 0.35 + Math.random() * 0.65,
        driftPhase: Math.random() * Math.PI * 2,
        twinkleFreq: 0.85 + Math.random() * 1.9,
        twinklePhase: Math.random() * Math.PI * 2,
        baseAlpha: isSparkle ? 0.52 + Math.random() * 0.4 : 0.22 + Math.random() * 0.46,
        isSparkle,
        color
      };
    }

    function seedParticles() {
      const target = getTargetCount();
      particles = [];
      for (let i = 0; i < target; i++) {
        const p = createParticle(true);
        p.baseX = p.x;
        particles.push(p);
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        seedParticles();
      } else {
        const target = getTargetCount();
        while (particles.length < target) {
          const p = createParticle(true);
          p.baseX = p.x;
          particles.push(p);
        }
        if (particles.length > target) {
          particles.length = target;
        }
        for (let i = 0; i < particles.length; i++) {
          if (particles[i].baseX > width) {
            particles[i].baseX = Math.random() * width;
          }
          if (particles[i].y > height + 20) {
            particles[i].y = Math.random() * height;
          }
        }
      }
    }

    function drawFourPointStar(x, y, size, alpha, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "rgba(" + color.r + "," + color.g + "," + color.b + "," + alpha.toFixed(3) + ")";
      ctx.beginPath();
      const inner = size * 0.24;
      ctx.moveTo(0, -size);
      ctx.lineTo(inner, -inner);
      ctx.lineTo(size, 0);
      ctx.lineTo(inner, inner);
      ctx.lineTo(0, size);
      ctx.lineTo(-inner, inner);
      ctx.lineTo(-size, 0);
      ctx.lineTo(-inner, -inner);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function render(now) {
      if (!isRunning) return;
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      // Suavizar parallax global del cursor
      pointer.nx += (pointer.targetNx - pointer.nx) * Math.min(1, dt * 3.5);
      pointer.ny += (pointer.targetNy - pointer.ny) * Math.min(1, dt * 3.5);

      ctx.clearRect(0, 0, width, height);

      const repelRadius = 135;
      const repelRadiusSq = repelRadius * repelRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY * dt;

        const sway = Math.sin(t * p.driftFreq + p.driftPhase) * p.driftAmp;
        const parallaxX = pointer.nx * 14 * p.depth;
        const parallaxY = pointer.ny * 8 * p.depth;

        let drawX = p.baseX + sway + parallaxX;
        let drawY = p.y + parallaxY;

        // Reacción sutil de brisa al pasar el mouse cerca
        if (pointer.active) {
          const dx = drawX - pointer.x;
          const dy = drawY - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius) * 26 * p.depth;
            p.ox += (dx / dist) * force * dt * 4.5;
            p.oy += (dy / dist) * force * dt * 4.5;
          }
        }

        // Retorno suave del offset
        const damping = Math.exp(-3.2 * dt);
        p.ox *= damping;
        p.oy *= damping;

        drawX += p.ox;
        drawY += p.oy;

        if (p.y > height + 22) {
          p.y = -14;
          p.baseX = Math.random() * width;
          p.ox = 0;
          p.oy = 0;
        }

        const twinkle = 0.52 + 0.48 * Math.sin(t * p.twinkleFreq + p.twinklePhase);
        const alpha = p.baseAlpha * twinkle;

        if (p.isSparkle) {
          // Glow cálido #FFC800 + destello de 4 puntas ✦
          const glowR = p.radius * 4.2;
          const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, glowR);
          grad.addColorStop(
            0,
            "rgba(255, 200, 0, " + (alpha * 0.45).toFixed(3) + ")"
          );
          grad.addColorStop(1, "rgba(255, 200, 0, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, drawY, glowR, 0, Math.PI * 2);
          ctx.fill();

          drawFourPointStar(drawX, drawY, p.radius * 2.25, Math.min(0.95, alpha * 1.2), p.color);
        } else {
          // Punto de polvo dorado con halo cálido suave
          const haloR = p.radius * 2.6;
          const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, haloR);
          grad.addColorStop(
            0,
            "rgba(" + p.color.r + "," + p.color.g + "," + p.color.b + "," + alpha.toFixed(3) + ")"
          );
          grad.addColorStop(
            0.5,
            "rgba(255, 200, 0," + (alpha * 0.25).toFixed(3) + ")"
          );
          grad.addColorStop(1, "rgba(255, 200, 0, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, drawY, haloR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    }

    function onPointerMove(e) {
      pointer.active = true;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.targetNx = width > 0 ? (e.clientX / width) * 2 - 1 : 0;
      pointer.targetNy = height > 0 ? (e.clientY / height) * 2 - 1 : 0;
    }

    function onPointerLeave() {
      pointer.active = false;
      pointer.targetNx = 0;
      pointer.targetNy = 0;
    }

    function onVisibilityChange() {
      if (document.hidden) {
        isRunning = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!isRunning) {
        isRunning = true;
        lastTime = 0;
        rafId = window.requestAnimationFrame(render);
      }
    }

    function onResize() {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    }

    resize();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    rafId = window.requestAnimationFrame(render);
  }

  function initHoverSparkBursts() {
    const buttons = document.querySelectorAll(".hero-ctas .btn, .navbar .nav-cta-gold");
    if (!buttons.length) return;

    function spawnBurst(btn) {
      const rect = btn.getBoundingClientRect();
      const count = 8;

      for (let i = 0; i < count; i++) {
        const spark = document.createElement("span");
        const isStar = i % 3 === 0;
        spark.className = "xmas-hover-spark" + (isStar ? " xmas-hover-spark--star" : "");

        // Nacer en puntos aleatorios del perímetro del botón
        const startX = rect.left + Math.random() * rect.width;
        const startY = rect.top + Math.random() * rect.height;
        const angle = Math.random() * Math.PI * 2;
        const dist = 18 + Math.random() * 28;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 10;

        spark.style.left = startX.toFixed(1) + "px";
        spark.style.top = startY.toFixed(1) + "px";
        spark.style.setProperty("--dx", dx.toFixed(1) + "px");
        spark.style.setProperty("--dy", dy.toFixed(1) + "px");

        document.body.appendChild(spark);
        spark.addEventListener("animationend", function () {
          spark.remove();
        }, { once: true });
      }
    }

    buttons.forEach(function (btn) {
      let cooldown = false;
      btn.addEventListener("pointerenter", function () {
        if (cooldown) return;
        cooldown = true;
        spawnBurst(btn);
        window.setTimeout(function () {
          cooldown = false;
        }, 420);
      }, { passive: true });
    });
  }

  function boot() {
    initNavidadParticles();
    initHoverSparkBursts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
