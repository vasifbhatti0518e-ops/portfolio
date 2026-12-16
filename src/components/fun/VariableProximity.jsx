import { useRef } from 'react';

// React Bits-style VariableProximity: each letter grows, lifts and
// glows based on how close your cursor is to it.
export default function VariableProximity({ text, className = '', radius = 150 }) {
  const charsRef = useRef([]);

  const reset = () => {
    charsRef.current.forEach((el) => {
      if (!el) return;
      el.style.transform = '';
      el.style.fontWeight = '';
      el.style.textShadow = '';
    });
  };

  const onMove = (e) => {
    const mx = e.clientX;
    const my = e.clientY;
    charsRef.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const d = Math.hypot(mx - cx, my - cy);
      const t = Math.max(0, 1 - d / radius);
      const ease = t * t * (3 - 2 * t); // smoothstep
      const lean = Math.max(-1, Math.min(1, (mx - cx) / radius));
      el.style.transform = `translateY(${(-ease * 16).toFixed(1)}px) scale(${(1 + ease * 0.28).toFixed(3)}) rotate(${(lean * ease * 7).toFixed(2)}deg)`;
      el.style.fontWeight = ease > 0.6 ? '900' : ease > 0.3 ? '800' : ease > 0.08 ? '700' : '600';
      el.style.textShadow =
        ease > 0.03 ? `0 0 ${(ease * 26).toFixed(0)}px rgba(167,139,250,${(ease * 0.9).toFixed(2)})` : '';
    });
  };

  return (
    <span
      className={className}
      onMouseMove={onMove}
      onMouseLeave={reset}
      aria-label={text}
      role="text"
    >
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          ref={(el) => { charsRef.current[i] = el; }}
          className="vp-char"
          aria-hidden="true"
        >
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </span>
  );
}
