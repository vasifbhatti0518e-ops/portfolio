import { useEffect, useRef } from 'react';
export default function ClickSpark({ children, sparkColor = '#8b5cf6', sparkSize = 10, sparkRadius = 18, sparkCount = 8, duration = 450 }) {
  const ref = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current, wrap = ref.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let sparks = [], raf;
    const resize = () => { canvas.width = wrap.offsetWidth; canvas.height = wrap.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(wrap);

    const onClick = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      for (let i = 0; i < sparkCount; i++) {
        const a = (i / sparkCount) * Math.PI * 2;
        sparks.push({ x, y, vx: Math.cos(a) * sparkRadius, vy: Math.sin(a) * sparkRadius, t: performance.now() });
      }
    };
    const draw = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparks = sparks.filter((s) => now - s.t < duration);
      sparks.forEach((s) => {
        const p = (now - s.t) / duration;
        ctx.globalAlpha = 1 - p;
        ctx.strokeStyle = sparkColor; ctx.lineWidth = Math.max(1, sparkSize / 5); ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x + s.vx * p, s.y + s.vy * p);
        ctx.lineTo(s.x + s.vx * (p + 0.25), s.y + s.vy * (p + 0.25));
        ctx.stroke();
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    wrap.addEventListener('click', onClick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); wrap.removeEventListener('click', onClick); };
  }, [sparkColor, sparkRadius, sparkCount, duration]);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 999 }} />
      {children}
    </div>
  );
}
