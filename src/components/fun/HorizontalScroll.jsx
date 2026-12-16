import { useEffect, useRef, useState } from 'react';

// "Sticky + Horizontal Scroll" (Webflow gallery classic), upgraded:
// • tall track pins the viewport; vertical scroll drives horizontal travel
// • live step readout + clickable step dots, prev/next controls
// • Auto-play drives the page scroll for you (wheel/touch cancels)
// • drag sideways to travel; ←/→ keys when focused
// • pipeline line fills with progress; active card glows & lifts
const STEPS = [
  { emoji: '📥', title: 'Ingest', text: 'Pull data from SQL, spreadsheets, APIs and exports — wherever it is hiding.', tag: 'SQL · Excel · CSV', out: '→ raw table' },
  { emoji: '🧹', title: 'Clean', text: 'Dedupe, validate, fix types, tame the chaos. One version of the truth.', tag: 'Python · Pandas', out: '→ trusted table' },
  { emoji: '🔎', title: 'Explore', text: 'EDA to find patterns, outliers, and the questions actually worth asking.', tag: 'EDA · Statistics', out: '→ hypotheses' },
  { emoji: '🧠', title: 'Model', text: 'Joins, cohorts and metrics that map to real business decisions.', tag: 'SQL · DAX', out: '→ metric definitions' },
  { emoji: '📊', title: 'Visualize', text: 'Dashboards for busy humans: the KPI, the trend, the exception — in ten seconds.', tag: 'Power BI · Tableau', out: '→ dashboard' },
  { emoji: '🚀', title: 'Decide', text: 'Insights delivered as actions leadership can actually approve.', tag: 'Storytelling', out: '→ decision memo' },
];

