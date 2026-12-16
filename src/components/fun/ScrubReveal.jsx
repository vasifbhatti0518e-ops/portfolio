import { useEffect, useRef } from 'react';

const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Scroll-LINKED reveal (Webflow interaction style): transform and
// opacity are mapped to scroll progress while the element travels
// through the viewport, and reverse when you scroll back up.
// Different from AnimatedContent (which just plays once on enter).
export default function ScrubReveal({
  children,
  className = '',
  y = 56,
  scale = 0.94,
  rotate = 0,
}) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp01((vh * 0.95 - rect.top) / (vh * 0.7));
      const ease = 1 - Math.pow(1 - p, 3); // easeOutCubic
      inner.style.transform =
        `translateY(${((1 - ease) * y).toFixed(1)}px) ` +
        `scale(${(scale + (1 - scale) * ease).toFixed(4)}) ` +
        `rotate(${((1 - ease) * rotate).toFixed(2)}deg)`;
      inner.style.opacity = ease.toFixed(3);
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
  }, [y, scale, rotate]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className="scrub-inner">
        {children}
      </div>
    </div>
  );
}
