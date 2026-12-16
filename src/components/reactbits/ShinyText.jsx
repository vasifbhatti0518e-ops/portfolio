import './ShinyText.css';
export default function ShinyText({ text, className = '', speed = 2.2, disabled = false, style }) {
  return (
    <span className={`shiny-text ${disabled ? 'shiny-text-disabled' : ''} ${className}`} style={{ ...style, animationDuration: `${speed}s` }}>
      {text}
    </span>
  );
}
