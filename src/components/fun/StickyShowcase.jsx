import { useEffect, useRef, useState } from 'react';

// Sticky showcase (Webflow gallery "Sticky Image Showcase" pattern),
// scroll-tuned v2:
// • tighter 64vh steps so travel feels snappy, not floaty
// • a progress rail on the left that fills as you scroll the section
// • direction-aware visual swaps (slides in from the scroll direction)
// • inactive steps dim + blur + desaturate for depth
// • click a step or a dot to glide straight to it; big index watermarks
// On mobile the visual becomes an inline card inside each step.
const TOOLS = [
  {
    emoji: '⚡', name: 'SQL', stat: '92%',
    title: 'Queries that answer in seconds',
    text: 'CTEs, window functions and ruthless optimisation. If a stakeholder asks "can we segment by X before standup?" — the answer is already running.',
    css: 'linear-gradient(150deg,#2563eb,#38bdf8)',
  },
  {
    emoji: '🐍', name: 'Python', stat: '88%',
    title: 'Cleaning messy data at scale',
    text: 'Pandas pipelines that turn 400k-row exports, duplicate IDs and mystery date formats into tables you can defend in a boardroom.',
    css: 'linear-gradient(150deg,#065f46,#19d3a2)',
  },
  {
    emoji: '📊', name: 'Power BI', stat: '90%',
    title: 'Dashboards executives open daily',
    text: 'DAX measures designed around one question: so what do we do next? KPI, trend, exception — readable in under ten seconds.',
    css: 'linear-gradient(150deg,#5227ff,#8b5cf6)',
  },
  {
    emoji: '🎤', name: 'Storytelling', stat: '89%',
    title: 'From chart to decision',
    text: 'Every deliverable ends with a recommendation, a number and a next step. Insight nobody acts on is just decoration.',
    css: 'linear-gradient(150deg,#9d174d,#f472b6)',
  },
];

const clamp01 = (v) => Math.min(1, Math.max(0, v));

export default function StickyShowcase() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState('down');
  const stepRefs = useRef([]);
  const stepsRef = useRef(null);
  const fillRef = useRef(null);
  const activeRef = useRef(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;

      // Active step = whose centre is closest to the viewport centre
      let best = 0;
      let bestDist = Infinity;
      stepRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      if (best !== activeRef.current) {
        setDir(best > activeRef.current ? 'down' : 'up');
        activeRef.current = best;
        setActive(best);
      }

      // Progress rail fill: 0 when the steps column top hits 55% vh,
      // 1 when its bottom reaches 55% vh
      const wrap = stepsRef.current;
      if (wrap && fillRef.current) {
        const rect = wrap.getBoundingClientRect();
        const p = clamp01((vh * 0.55 - rect.top) / Math.max(rect.height, 1));
        fillRef.current.style.transform = `scaleY(${p.toFixed(3)})`;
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
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToStep = (i) => {
    stepRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const tool = TOOLS[active];

  return (
    <section id="showcase" className="section showcase-sec" aria-label="Toolkit showcase — scroll to see each tool">
      <div className="section-heading">
        <span className="eyebrow">TOOLKIT IN ACTION</span>
        <h2>Scroll through the <span className="hs-grad">arsenal</span></h2>
      </div>

      <div className="showcase-grid">
        <div className="showcase-steps" ref={stepsRef}>
          <span className="ss-rail" aria-hidden="true">
            <span ref={fillRef} className="ss-rail-fill" />
          </span>
          {TOOLS.map((t, i) => (
            <article
              key={t.name}
              ref={(el) => { stepRefs.current[i] = el; }}
              className={`showcase-step${i === active ? ' active' : ''}`}
              onClick={() => { if (i !== active) scrollToStep(i); }}
            >
              <span className="ss-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="ss-kicker">{t.name} · {t.stat}</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              {i === 0 && <span className="ss-hint">↓ keep scrolling</span>}
              <div className="ss-visual-mobile" style={{ background: t.css }} aria-hidden="true">
                <span>{t.emoji}</span>
                <strong>{t.stat}</strong>
              </div>
            </article>
          ))}
        </div>

        <div className="showcase-pin">
          <div key={active} className={`showcase-visual dir-${dir}`} style={{ background: tool.css }} aria-live="polite">
            <span className="sv-emoji" aria-hidden="true">{tool.emoji}</span>
            <h3>{tool.name}</h3>
            <p>{tool.title}</p>
            <span className="sv-stat">{tool.stat}</span>
            <div className="sv-dots">
              {TOOLS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  className={`sv-dot${i === active ? ' active' : ''}`}
                  onClick={() => scrollToStep(i)}
                  aria-label={`Go to ${t.name}`}
                  aria-current={i === active || undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
