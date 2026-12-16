import { useEffect, useRef } from 'react';

const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Apple-style scrubbed text (from the Webflow gallery): each word
// goes from faded to full as you scroll through the paragraph.
// Wrap a word in *asterisks* to highlight it with the gradient.
export default function ScrollScrubText({ text, className = '' }) {
  const ref = useRef(null);
  const wordRefs = useRef([]);
  const words = text.split(' ');

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Reveal progress: paragraph enters at 85% viewport height,
      // fully revealed by the time its top reaches 30%.
      const p = clamp01((vh * 0.85 - rect.top) / (vh * 0.55));
      const n = words.length;
      wordRefs.current.forEach((span, i) => {
        if (!span) return;
        const local = clamp01(p * n - i);
        span.style.opacity = (0.13 + local * 0.87).toFixed(3);
        span.style.transform = `translateY(${((1 - local) * 10).toFixed(1)}px)`;
        span.style.filter = local < 1 ? `blur(${((1 - local) * 2.5).toFixed(2)}px)` : 'none';
      });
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <p ref={ref} className={`scrub-text ${className}`}>
      {words.map((raw, i) => {
        const hl = raw.startsWith('*') && raw.endsWith('*');
        const word = hl ? raw.slice(1, -1) : raw;
        return (
          <span
            key={i}
            ref={(el) => { wordRefs.current[i] = el; }}
            className={`scrub-word${hl ? ' scrub-hl' : ''}`}
            aria-hidden="true"
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
      <span className="sr-only">{text.replaceAll('*', '')}</span>
    </p>
  );
}
