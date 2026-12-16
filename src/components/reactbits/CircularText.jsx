import './CircularText.css';
export default function CircularText({ text = 'DATA • INSIGHT • IMPACT • ', size = 130, className = '' }) {
  return (
    <div className={`circular-text ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="circular-text-svg">
        <defs><path id="circlePath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" /></defs>
        <text><textPath href="#circlePath">{text}</textPath></text>
      </svg>
      <span className="circular-text-center">↓</span>
    </div>
  );
}
