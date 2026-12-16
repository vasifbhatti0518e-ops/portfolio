import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@$%&*<>/-_=+';

// React Bits-style DecryptedText: glyphs scramble and resolve into
// the real text on mount, and again on every hover.
export default function DecryptedText({ text, className = '', speed = 26 }) {
  const [out, setOut] = useState(text);
  const timerRef = useRef(null);

  const run = useCallback(() => {
    const chars = Array.from(text);
    if (timerRef.current) clearInterval(timerRef.current);
    let frame = 0;
    timerRef.current = setInterval(() => {
      frame += 1;
      const resolved = Math.floor(frame / 2);
      setOut(
        chars
          .map((ch, i) =>
            i < resolved || ch === ' '
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join('')
      );
      if (resolved >= chars.length) {
        clearInterval(timerRef.current);
        setOut(text);
      }
    }, speed);
  }, [text, speed]);

  useEffect(() => {
    const t = setTimeout(run, 400);
    return () => {
      clearTimeout(t);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [run]);

  return (
    <span className={`decrypted ${className}`} onMouseEnter={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
