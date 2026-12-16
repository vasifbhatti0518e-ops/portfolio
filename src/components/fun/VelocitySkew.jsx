import { useEffect, useRef } from 'react';

// Scroll-velocity reactive skew (awwwards-style): the wrapped content
// leans and squashes while you scroll fast, then springs back upright
// when you stop. Wrap any section block with it.
export default function VelocitySkew({ children, className = '', maxSkew = 3, maxSquash = 0.025 }) {
  const innerRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    let vel = 0;
    let curSkew = 0;
    let curScale = 1;

    let running = false;
    const onScroll = () => {
      const y = window.scrollY;
      vel = y - lastY;
      lastY = y;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const loop = () => {
      vel *= 0.82; // wind down
      const tSkew = Math.max(-maxSkew, Math.min(maxSkew, vel * 0.055));
      const tScale = 1 - Math.min(maxSquash, Math.abs(vel) * 0.00055);
      curSkew += (tSkew - curSkew) * 0.18;
      curScale += (tScale - curScale) * 0.18;
      const settled =
        Math.abs(vel) < 0.02 && Math.abs(curSkew) < 0.002 && Math.abs(curScale - 1) < 0.0004;
      if (innerRef.current) {
        innerRef.current.style.transform = settled
          ? ''
          : `skewY(${curSkew.toFixed(3)}deg) scaleY(${curScale.toFixed(4)})`;
      }
      if (settled) {
        running = false; // sleep until the next scroll
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [maxSkew, maxSquash]);

  return (
    <div className={className}>
      <div ref={innerRef} className="vel-skew-inner">
        {children}
      </div>
    </div>
  );
}
