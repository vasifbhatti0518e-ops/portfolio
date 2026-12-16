import { useEffect, useRef, useState } from 'react';

// A 3D cylinder gallery (React Bits CircularGallery-inspired):
// cards orbit in true 3D space above a rotating holographic
// platform. Drag to spin, flick for momentum, click a card (or a
// dot) to spin it to the front, arrow keys work too. Auto-rotates
// when idle, pauses on hover, glows on the card facing you.
const ITEMS = [
  { emoji: '📺', title: 'Amazon Prime Dashboard', text: 'Watch-time stories by genre & hour', metric: '320 hrs', css: 'linear-gradient(150deg,#5227ff,#8b5cf6)' },
  { emoji: '⚡', title: 'SQL', text: 'Joins, CTEs & window functions', metric: '92%', css: 'linear-gradient(150deg,#2563eb,#38bdf8)' },
  { emoji: '📊', title: 'Power BI', text: 'Executive dashboards in DAX', metric: '90%', css: 'linear-gradient(150deg,#b45309,#f59e0b)' },
  { emoji: '🐍', title: 'Python', text: 'Pandas-powered cleaning & automation', metric: '88%', css: 'linear-gradient(150deg,#065f46,#19d3a2)' },
  { emoji: '🎓', title: 'College Event Analytics', text: 'Registrations, footfall & feedback', metric: '360°', css: 'linear-gradient(150deg,#9d174d,#f472b6)' },
  { emoji: '🧙', title: 'Excel Wizardry', text: 'PivotTables, XLOOKUP & models', metric: '95%', css: 'linear-gradient(150deg,#166534,#4ade80)' },
  { emoji: '🔍', title: 'KPI Detective', text: 'Funnels, cohorts & churn clues', metric: '15+ projects', css: 'linear-gradient(150deg,#6d28d9,#e879f9)' },
  { emoji: '🧹', title: 'Data Cleaning', text: 'From messy rows to trusted numbers', metric: '93%', css: 'linear-gradient(150deg,#0f766e,#2dd4bf)' },
];

const AUTO_SPEED = 0.22;

export default function CylinderGallery() {
  const ringRef = useRef(null);
  const groundRef = useRef(null);
  const angleRef = useRef(0);
  const velRef = useRef(AUTO_SPEED);
  const dragRef = useRef({ down: false, lastX: 0 });
  const hoverRef = useRef(false);
  const sceneRef = useRef(null);
  const visibleRef = useRef(true);
  const reducedRef = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const radiusRef = useRef(320);
  const activeRef = useRef(0);
  const targetRef = useRef(null); // click-to-center tween target

  const [radius, setRadius] = useState(320);
  const [active, setActive] = useState(0);

  const count = ITEMS.length;
  const step = 360 / count;

  // Responsive cylinder radius
  useEffect(() => {
    const onResize = () => {
      const r = window.innerWidth < 640 ? 205 : 320;
      radiusRef.current = r;
      setRadius(r);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const paint = () => {
    if (ringRef.current) {
      ringRef.current.style.transform =
        `rotateX(4deg) translateZ(${-radiusRef.current}px) rotateY(${angleRef.current}deg)`;
    }
    if (groundRef.current) {
      groundRef.current.style.transform =
        `translate(-50%,-50%) rotateX(72deg) rotateZ(${angleRef.current}deg)`;
    }
  };

  // Pause the whole loop when the scene is off-screen (perf)
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { visibleRef.current = e.isIntersecting; },
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Animation loop: auto-spin (pauses on hover), momentum decay,
  // click-to-center tween, and "which card faces you" tracking.
  useEffect(() => {
    let raf;
    const loop = () => {
      if (!visibleRef.current) {
        raf = requestAnimationFrame(loop);
        return;
      }
      if (!dragRef.current.down) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - angleRef.current;
          angleRef.current += diff * 0.12;
          velRef.current = diff * 0.12;
          if (Math.abs(diff) < 0.05) {
            targetRef.current = null;
            velRef.current = hoverRef.current || reducedRef.current ? 0 : AUTO_SPEED;
          }
        } else {
          const target = hoverRef.current || reducedRef.current ? 0 : AUTO_SPEED;
          velRef.current += (target - velRef.current) * 0.03;
          angleRef.current += velRef.current;
        }
      }
      paint();
      const idx = ((Math.round(-angleRef.current / step) % count) + count) % count;
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, count]);

  const onDown = (e) => {
    targetRef.current = null;
    dragRef.current = { down: true, lastX: e.clientX };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* noop */ }
  };

  const onMove = (e) => {
    if (!dragRef.current.down) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    angleRef.current += dx * 0.28;
    velRef.current = dx * 0.28;
    paint();
  };

  const onUp = () => { dragRef.current.down = false; };
  const spin = (dir) => { velRef.current += dir * 7; };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); spin(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); spin(1); }
  };

  // Click a card (or dot): spin smoothly until it faces you
  const centerCard = (i) => {
    const currentMod = ((angleRef.current % 360) + 360) % 360;
    const desired = ((-i * step) % 360 + 360) % 360;
    let delta = desired - currentMod;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    targetRef.current = angleRef.current + delta;
  };

  const facing = ITEMS[active];

  return (
    <div>
      <div
        ref={sceneRef}
        className="cylinder-scene"
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={() => { hoverRef.current = true; }}
        onPointerLeave={() => { hoverRef.current = false; }}
        onKeyDown={onKeyDown}
        role="img"
        aria-label="3D cylinder gallery of skills and projects orbiting a holographic platform. Drag to spin, click a card to bring it to the front, or focus it and use the left and right arrow keys."
      >
        <div ref={groundRef} className="cylinder-ground" aria-hidden="true" />
        <div className="cylinder-ring" ref={ringRef} style={{ transform: `rotateX(4deg) translateZ(${-radius}px)` }}>
          {ITEMS.map((it, i) => (
            <div
              key={it.title}
              className={`cylinder-card${i === active ? ' is-front' : ''}`}
              onClick={() => centerCard(i)}
              title={`Spin to ${it.title}`}
              style={{
                background: it.css,
                transform: `rotateY(${step * i}deg) translateZ(${radius}px)`,
              }}
            >
              <span className="cy-emoji" style={{ animationDelay: `${i * 0.35}s` }}>{it.emoji}</span>
              <h4>{it.title}</h4>
              <p>{it.text}</p>
              <span className="cy-metric">{it.metric}</span>
            </div>
          ))}
        </div>
        <div className="cylinder-hint">⟵ drag to spin · click a card · ← → keys ⟶</div>
      </div>
      <div className="cylinder-hud">
        <div className="cylinder-now" aria-live="polite">
          Facing you: <span>{facing.emoji} {facing.title}</span>
          <span className="cyl-count">card {active + 1}/{count}</span>
        </div>
        <div className="cyl-dots" aria-label="Jump to card">
          {ITEMS.map((it, i) => (
            <button
              key={it.title}
              type="button"
              className={`cyl-dot${i === active ? ' active' : ''}`}
              onClick={() => centerCard(i)}
              aria-label={`Spin to ${it.title}`}
              aria-current={i === active || undefined}
            />
          ))}
        </div>
        <div className="cyl-btns">
          <button type="button" className="btn btn-ghost sm-btn" onClick={() => spin(-1)}>⟲ Spin left</button>
          <button type="button" className="btn btn-ghost sm-btn" onClick={() => spin(1)}>Spin right ⟳</button>
        </div>
      </div>
    </div>
  );
}
