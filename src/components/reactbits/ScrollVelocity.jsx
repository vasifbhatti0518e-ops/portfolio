import './ScrollVelocity.css';
export default function ScrollVelocity({ texts = [], className = '', velocity = 55 }) {
  const row = texts.join('  ✦  ') + '  ✦  ';
  return (
    <div className={`scroll-velocity ${className}`} aria-hidden="true">
      <div className="scroll-velocity-track" style={{ animationDuration: `${velocity}s` }}>
        <span>{row.repeat(3)}</span><span>{row.repeat(3)}</span>
      </div>
    </div>
  );
}
