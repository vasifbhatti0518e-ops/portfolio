import './GradientText.css';
export default function GradientText({ children, className = '', colors = ['#5227ff', '#8b5cf6', '#19d3a2', '#5227ff'], animationSpeed = 6, style }) {
  return (
    <span className={`gradient-text ${className}`} style={{ ...style, backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})`, animationDuration: `${animationSpeed}s` }}>
      {children}
    </span>
  );
}
