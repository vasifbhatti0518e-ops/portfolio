import { useRef, useState } from 'react';
import { profile } from '../../data';

const COLORS = ['#8b5cf6', '#5227ff', '#19d3a2', '#f472b6', '#38bdf8', '#ffffff'];

// A working mini contact form: builds a real mailto: with your
// message pre-filled, and celebrates with confetti on send.
export default function ContactForm() {
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);
  const wrapRef = useRef(null);

  const burst = () => {
    const container = wrapRef.current;
    if (!container) return;
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.background = COLORS[i % COLORS.length];
      container.appendChild(piece);
      const angle = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 150;
      piece.animate(
        [
          { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * dist - 50}%, ${Math.sin(angle) * dist + 140}px) rotate(${Math.random() * 720 - 360}deg)`,
            opacity: 0,
          },
        ],
        { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.15,.8,.4,1)' }
      ).onfinish = () => piece.remove();
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const who = name.trim() || 'your portfolio';
    const subject = encodeURIComponent(`Hello Vasif — from ${who}`);
    const body = encodeURIComponent(`${msg.trim()}\n\n— ${name.trim()}`);
    burst();
    setSent(true);
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    }, 500);
  };

  return (
    <form ref={wrapRef} className="contact-form" onSubmit={onSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        aria-label="Your name"
        required
      />
      <textarea
        rows={4}
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Tell me about your data problem… messy spreadsheets welcome. 🧹"
        aria-label="Your message"
        required
      />
      <button type="submit" className="btn btn-primary cf-btn">
        {sent ? 'Opening your mail app… 🚀' : 'Send it 🚀'}
      </button>
    </form>
  );
}
