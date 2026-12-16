import { useRef } from 'react';

// Wraps children in a 3D-tilting card that follows the mouse with a
// slight zoom and a moving glare highlight. Snaps back with a springy
// settle when the mouse leaves.
export default function TiltCard({ children, className = '', max = 14 }) {
  const ref = useRef(null);

  const onEnter = () => {
    if (ref.current) ref.current.style.transition = 'transform .12s ease-out';
  };

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.transform =
      `perspective(800px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) scale(1.03)`;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform .6s cubic-bezier(.2,.9,.3,1.35)';
    el.style.transform = 'perspective(800px)';
  };

  return (
    <div
      ref={ref}
      className={`tilt-wrap ${className}`}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
      <div className="tilt-glare" aria-hidden="true" />
    </div>
  );
}
