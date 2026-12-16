import { useCallback, useEffect, useRef, useState } from 'react';
import ShinyText from '../reactbits/ShinyText';
import GradientText from '../reactbits/GradientText';
import AnimatedContent from '../reactbits/AnimatedContent';

// ─── Data ────────────────────────────────────────────────────────
const THEMES = [
  { name: 'Violet Night 🌙', emoji: '🌙', short: 'Violet', violet: '#8b5cf6', deep: '#5227ff', mint: '#19d3a2', css: 'linear-gradient(135deg,#5227ff,#8b5cf6)' },
  { name: 'Sunset Vibes 🌇', emoji: '🌇', short: 'Sunset', violet: '#f472b6', deep: '#f97316', mint: '#fbbf24', css: 'linear-gradient(135deg,#f97316,#f472b6)' },
  { name: 'Ocean Breeze 🌊', emoji: '🌊', short: 'Ocean', violet: '#38bdf8', deep: '#2563eb', mint: '#2dd4bf', css: 'linear-gradient(135deg,#2563eb,#38bdf8)' },
  { name: 'Candy Pop 🍭', emoji: '🍭', short: 'Candy', violet: '#e879f9', deep: '#9333ea', mint: '#f472b6', css: 'linear-gradient(135deg,#9333ea,#e879f9)' },
];

