import useInView from '../../hooks/useInView';

// React Bits-style ScrollFloat: words float up with blur+rotate
// as the text scrolls into view, staggered one by one.
export default function ScrollFloat({ text, className = '', delay = 0 }) {
  const [ref, inView] = useInView(0.45);
  const words = text.split(' ');

  return (
    <span ref={ref} className={`scroll-float${inView ? ' show' : ''} ${className}`}>
      {words.map((w, i) => (
        <span
          key={i}
          className="sf-word"
          style={{ transitionDelay: `${delay + i * 0.09}s` }}
        >
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
