/* ===========================================================
   Tiny confetti engine. No dependencies, no CDN.
   Usage:  Confetti.burst()            -> pop from the middle
           Confetti.burst({x, y, n})   -> pop from a point
           Confetti.rain(ms)           -> fall from the top for ms
   =========================================================== */

const Confetti = (() => {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  const COLORS = ['#ff5c8a', '#a367ff', '#ffc857', '#4fe3c1', '#ffffff'];
  const GRAVITY = 0.16;
  const DRAG = 0.992;

  let pieces = [];
  let running = false;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width  = window.innerWidth  * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function make(x, y, vx, vy) {
    return {
      x, y, vx, vy,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 6,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.28,
      // makes each piece flip like real paper
      wobble: Math.random() * Math.PI * 2,
      life: 1,
      decay: 0.004 + Math.random() * 0.006,
    };
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];

      p.vy += GRAVITY;
      p.vx *= DRAG;
      p.vy *= DRAG;
      p.x  += p.vx;
      p.y  += p.vy;
      p.rot += p.spin;
      p.wobble += 0.1;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > window.innerHeight + 60) {
        pieces.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      // squash horizontally to fake 3D tumbling
      ctx.scale(Math.cos(p.wobble), 1);
      ctx.globalAlpha = Math.min(1, p.life * 1.6);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (pieces.length) {
      requestAnimationFrame(tick);
    } else {
      running = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function start() {
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  function burst(opts = {}) {
    const x = opts.x ?? window.innerWidth / 2;
    const y = opts.y ?? window.innerHeight / 2.5;
    const n = opts.n ?? 110;
    const power = opts.power ?? 13;

    for (let i = 0; i < n; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * power + 3;
      pieces.push(make(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed - 5));
    }
    start();
  }

  /** Confetti falling from the top edge for `duration` ms. */
  function rain(duration = 2500) {
    const end = performance.now() + duration;
    (function drop() {
      for (let i = 0; i < 4; i++) {
        pieces.push(make(
          Math.random() * window.innerWidth, -20,
          (Math.random() - 0.5) * 2.5,
          Math.random() * 2 + 1
        ));
      }
      start();
      if (performance.now() < end) setTimeout(drop, 55);
    })();
  }

  /** Two cannons firing inward from the bottom corners. */
  function cannons() {
    const h = window.innerHeight;
    for (let i = 0; i < 70; i++) {
      const s = Math.random() * 16 + 8;
      pieces.push(make(0, h, Math.cos(-Math.PI / 4 + (Math.random() - .5) * .6) * s,
                              Math.sin(-Math.PI / 4 + (Math.random() - .5) * .6) * s));
      pieces.push(make(window.innerWidth, h,
                       Math.cos(-Math.PI * 3 / 4 + (Math.random() - .5) * .6) * s,
                       Math.sin(-Math.PI * 3 / 4 + (Math.random() - .5) * .6) * s));
    }
    start();
  }

  return { burst, rain, cannons };
})();
