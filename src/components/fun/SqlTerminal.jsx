import { useEffect, useRef, useState } from 'react';
import useInView from '../../hooks/useInView';

// A fake SQL shell that types a query live when scrolled into view,
// then "runs" it and reveals the result rows. Replay button included.
const QUERY = `-- flagship project: Prime watch-time by genre
SELECT genre,
       ROUND(SUM(watch_hours)) AS hours
FROM prime_views
WHERE year = 2025
GROUP BY genre
ORDER BY hours DESC;`;

const RESULT = [
  ['genre', 'hours'],
  ['Drama', '320'],
  ['Action', '285'],
  ['Comedy', '260'],
  ['Thriller', '215'],
  ['Sci-Fi', '170'],
  ['Romance', '140'],
];

export default function SqlTerminal() {
  const [ref, inView] = useInView(0.35);
  const [typed, setTyped] = useState(0);
  const [done, setDone] = useState(false);
  const [runId, setRunId] = useState(0);
  const doneTimer = useRef(null);

  useEffect(() => {
    if (!inView) return;
    setTyped(0);
    setDone(false);
    const id = setInterval(() => {
      setTyped((t) => {
        if (t >= QUERY.length) {
          clearInterval(id);
          doneTimer.current = setTimeout(() => setDone(true), 380);
          return t;
        }
        return Math.min(QUERY.length, t + (Math.random() < 0.3 ? 2 : 1));
      });
    }, 14);
    return () => {
      clearInterval(id);
      if (doneTimer.current) clearTimeout(doneTimer.current);
    };
  }, [inView, runId]);

  return (
    <div className="play-card sql-card" ref={ref}>
      <div className="sql-head">
        <span className="tp-dot" style={{ background: '#ff5f57' }} />
        <span className="tp-dot" style={{ background: '#febc2e' }} />
        <span className="tp-dot" style={{ background: '#28c840' }} />
        <span className="sql-title">vasif — SQL shell (definitely a real database*)</span>
      </div>

      <pre className="sql-code" aria-label="SQL query typing animation">
        <span className="sql-prompt">&gt; </span>
        {QUERY.slice(0, typed)}
        {!done && <span className="sql-cursor">▌</span>}
      </pre>

      {done && (
        <div className="sql-result" role="img" aria-label="Query result: Drama 320 hours, Action 285, Comedy 260, Thriller 215, Sci-Fi 170, Romance 140.">
          {RESULT.map(([a, b], i) => (
            <div
              key={a}
              className={`sql-row${i === 0 ? ' sql-row-head' : ''}`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <span>{a}</span>
              <span>{b}</span>
            </div>
          ))}
          <div className="sql-note">-- 6 rows returned in 0.42s · *sample data, real vibes</div>
        </div>
      )}

      <div className="sql-controls">
        <button type="button" className="btn btn-ghost" onClick={() => setRunId((r) => r + 1)}>
          ▶ Run it again
        </button>
        <span className="sql-hint">Yes, this is exactly how fast SQL feels.</span>
      </div>
    </div>
  );
}
