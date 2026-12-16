import { useEffect, useRef, useState } from 'react';

// Interactive physics ballpit:
// • gravity + bouncing, ball-to-ball collisions
// • move cursor = wind that shoves balls
// • drag a ball = grab & fling it
// • click empty space = spawn burst
// • rain mode + moon-gravity toggle, pauses when off-screen
const COLORS = ['#8b5cf6', '#19d3a2', '#f472b6', '#38bdf8', '#fbbf24', '#e879f9'];
const MAX_BALLS = 90;
const EARTH_G = 0.22;
const MOON_G = 0.015;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// Mini confetti burst inside a container (used at the 50-ball milestone)
function burstInto(container, pieces = 44) {
  if (!container) return;
  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.background = COLORS[i % COLORS.length];
    container.appendChild(piece);
    const angle = Math.random() * Math.PI * 2;
    const dist = 70 + Math.random() * 130;
    piece.animate(
      [
        { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * dist - 50}%, ${Math.sin(angle) * dist + 120}px) rotate(${Math.random() * 720 - 360}deg)`,
          opacity: 0,
        },
      ],
      { duration: 850 + Math.random() * 450, easing: 'cubic-bezier(.15,.8,.4,1)' }
    ).onfinish = () => piece.remove();
  }
}

export default function Ballpit({ height = 280 }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const ballsRef = useRef([]);
  const sizeRef = useRef({ w: 600, h: 280 });
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const grabRef = useRef(null); // { ball, lastX, lastY, lastT }
  const gravRef = useRef(EARTH_G);
  const visibleRef = useRef(true);
  const drawRef = useRef(null);

  const [count, setCount] = useState(0);
  const [rain, setRain] = useState(false);
  const [moon, setMoon] = useState(false);

  const sync = () => setCount(ballsRef.current.length);

  const spawn = (n = 1, x, y) => {
    const before = ballsRef.current.length;
    const { w, h } = sizeRef.current;
    for (let i = 0; i < n; i++) {
      ballsRef.current.push({
        x: x ?? Math.random() * w,
        y: y ?? Math.random() * (h * 0.55),
        vx: (Math.random() - 0.5) * 3,
        vy: Math.random() * 2 - 3,
        r: 13 + Math.random() * 20,
        squash: 0,
        rot: Math.random() * Math.PI * 2,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }
    if (ballsRef.current.length > MAX_BALLS) {
      ballsRef.current.splice(0, ballsRef.current.length - MAX_BALLS);
    }
    if (before < 50 && ballsRef.current.length >= 50) burstInto(wrapRef.current);
    sync();
    if (drawRef.current) drawRef.current();
  };

  // Rain mode: spawn from the top while enabled
  useEffect(() => {
    if (!rain) return;
    const id = setInterval(() => {
      spawn(1, Math.random() * sizeRef.current.w, -12);
    }, 130);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rain]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w: rect.width, h: rect.height };
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (drawRef.current) drawRef.current();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Pause physics when the pit is scrolled off-screen
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && drawRef.current) drawRef.current();
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    if (ballsRef.current.length === 0) spawn(16);

    const frame = () => {
      const { w, h } = sizeRef.current;
      const m = mouseRef.current;
      const g = gravRef.current;
      const grabbed = grabRef.current?.ball || null;
      ctx.clearRect(0, 0, w, h);

      // Integrate + mouse wind
      for (const b of ballsRef.current) {
        if (b !== grabbed) {
          b.vy += g;
          b.x += b.vx;
          b.y += b.vy;
          const dx = b.x - m.x;
          const dy = b.y - m.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 12100 && d2 > 0) {
            const d = Math.sqrt(d2);
            const f = ((110 - d) / 110) * 1.7;
            b.vx += (dx / d) * f;
            b.vy += (dy / d) * f - 0.35;
          }
        } else {
          // Held ball sticks to the pointer (velocity tracked on move)
          b.vx *= 0.4;
          b.vy *= 0.4;
        }
        b.rot += b.vx / Math.max(b.r, 1);
        b.squash = (b.squash || 0) * 0.82;
      }

      // Ball-to-ball collisions (elastic-ish, positional separation)
      const bs = ballsRef.current;
      for (let i = 0; i < bs.length; i++) {
        for (let j = i + 1; j < bs.length; j++) {
          const a = bs[i];
          const b = bs[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minDist = a.r + b.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= minDist * minDist || d2 === 0) continue;
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const ny = dy / d;
          const overlap = minDist - d;

          const aFixed = a === grabbed;
          const bFixed = b === grabbed;
          if (!aFixed && !bFixed) {
            a.x -= nx * overlap * 0.5;
            a.y -= ny * overlap * 0.5;
            b.x += nx * overlap * 0.5;
            b.y += ny * overlap * 0.5;
            const e = 0.92;
            const va = a.vx * nx + a.vy * ny;
            const vb = b.vx * nx + b.vy * ny;
            const dif = (va - vb) * e;
            a.vx -= dif * nx;
            a.vy -= dif * ny;
            b.vx += dif * nx;
            b.vy += dif * ny;
          } else if (aFixed && !bFixed) {
            b.x += nx * overlap;
            b.y += ny * overlap;
            const vb = b.vx * nx + b.vy * ny;
            const va = a.vx * nx + a.vy * ny;
            const dif = (vb - va) * 1.9;
            b.vx -= dif * nx;
            b.vy -= dif * ny;
          } else if (bFixed && !aFixed) {
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            const va = a.vx * nx + a.vy * ny;
            const vb = b.vx * nx + b.vy * ny;
            const dif = (va - vb) * 1.9;
            a.vx -= dif * nx;
            a.vy -= dif * ny;
          }
        }
      }

      // Walls + floor, then draw (floor shadow → sphere → roll spot)
      for (const b of ballsRef.current) {
        if (b.x < b.r) { b.x = b.r; b.vx *= -0.92; }
        if (b.x > w - b.r) { b.x = w - b.r; b.vx *= -0.92; }
        if (b.y > h - b.r) {
          b.y = h - b.r;
          if (b.vy > 5) b.squash = Math.min(0.34, b.vy * 0.028);
          b.vy *= -0.86;
          b.vx *= 0.985;
          if (Math.abs(b.vy) < 0.6) b.vy = 0;
        }
        if (b.y < b.r) { b.y = b.r; b.vy *= -0.9; }

        const prox = clamp(1 - (h - b.y) / Math.max(h * 1.2, 1), 0, 1);
        ctx.fillStyle = `rgba(0,0,0,${(0.05 + prox * 0.22).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(b.x, h - 4, b.r * (0.7 + prox * 0.4), 5, 0, 0, Math.PI * 2);
        ctx.fill();

        const sq = b.squash || 0;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.scale(1 + sq * 0.55, 1 - sq * 0.6);
        const grad = ctx.createRadialGradient(
          -b.r * 0.35, -b.r * 0.35, b.r * 0.1,
          0, 0, b.r
        );
        grad.addColorStop(0, 'rgba(255,255,255,0.9)');
        grad.addColorStop(0.3, b.c);
        grad.addColorStop(1, b.c);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.stroke();
        ctx.restore();

        // Rolling spot so spin is visible
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath();
        ctx.arc(
          b.x + Math.cos(b.rot) * b.r * 0.45,
          b.y + Math.sin(b.rot) * b.r * 0.45,
          b.r * 0.28, 0, Math.PI * 2
        );
        ctx.fill();
      }
    };
    drawRef.current = frame;

    let raf;
    const loop = () => {
      if (visibleRef.current) frame();
      if (!reduced) raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      drawRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const localPos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e) => {
    const p = localPos(e);
    mouseRef.current = p;
    // Grab the nearest ball within reach, otherwise spawn a burst
    let best = null;
    let bestD = Infinity;
    for (const b of ballsRef.current) {
      const d = Math.hypot(b.x - p.x, b.y - p.y);
      if (d < b.r + 10 && d < bestD) { bestD = d; best = b; }
    }
    try { canvasRef.current.setPointerCapture(e.pointerId); } catch { /* noop */ }
    if (best) {
      grabRef.current = { ball: best, lastX: p.x, lastY: p.y, lastT: performance.now() };
      best.x = p.x;
      best.y = p.y;
      best.vx = 0;
      best.vy = 0;
    } else {
      spawn(5, p.x, p.y);
    }
    if (drawRef.current) drawRef.current();
  };

  const onPointerMove = (e) => {
    const p = localPos(e);
    mouseRef.current = p;
    const grab = grabRef.current;
    if (grab) {
      const now = performance.now();
      const dt = Math.max(now - grab.lastT, 1);
      const b = grab.ball;
      const instVx = ((p.x - grab.lastX) / dt) * 16;
      const instVy = ((p.y - grab.lastY) / dt) * 16;
      b.vx = clamp(b.vx * 0.55 + instVx * 0.45, -26, 26);
      b.vy = clamp(b.vy * 0.55 + instVy * 0.45, -26, 26);
      b.x = p.x;
      b.y = p.y;
      grab.lastX = p.x;
      grab.lastY = p.y;
      grab.lastT = now;
      if (drawRef.current) drawRef.current();
    }
  };

  const endGrab = () => {
    grabRef.current = null;
  };

  const toggleMoon = () => {
    const next = !moon;
    setMoon(next);
    gravRef.current = next ? MOON_G : EARTH_G;
  };

  return (
    <div className="play-card ballpit-card">
      <h3>🪩 Interactive Ballpit — now with real physics</h3>
      <p>
        Balls collide, bounce and roll. Shove them with your cursor, grab one and
        fling it across the pit, or turn on rain and watch the chaos unfold.
      </p>
      <div className="ballpit-hints">
        <span>🌬 Move — wind</span>
        <span>✊ Drag a ball — throw it</span>
        <span>👆 Click empty space — spawn ×5</span>
      </div>
      <div className="ballpit-wrap" ref={wrapRef} style={{ height }}>
        <canvas
          ref={canvasRef}
          className="ballpit-canvas"
          role="img"
          aria-label="Interactive physics ballpit. Move the pointer to push balls, drag a ball to throw it, click empty space to spawn more."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endGrab}
          onPointerCancel={endGrab}
          onPointerLeave={() => {
            mouseRef.current = { x: -9999, y: -9999 };
            endGrab();
          }}
        />
      </div>
      <div className="ballpit-controls">
        <button type="button" className="btn btn-ghost" onClick={() => spawn(8)}>＋ Add 8 balls</button>
        <button
          type="button"
          className={`btn ${rain ? 'btn-primary' : 'btn-ghost'}`}
          aria-pressed={rain}
          onClick={() => setRain((r) => !r)}
        >
          {rain ? '🌧️ Raining balls…' : '🌧️ Rain balls'}
        </button>
        <button
          type="button"
          className={`btn ${moon ? 'btn-primary' : 'btn-ghost'}`}
          aria-pressed={moon}
          onClick={toggleMoon}
        >
          {moon ? '🌕 Moon gravity' : '🌍 Earth gravity'}
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            ballsRef.current = [];
            grabRef.current = null;
            sync();
            if (drawRef.current) drawRef.current();
          }}
        >
          🧹 Clear pit
        </button>
        <span className="ballpit-count"><strong>{count}</strong> balls in the pit</span>
      </div>
    </div>
  );
}
