import { useEffect, useRef, useState } from 'react';

// Press "C" anywhere (or tap the chip) to take a guided tour:
// the page glides to each component, pulses a glow outline around
// it, and captions what it does. Press C again for the next stop.
const STOPS = [
  { sel: '.hero-title', label: 'BlurText hero — the headline that unblurs itself' },
  { sel: '#about .dashboard-card', label: 'Animated dashboard — bars grow as you scroll' },
  { sel: '.skills-grid', label: 'Skills — striped bars that fill on scroll' },
  { sel: '#roadmap .hscroll-track', label: 'Data pipeline — drag it, or hit Auto-play' },
  { sel: '#impact .zoom-word2', label: 'IMPACT — pinned zoom typography' },
  { sel: '.projects-grid .project-card', label: 'Projects — 3D tilt + spotlight hover' },
  { sel: '.cylinder-scene', label: '3D cylinder — drag to spin, click a card' },
  { sel: '.ballpit-wrap', label: 'Ballpit — grab a ball and fling it' },
  { sel: '.sql-card', label: 'SQL terminal — watch the query type itself' },
  { sel: '.game-target', label: 'Click Challenge — smash the target in 10s' },
  { sel: '#contact .contact-form', label: 'Contact form — send a real email, confetti included' },
];

export default function TourKey() {
  const idxRef = useRef(-1);
  const hlRef = useRef(null);
  const timersRef = useRef([]);
  const [toast, setToast] = useState(null);

  const later = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const clearHighlight = () => {
    if (hlRef.current) {
      hlRef.current.classList.remove('tour-highlight');
      hlRef.current = null;
    }
  };

  const tour = () => {
    // Advance until a stop that exists on the page is found
    let el = null;
    let stop = null;
    for (let tries = 0; tries < STOPS.length && !el; tries++) {
      idxRef.current = (idxRef.current + 1) % STOPS.length;
      stop = STOPS[idxRef.current];
      el = document.querySelector(stop.sel);
    }
    if (!el || !stop) return;

    clearHighlight();
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    later(() => {
      el.classList.add('tour-highlight');
      hlRef.current = el;
    }, 520);

    setToast({ label: stop.label, n: idxRef.current + 1, total: STOPS.length });
    later(() => setToast(null), 3600);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.key.toLowerCase() !== 'c') return;
      const el = document.activeElement;
      const tag = el?.tagName || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el?.isContentEditable) return;
      tour();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      timersRef.current.forEach(clearTimeout);
      clearHighlight();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <button
        type="button"
        className="confetti-hint tour-chip"
        onClick={tour}
        title="Guided tour — or press the C key"
      >
        🧭 press <kbd>C</kbd> tour
      </button>
      {toast && (
        <div className="tour-toast" role="status">
          <strong>{toast.label}</strong>
          <span>stop {toast.n}/{toast.total} · press C for the next one</span>
        </div>
      )}
    </>
  );
}
