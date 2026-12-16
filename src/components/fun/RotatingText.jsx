import { useEffect, useState } from 'react';

// Cycles through words with a little flip-in animation.
// Usage: <RotatingText words={['SQL Whisperer', 'Dashboard Storyteller']} />
export default function RotatingText({ words = [], interval = 2200 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  if (!words.length) return null;
  return (
    <span className="rotating-word" key={words[index]} aria-live="polite">
      {words[index]}
    </span>
  );
}
