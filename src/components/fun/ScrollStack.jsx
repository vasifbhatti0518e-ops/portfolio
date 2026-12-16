import { useEffect, useRef } from 'react';

// React Bits ScrollStack-inspired: children are sticky cards that pin
// and stack as you scroll; cards underneath scale down, tilt back and
// dim as the next card arrives. Children should have className "stack-card".
export default function ScrollStack({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const wrap = ref.current;
      if (!wrap) return;
      const cards = wrap.querySelectorAll('.stack-card');
      const vh = window.innerHeight;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const nr = next.getBoundingClientRect();
        const raw = (vh * 0.85 - nr.top) / Math.max(nr.height, 1);
        const p = Math.min(1, Math.max(0, raw));
        const dir = i % 2 === 0 ? 1 : -1;
        card.style.transform = `scale(${1 - p * 0.055}) rotate(${(dir * p * 1.4).toFixed(2)}deg)`;
        card.style.filter = `brightness(${1 - p * 0.28})`;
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
  }, []);

  return <div ref={ref} className="stack-wrap">{children}</div>;
}
