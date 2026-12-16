import { useEffect, useState } from 'react';

// Fixed side navigation dots tracking the active section.
const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'roadmap', label: 'Pipeline' },
  { id: 'projects', label: 'Projects' },
  { id: 'lab', label: '3D Lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'fun', label: 'Fun Zone' },
  { id: 'library', label: 'Library' },
  { id: 'tools', label: 'Effect Lab' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionDots() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      let current = 'home';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= vh * 0.45) current = s.id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="section-dots" aria-label="Section navigation">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          type="button"
          className={`sd-dot${active === s.id ? ' active' : ''}`}
          onClick={() => go(s.id)}
          aria-label={`Go to ${s.label}`}
          aria-current={active === s.id ? 'true' : undefined}
        >
          <span className="sd-label">{s.label}</span>
        </button>
      ))}
    </nav>
  );
}
