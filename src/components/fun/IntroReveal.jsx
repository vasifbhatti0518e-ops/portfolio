import { useEffect, useState } from 'react';

// Splitscreen intro (Webflow portfolio-style): two panels cover the
// screen with the name in the middle, then slide apart to reveal
// the site. Non-blocking (pointer-events: none) and removed after.
export default function IntroReveal() {
  const [phase, setPhase] = useState('hold'); // hold | open | gone

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('gone');
      return;
    }
    const t1 = setTimeout(() => setPhase('open'), 1000);
    const t2 = setTimeout(() => setPhase('gone'), 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div className={`intro ${phase}`} aria-hidden="true">
      <div className="intro-panel left" />
      <div className="intro-panel right" />
      <div className="intro-center">
        <span className="intro-name">VASIF BHATTI</span>
        <span className="intro-sub">data · dashboards · decisions</span>
        <span className="intro-bar"><span /></span>
      </div>
    </div>
  );
}
