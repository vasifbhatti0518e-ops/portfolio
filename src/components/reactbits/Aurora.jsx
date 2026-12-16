// Aurora-style animated background (React Bits inspired).
// Pure CSS aurora ribbons — no WebGL needed, respects reduced-motion in CSS.
import './Aurora.css';

export default function Aurora({ className = '', style }) {
  return (
    <div className={`aurora ${className}`} style={style} aria-hidden="true">
      <div className="aurora-blob aurora-blob-a" />
      <div className="aurora-blob aurora-blob-b" />
      <div className="aurora-blob aurora-blob-c" />
      <div className="aurora-fade" />
    </div>
  );
}
