import { useState } from 'react';
import ShinyText from '../reactbits/ShinyText';
import GradientText from '../reactbits/GradientText';
import AnimatedContent from '../reactbits/AnimatedContent';
import TiltCard from './TiltCard';

// Dashboard Library (HorizonX Library / Most Visited pattern):
// cover-led cards with category + tools meta, filterable by tool.
// ← Edit items here (or move to data.js when the list grows).
const FILTERS = [
  { k: 'all', label: 'All' },
  { k: 'bi', label: 'Power BI / Tableau' },
  { k: 'sql', label: 'SQL' },
  { k: 'python', label: 'Python' },
  { k: 'excel', label: 'Excel / Sheets' },
];

const ITEMS = [
  {
    emoji: '📺', title: 'Amazon Prime Watch-Time Dashboard', tools: ['Power BI', 'Excel'],
    cats: ['bi', 'excel'], metric: '320 hrs top genre', flagship: true,
    css: 'linear-gradient(150deg,#5227ff,#8b5cf6)', bars: [95, 80, 64, 48, 36, 28],
  },
  {
    emoji: '🎓', title: 'College Event Analytics', tools: ['Google Sheets', 'Reporting'],
    cats: ['excel'], metric: '360° coverage',
    css: 'linear-gradient(150deg,#9d174d,#f472b6)', bars: [40, 65, 80, 58, 90, 70],
  },
  {
    emoji: '💰', title: 'Sales KPI Pack', tools: ['SQL', 'Power BI'],
    cats: ['sql', 'bi'], metric: '40% faster reporting',
    css: 'linear-gradient(150deg,#1d4ed8,#38bdf8)', bars: [55, 62, 58, 74, 85, 92],
  },
  {
    emoji: '🔍', title: 'Churn Pattern Explorer', tools: ['Python', 'SQL'],
    cats: ['python', 'sql'], metric: 'cohorts mapped',
    css: 'linear-gradient(150deg,#0f766e,#2dd4bf)', bars: [82, 70, 58, 64, 45, 38],
  },
  {
    emoji: '📦', title: 'Inventory Forecast Model', tools: ['Excel', 'Python'],
    cats: ['excel', 'python'], metric: 'forecast ready',
    css: 'linear-gradient(150deg,#b45309,#f59e0b)', bars: [35, 48, 52, 66, 61, 78],
  },
  {
    emoji: '🧭', title: 'Executive KPI Board', tools: ['Tableau', 'SQL'],
    cats: ['bi', 'sql'], metric: '10-second read',
    css: 'linear-gradient(150deg,#6d28d9,#e879f9)', bars: [70, 74, 69, 82, 88, 95],
  },
];

export default function LibraryGrid() {
  const [filter, setFilter] = useState('all');
  const visible = ITEMS.filter((it) => filter === 'all' || it.cats.includes(filter));

  return (
    <section id="library" className="section" aria-label="Dashboard library">
      <AnimatedContent className="section-heading">
        <ShinyText text="THE LIBRARY" className="eyebrow" />
        <h2>Dashboards on the <GradientText>shelf</GradientText></h2>
      </AnimatedContent>

      <div className="lib-filters" role="group" aria-label="Filter dashboards by tool">
        {FILTERS.map((f) => (
          <button
            key={f.k}
            type="button"
            className={`lib-chip${filter === f.k ? ' active' : ''}`}
            onClick={() => setFilter(f.k)}
            aria-pressed={filter === f.k}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="lib-grid" key={filter}>
        {visible.map((it, i) => (
          <AnimatedContent key={it.title} delay={i * 0.07}>
            <TiltCard className="tilt-fill">
            <article className="lib-card">
              <div className="lib-cover" style={{ background: it.css }}>
                {it.flagship && <span className="lib-badge">★ Flagship</span>}
                <span className="lib-cover-emoji" aria-hidden="true">{it.emoji}</span>
                <div className="lib-bars" aria-hidden="true">
                  {it.bars.map((h, j) => (
                    <span key={j} className="lib-bar" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="lib-meta">
                <h3>{it.title}</h3>
                <p>{it.tools.join(' · ')}</p>
                <div className="lib-foot">
                  <span className="lib-metric">{it.metric}</span>
                  <a className="lib-open" href="#contact">Build me one →</a>
                </div>
              </div>
            </article>
            </TiltCard>
          </AnimatedContent>
        ))}
      </div>
      <p className="lib-note">Sample dashboards modelled on real project patterns — swap in your screenshots anytime.</p>
    </section>
  );
}
