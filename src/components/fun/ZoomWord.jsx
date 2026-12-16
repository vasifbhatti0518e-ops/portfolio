import { useEffect, useRef } from 'react';

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// Pinned zoom typography v2 (Webflow gallery "Zoom In Typo", leveled up):
// a tall track pins the viewport while giant outlined echo copies loom
// toward you, each letter flies in with its own 3D overshoot and lands,
// letter-spacing tightens like a magnet snap, the gradient scrubs
// across, and a glow pulses behind it all.
export default function ZoomWord({
  word = 'IMPACT',
  sub = 'Every chart on this page ends in one decision somebody actually made. That is the whole job.',
}) {
  const outerRef = useRef(null);
  const lettersRef = useRef([]);
  const wordWrapRef = useRef(null);
  const echo1Ref = useRef(null);
  const echo2Ref = useRef(null);
  const glowRef = useRef(null);
  const eyeRef = useRef(null);
  const subRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const outer = outerRef.current;
      if (!outer) return;
      const rect = outer.getBoundingClientRect();
      const total = outer.offsetHeight - window.innerHeight;
      const p = total > 0 ? clamp01(-rect.top / total) : 0;

      // Letters land one by one with staggered 3D overshoot
      lettersRef.current.forEach((el, i) => {
        if (!el) return;
        const lp = clamp01((p * 1.15 - i * 0.08) / 0.55);
        const e = easeOut(lp);
        el.style.transform =
          `translateY(${((1 - e) * 70).toFixed(1)}px) ` +
          `rotateX(${((1 - e) * 60).toFixed(1)}deg) ` +
          `scale(${(0.55 + 0.45 * e).toFixed(3)})`;
        el.style.opacity = (0.12 + 0.88 * e).toFixed(3);
        el.style.filter = lp < 1 ? `blur(${((1 - e) * 6).toFixed(2)}px)` : 'none';
        el.style.backgroundPosition = `${(p * 100).toFixed(1)}% center`;
      });

      // Letter-spacing tightens like a magnet snap as the word lands
      if (wordWrapRef.current) {
        wordWrapRef.current.style.letterSpacing = `${(0.32 * (1 - p) + 0.03).toFixed(3)}em`;
      }

      // Outlined echoes loom toward you, fading as the real word lands
      if (echo1Ref.current) {
        echo1Ref.current.style.transform = `scale(${(0.72 + p * 0.55).toFixed(3)})`;
        echo1Ref.current.style.opacity = (0.5 * (1 - p) + 0.07).toFixed(3);
      }
      if (echo2Ref.current) {
        echo2Ref.current.style.transform = `scale(${(0.55 + p * 1.1).toFixed(3)})`;
        echo2Ref.current.style.opacity = (0.32 * (1 - p)).toFixed(3);
      }

      // Glow swells behind the word
      if (glowRef.current) {
        glowRef.current.style.transform =
          `translate(-50%,-50%) scale(${(0.65 + p * 0.75).toFixed(3)})`;
        glowRef.current.style.opacity = (0.3 + p * 0.65).toFixed(3);
      }

      // Eyebrow pops early, caption lands late, hint bows out early
      if (eyeRef.current) {
        const ep = clamp01((p - 0.04) / 0.18);
        eyeRef.current.style.opacity = ep.toFixed(3);
        eyeRef.current.style.transform = `translateY(${((1 - ep) * 14).toFixed(1)}px)`;
      }
      if (subRef.current) {
        const sp = clamp01((p - 0.62) / 0.28);
        subRef.current.style.opacity = sp.toFixed(3);
        subRef.current.style.transform = `translateY(${((1 - sp) * 18).toFixed(1)}px)`;
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = clamp01(1 - p * 3.2).toFixed(3);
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

  return (
    <section id="impact" className="zoom-sec" ref={outerRef} aria-label={`Zooming word: ${word}`}>
      <div className="zoom-sticky">
        <div className="zoom-stage">
          <div ref={glowRef} className="zoom-glow" aria-hidden="true" />
          <span ref={eyeRef} className="zoom-eyebrow">The whole point</span>
          <div className="zoom-wordwrap" ref={wordWrapRef}>
            <span ref={echo1Ref} className="zoom-echo" aria-hidden="true">{word}</span>
            <span ref={echo2Ref} className="zoom-echo" aria-hidden="true">{word}</span>
            <h2 className="zoom-word2" aria-label={word}>
              {Array.from(word).map((ch, i) => (
                <span
                  key={i}
                  ref={(el) => { lettersRef.current[i] = el; }}
                  className="zoom-letter"
                  aria-hidden="true"
                >
                  {ch}
                </span>
              ))}
            </h2>
          </div>
          <p ref={subRef} className="zoom-sub2">{sub}</p>
          <div ref={hintRef} className="zoom-hint" aria-hidden="true">
            <span className="zoom-mouse" />
            <span>keep scrolling</span>
          </div>
        </div>
      </div>
    </section>
  );
}