const TOTAL = STEPS.length + 1; // + CTA card
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function HorizontalScroll() {
  const outerRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const lineFillRef = useRef(null);
  const distRef = useRef(0);
  const activeRef = useRef(0);
  const autoRef = useRef({ raf: 0, on: false });
  const dragRef = useRef(null);

  const [dist, setDist] = useState(0);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);

  /* ── Measure + scroll-linked transform ── */
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const d = Math.max(0, track.scrollWidth - window.innerWidth + 24);
      distRef.current = d;
      setDist((prev) => (Math.abs(prev - d) > 2 ? d : prev));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);

    let raf = 0;
    const update = () => {
      const outer = outerRef.current;
      const track = trackRef.current;
      if (!outer || !track) return;
      const rect = outer.getBoundingClientRect();
      const total = outer.offsetHeight - window.innerHeight;
      const p = total > 0 ? clamp01(-rect.top / total) : 0;
      track.style.transform = `translate3d(${(-p * distRef.current).toFixed(1)}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (lineFillRef.current) lineFillRef.current.style.transform = `scaleX(${p})`;
      const idx = Math.round(p * (TOTAL - 1));
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* ── Auto-play (self-driving scroll) ── */
  const cancelAuto = () => {
    if (autoRef.current.raf) cancelAnimationFrame(autoRef.current.raf);
    autoRef.current = { raf: 0, on: false };
    setAuto(false);
  };

  const toggleAuto = () => {
    if (autoRef.current.on) { cancelAuto(); return; }
    const outer = outerRef.current;
    if (!outer) return;
    const total = outer.offsetHeight - window.innerHeight;
    const rect = outer.getBoundingClientRect();
    const docTop = rect.top + window.scrollY;
    let startY = window.scrollY;
    const endY = docTop + total;
    if (startY >= endY - 4) {
      window.scrollTo(0, docTop);
      startY = docTop;
    }
    const remaining = Math.max(endY - startY, 1);
    const duration = Math.min(9500, Math.max(1400, remaining * 1.35));
    const t0 = performance.now();
    autoRef.current.on = true;
    setAuto(true);
    const step = (now) => {
      if (!autoRef.current.on) return;
      const t = clamp01((now - t0) / duration);
      window.scrollTo(0, startY + remaining * easeInOut(t));
      if (t < 1) {
        autoRef.current.raf = requestAnimationFrame(step);
      } else {
        autoRef.current = { raf: 0, on: false };
        setAuto(false);
      }
    };
    autoRef.current.raf = requestAnimationFrame(step);
  };

  // Any manual scroll gesture cancels auto-play
  useEffect(() => {
    const cancel = () => { if (autoRef.current.on) cancelAuto(); };
    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchstart', cancel, { passive: true });
    return () => {
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      if (autoRef.current.raf) cancelAnimationFrame(autoRef.current.raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Navigation helpers ── */
  const scrollToStep = (i) => {
    cancelAuto();
    const outer = outerRef.current;
    if (!outer) return;
    const total = outer.offsetHeight - window.innerHeight;
    const rect = outer.getBoundingClientRect();
    const docTop = rect.top + window.scrollY;
    const p = TOTAL > 1 ? i / (TOTAL - 1) : 0;
    window.scrollTo({ top: docTop + p * total, behavior: 'smooth' });
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollToStep(Math.min(TOTAL - 1, active + 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollToStep(Math.max(0, active - 1)); }
  };

  /* ── Drag sideways to travel ── */
  const onPointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    cancelAuto();
    const outer = outerRef.current;
    const total = outer ? outer.offsetHeight - window.innerHeight : 0;
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: window.scrollY,
      ratio: distRef.current > 0 ? total / distRef.current : 1,
    };
    try { stickyRef.current.setPointerCapture(e.pointerId); } catch { /* noop */ }
  };
  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = d.startX - e.clientX;
    window.scrollTo(0, d.startY + dx * Math.max(d.ratio, 0.4));
  };
  const endDrag = () => { dragRef.current = null; };

  const activeLabel = active < STEPS.length ? STEPS[active].title : 'Your turn';

  return (
    <section
      id="roadmap"
      className="hscroll"
      ref={outerRef}
      style={{ height: dist > 0 ? `calc(100svh + ${dist}px)` : '320svh' }}
      aria-label="How I turn raw data into decisions — keep scrolling, or drag, to travel sideways"
    >
      <div
        className="hscroll-sticky"
        ref={stickyRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label="Pipeline stage. Use left and right arrow keys to move between steps."
      >
        <div className="hscroll-head">
          <span className="eyebrow">HOW I WORK</span>
          <h2>The data <span className="hs-grad">pipeline</span></h2>
          <span className="hscroll-hint">scroll, drag, or hit auto-play — it moves sideways ↓→</span>
        </div>

        <div className="hscroll-track" ref={trackRef}>
          <div className="pipe-line" aria-hidden="true">
            <span ref={lineFillRef} className="pipe-fill" />
          </div>
          {STEPS.map((s, i) => (
            <article key={s.title} className={`pipe-card${i === active ? ' active' : ''}`}>
              <span className="pipe-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="pipe-emoji" style={{ animationDelay: `${i * 0.35}s` }}>{s.emoji}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="pipe-out">{s.out}</span>
              <span className="pipe-tag">{s.tag}</span>
            </article>
          ))}
          <a className={`pipe-card pipe-cta${active === STEPS.length ? ' active' : ''}`} href="#contact">
            <span className="pipe-emoji">👉</span>
            <h3>Your data here</h3>
            <p>Got a messy dataset with your name on it?</p>
            <span className="btn btn-primary">Let's talk →</span>
          </a>
        </div>

        <div className="hscroll-progress" aria-hidden="true">
          <span ref={barRef} />
        </div>

        <div className="hscroll-hud">
          <div className="hs-step" aria-live="polite">
            Step <span>{String(active + 1).padStart(2, '0')}</span> / {String(TOTAL).padStart(2, '0')} — {activeLabel}
          </div>
          <div className="hs-dots">
            {Array.from({ length: TOTAL }).map((_, i) => (
              <button
                key={i}
                type="button"
                className={`hs-dot${i === active ? ' active' : ''}`}
                onClick={() => scrollToStep(i)}
                aria-label={`Go to step ${i + 1}: ${i < STEPS.length ? STEPS[i].title : 'Your data here'}`}
                aria-current={i === active || undefined}
              />
            ))}
          </div>
          <div className="hs-btns">
            <button type="button" className="btn btn-ghost hs-btn" disabled={active === 0} onClick={() => scrollToStep(active - 1)}>
              ← Prev
            </button>
            <button
              type="button"
              className={`btn hs-btn ${auto ? 'btn-primary' : 'btn-ghost'}`}
              aria-pressed={auto}
              onClick={toggleAuto}
            >
              {auto ? '⏸ Pause' : '▶ Auto-play'}
            </button>
            <button type="button" className="btn btn-ghost hs-btn" disabled={active === TOTAL - 1} onClick={() => scrollToStep(active + 1)}>
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