const FUN_FACTS = [
  'There are about 2.5 quintillion bytes of data created every single day. I help make sense of them. 🌊',
  'The first computer bug was an actual moth found in a Harvard relay in 1947. 🦋',
  'A SQL query written well can do in 3 seconds what takes Excel 3 hours. ⚡',
  'By 2025, the world generates roughly 181 zettabytes of data per year. That is a LOT of rows. 🗄️',
  'Pie charts existed before the pie was patented. History is weird like that. 🥧',
  'The average person clicks through about 3,000 ads a week. Dashboards? Much better. 📊',
  '“Data cleaning” takes ~80% of a typical analyst’s time. The insight party is the other 20%. 🎉',
  'CAPTCHA once asked humans to transcribe books. We helped digitize literature by accident. 📚',
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const randBar = () => 18 + Math.round(Math.random() * 82);
const randomBars = () => DAYS.map(randBar);

// ─── The 10-second click challenge ───────────────────────────────
const GAME_SECONDS = 10;
const BEST_KEY = 'funzone-best-score';
const RING_C = 477.5; // circumference for r=76

function ratingFor(score) {
  if (score === 0) return 'Zero clicks?! The button felt nothing. 🥱';
  const cps = score / GAME_SECONDS;
  if (cps < 2) return 'Warm-up energy 🐌';
  if (cps < 4) return 'Solid clicking finger 💪';
  if (cps < 6) return 'Certified Click Machine 🤖';
  if (cps < 8) return 'The button feared you 😤';
  return 'SUPERHUMAN CLICKS. Hire immediately. 🏆';
}

// ─── Confetti burst (DOM + Web Animations API, no library) ───────
function burstConfetti(container, colors, pieces = 42) {
  if (!container) return;
  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.background = colors[i % colors.length];
    container.appendChild(piece);
    const angle = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 180;
    piece.animate(
      [
        { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * dist - 50}%, ${Math.sin(angle) * dist + 170}px) rotate(${Math.random() * 720 - 360}deg)`,
          opacity: 0,
        },
      ],
      { duration: 950 + Math.random() * 550, easing: 'cubic-bezier(.15,.8,.4,1)' }
    ).onfinish = () => piece.remove();
  }
}

// ─── Click Challenge game card ───────────────────────────────────
function ClickChallenge({ stageRef, colors }) {
  const [phase, setPhase] = useState('idle'); // idle | playing | done
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [floats, setFloats] = useState([]);
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; }
  });
  const [streak, setStreak] = useState(0);
  const lastTapRef = useRef(0);

  // Countdown ticker (10 ticks per second for a smooth ring)
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = setInterval(() => {
      setTimeLeft((t) => Math.max(0, Math.round((t - 0.1) * 10) / 10));
    }, 100);
    return () => clearInterval(id);
  }, [phase]);

  // Time's up → finish, save best, celebrate
  useEffect(() => {
    if (phase === 'playing' && timeLeft <= 0) {
      setPhase('done');
      if (score > best) {
        setBest(score);
        try { localStorage.setItem(BEST_KEY, String(score)); } catch { /* private mode */ }
        setTimeout(() => burstConfetti(stageRef.current, colors, 70), 60);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timeLeft]);

  const start = () => {
    setScore(0);
    setStreak(0);
    lastTapRef.current = 0;
    setFloats([]);
    setTimeLeft(GAME_SECONDS);
    setPhase('playing');
  };

  const smash = () => {
    if (phase !== 'playing') return;
    const now = Date.now();
    setStreak((s) => (now - lastTapRef.current < 650 ? s + 1 : 1));
    lastTapRef.current = now;
    setScore((s) => s + 1);
    const id = `${Date.now()}-${Math.random()}`;
    setFloats((f) => [...f.slice(-14), { id, x: 18 + Math.random() * 64 }]);
  };

  const removeFloat = (id) => setFloats((f) => f.filter((p) => p.id !== id));

  return (
    <div className="play-card game-card">
      <div className="pc-head">
        <span className="pc-icon ic-violet" aria-hidden="true">🎮</span>
        <div>
          <h3>10-Second Click Challenge</h3>
          <p className="pc-sub">How fast are those fingers, really?</p>
        </div>
        {phase === 'playing' && (
          <span className="live-badge"><span className="live-dot" />LIVE</span>
        )}
      </div>

      <div className="howto">
        <strong>How to play:</strong> press <strong>START</strong>, then smash the big 🎯 button
        as many times as you can before the ring runs out. Beat your best. No mercy.
      </div>

      <div className="game-score-row">
        <div>
          <div className="game-score">
            <span key={score} className="score-pop">{score}</span>
          </div>
          <small>clicks</small>
        </div>
        <div className="game-best">
          🏆 Best: <strong>{best}</strong>
        </div>
      </div>

      <div className="game-status">
        {phase === 'playing' && `⏱️ ${timeLeft.toFixed(1)}s — SMASH IT!`}
        {phase === 'done' && `🏁 Time! ${ratingFor(score)}`}
        {phase === 'idle' && `⏱️ ${GAME_SECONDS} seconds on the clock`}
      </div>
      <div className="combo-badge" aria-live="polite">
        {phase === 'playing' && streak >= 4 ? `🔥 COMBO ×${streak} — keep mashing!` : ''}
      </div>

      <div className="game-target-wrap ring-wrap">
        {floats.map((p) => (
          <span
            key={p.id}
            className="float-plus"
            style={{ left: `${p.x}%` }}
            onAnimationEnd={() => removeFloat(p.id)}
          >
            +1
          </span>
        ))}
        <svg className="ring-svg" viewBox="0 0 168 168" aria-hidden="true">
          <defs>
            <linearGradient id="fzRingGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: 'var(--violet)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--mint)' }} />
            </linearGradient>
          </defs>
          <circle className="ring-track" cx="84" cy="84" r="76" />
          <circle
            className="ring-prog"
            cx="84"
            cy="84"
            r="76"
            stroke="url(#fzRingGrad)"
            strokeDasharray={RING_C}
            strokeDashoffset={RING_C * (1 - timeLeft / GAME_SECONDS)}
            style={{ opacity: phase === 'playing' ? 1 : 0.18 }}
          />
        </svg>
        <button
          type="button"
          className={`game-target${phase === 'playing' ? ' playing' : ''}`}
          onClick={smash}
          disabled={phase !== 'playing'}
          aria-label="Click target — smash it during the game"
        >
          🎯
        </button>
      </div>

      {phase !== 'playing' ? (
        <button type="button" className="btn btn-primary clicker-btn game-start" onClick={start}>
          {phase === 'done' ? '↻ Play Again' : '▶ Start Game'}
        </button>
      ) : (
        <div className="milestone">Mashing encouraged 😤</div>
      )}
    </div>
  );
}

// ─── Section ─────────────────────────────────────────────────────
export default function FunPlayground() {
  const stageRef = useRef(null);
  const rollTimer = useRef(null);
  const [themeIdx, setThemeIdx] = useState(() => {
    try {
      const saved = Number(localStorage.getItem('funzone-theme'));
      return Number.isInteger(saved) && THEMES[saved] ? saved : 0;
    } catch { return 0; }
  });
  const [factIdx, setFactIdx] = useState(0);
  const [bars, setBars] = useState(randomBars);
  const [rolling, setRolling] = useState(false);

  const theme = THEMES[themeIdx];
  const confettiColors = [theme.violet, theme.deep, theme.mint, '#ffffff'];

  const applyTheme = (i) => {
    setThemeIdx(i);
    const t = THEMES[i];
    const root = document.documentElement.style;
    root.setProperty('--violet', t.violet);
    root.setProperty('--violet-deep', t.deep);
    root.setProperty('--mint', t.mint);
    try { localStorage.setItem('funzone-theme', String(i)); } catch { /* private mode */ }
  };

  // Restore the saved theme on first load
  useEffect(() => { applyTheme(themeIdx); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { if (rollTimer.current) clearTimeout(rollTimer.current); }, []);

  const nextFact = useCallback(() => {
    setFactIdx((i) => {
      let next = Math.floor(Math.random() * FUN_FACTS.length);
      if (next === i) next = (next + 1) % FUN_FACTS.length;
      return next;
    });
  }, []);

  const roll = () => {
    setBars(randomBars());
    setRolling(true);
    if (rollTimer.current) clearTimeout(rollTimer.current);
    rollTimer.current = setTimeout(() => setRolling(false), 580);
  };

  const maxBar = Math.max(...bars);
  const total = bars.reduce((a, b) => a + b, 0);

  return (
    <section id="fun" className="section funzone">
      <AnimatedContent className="section-heading">
        <ShinyText text="THE FUN ZONE" className="eyebrow" />
        <h2>Because data should be <GradientText>playful too</GradientText></h2>
      </AnimatedContent>

      <div className="play-stage" ref={stageRef}>
        <span className="fz-orb o1" aria-hidden="true" />
        <span className="fz-orb o2" aria-hidden="true" />
        <span className="fz-orb o3" aria-hidden="true" />

        <div className="play-bento">
          {/* The game — tall left column */}
          <AnimatedContent className="bento-game">
            <ClickChallenge stageRef={stageRef} colors={confettiColors} />
          </AnimatedContent>

          {/* Dice chart */}
          <AnimatedContent className="bento-dice" delay={0.1}>
            <div className="play-card">
              <div className="pc-head">
                <span className={`pc-icon ic-amber${rolling ? ' dice-rolling' : ''}`} aria-hidden="true">🎲</span>
                <div>
                  <h3>Random Dashboard Roller</h3>
                  <p className="pc-sub">Real dashboards have real numbers. This one has vibes.</p>
                </div>
              </div>
              <div className="dice-chart" role="img" aria-label={`Random bar chart. Total ${total}. Values: ${bars.map((v, i) => `${DAYS[i]} ${v}`).join(', ')}`}>
                {bars.map((v, i) => (
                  <div key={DAYS[i]} className="dice-col">
                    <span className="dice-val">{v}</span>
                    <div className={`dice-bar${v === maxBar ? ' max' : ''}`} style={{ height: `${v}%`, transitionDelay: `${i * 70}ms` }} />
                    <span>{DAYS[i]}</span>
                  </div>
                ))}
              </div>
              <div className="dice-total">
                Weekly total: <strong key={total} className="dice-total-pop">{total}</strong> {total > 300 ? '— certified big week 📈' : '— mid week, honestly 😐'}
              </div>
              <div className="pc-actions">
                <button type="button" className="btn btn-ghost" onClick={roll}>
                  🎲 Roll the numbers
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => burstConfetti(stageRef.current, confettiColors)}
                >
                  🎉 Confetti cannon
                </button>
              </div>
            </div>
          </AnimatedContent>

          {/* Fun facts */}
          <AnimatedContent className="bento-fact" delay={0.05}>
            <div className="play-card fact-card-v2">
              <div className="pc-head">
                <span className="pc-icon ic-pink" aria-hidden="true">🤓</span>
                <div>
                  <h3>Data Fun Facts</h3>
                  <p className="pc-sub">Peer-reviewed by nobody. Delivered with confidence.</p>
                </div>
                <span className="fact-count">
                  FACT {String(factIdx + 1).padStart(2, '0')}/{String(FUN_FACTS.length).padStart(2, '0')}
                </span>
              </div>
              <span className="fact-quote" aria-hidden="true">“</span>
              <div className="fact-stage">
                <p key={factIdx} className="fact-text fact-flip">{FUN_FACTS[factIdx]}</p>
              </div>
              <div className="pc-actions">
                <button type="button" className="btn btn-ghost" onClick={nextFact}>
                  🎰 Another one!
                </button>
              </div>
            </div>
          </AnimatedContent>

          {/* Theme switcher — full width */}
          <AnimatedContent className="bento-theme" delay={0.15}>
            <div className="play-card theme-card-v2">
              <div className="pc-head">
                <span className="pc-icon ic-mint" aria-hidden="true">🎨</span>
                <div>
                  <h3>One-Click Theme Party</h3>
                  <p className="pc-sub">Re-skins the entire site instantly. Yes, even the buttons. Especially the buttons.</p>
                </div>
              </div>
              <div className="theme-v2">
                <div className="theme-preview" aria-hidden="true">
                  <div className="tp-bar">
                    <span className="tp-dot" style={{ background: '#ff5f57' }} />
                    <span className="tp-dot" style={{ background: '#febc2e' }} />
                    <span className="tp-dot" style={{ background: '#28c840' }} />
                  </div>
                  <div className="tp-line" />
                  <div className="tp-line short" />
                  <div className="tp-btn" />
                </div>
                <div className="theme-right">
                  <div className="swatches">
                    {THEMES.map((t, i) => (
                      <div key={t.name} className="sw-wrap">
                        <button
                          type="button"
                          className={`swatch sw-lg${i === themeIdx ? ' active' : ''}`}
                          style={{ background: t.css }}
                          onClick={() => applyTheme(i)}
                          aria-label={`Switch theme to ${t.name}`}
                          aria-pressed={i === themeIdx}
                        >
                          {t.emoji}
                        </button>
                        <small>{t.short}</small>
                      </div>
                    ))}
                  </div>
                  <div className="theme-name">Now vibing: <strong>{theme.name}</strong></div>
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
