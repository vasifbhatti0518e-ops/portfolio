import { useEffect, useState } from 'react';
import './PillNav.css';

export default function PillNav({ logoText = 'VB', links = [], ctaLabel = 'Hire Me', ctaHref = '#contact' }) {
  const [active, setActive] = useState(links[0]?.href || '');

  useEffect(() => {
    const onScroll = () => {
      let current = links[0]?.href || '';
      for (const l of links) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top <= 160) current = l.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [links]);

  return (
    <header className="pill-nav-wrap">
      <nav className="pill-nav" aria-label="Primary">
        <a className="pill-logo" href="#home" aria-label="Vasif Bhatti — home"><span>{logoText}</span></a>
        <div className="pill-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={active === l.href ? 'pill-link active' : 'pill-link'}>{l.label}</a>
          ))}
        </div>
        <a className="pill-cta" href={ctaHref}>{ctaLabel}</a>
      </nav>
    </header>
  );
}
