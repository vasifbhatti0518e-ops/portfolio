import ShinyText from '../reactbits/ShinyText';

// Results marquee (HorizonX testimonial-loop pattern, adapted):
// instead of fake quotes, a slowly looping strip of proof-point
// cards from the portfolio's own numbers. Pause on hover.
const RESULTS = [
  { emoji: '📺', value: '320 hrs', label: 'top-genre watch time analysed' },
  { emoji: '📊', value: '25+', label: 'dashboards & reports built' },
  { emoji: '⏱️', value: '40%', label: 'average reporting time saved' },
  { emoji: '🚀', value: '15+', label: 'analysis projects delivered' },
  { emoji: '🎓', value: '360°', label: 'event analytics coverage' },
  { emoji: '⚡', value: '0.42s', label: 'for a 6-row SQL flex (see Lab)' },
  { emoji: '🧹', value: '400k', label: 'messy rows tamed in one pipeline' },
];

export default function ResultsMarquee() {
  return (
    <section className="section results-sec" aria-label="Results and proof points">
      <div className="section-heading">
        <ShinyText text="RECEIPTS" className="eyebrow" />
        <h2>Numbers with <span className="hs-grad">receipts</span></h2>
      </div>

      <div className="results-window">
        <div className="results-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="results-group" aria-hidden={copy === 1}>
              {RESULTS.map((r) => (
                <div key={r.label} className="result-card">
                  <span className="rc-emoji" aria-hidden="true">{r.emoji}</span>
                  <span className="rc-value">{r.value}</span>
                  <span className="rc-label">{r.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
