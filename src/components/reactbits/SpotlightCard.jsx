import './SpotlightCard.css';
export default function SpotlightCard({ children, className = '', spotlightColor = 'rgba(139, 92, 246, 0.28)' }) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div className={`spotlight-card ${className}`} onMouseMove={onMove} style={{ '--spot': spotlightColor }}>
      {children}
    </div>
  );
}
