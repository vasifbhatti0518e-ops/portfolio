import { useEffect, useRef } from 'react';

// Moves its inner content at a different speed than the scroll,
// based on how far the wrapper is from the viewport centre.
export default function Parallax({ children, speed = 0.15, className = '' }) {
  const ref = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      const inner = innerRef.current;
      if (!el || !inner) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (r.top + r.height / 2 - vh / 2) / vh;
      inner.style.transform = `translateY(${(-progress * speed * 240).toFixed(1)}px)`;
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
  }, [speed]);

  return (
    <div ref={ref} className={`parallax ${className}`} aria-hidden="true">
      <div ref={innerRef} className="parallax-inner">
        {children}
      </div>
    </div>
  );
}
