import { useState } from 'react';
import ShinyText from '../reactbits/ShinyText';
import GradientText from '../reactbits/GradientText';
import AnimatedContent from '../reactbits/AnimatedContent';
import { faqs } from '../../data';

// FAQ accordion (HorizonX-style "Questions, answered"):
// one answer open at a time, smooth grid-rows height animation,
// rotating chevron. Edit Q&As in src/data.js.
export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section" aria-label="Frequently asked questions">
      <AnimatedContent className="section-heading">
        <ShinyText text="QUESTIONS, ANSWERED" className="eyebrow" />
        <h2>Before you <GradientText>ask</GradientText></h2>
      </AnimatedContent>

      <div className="faq-wrap">
        {faqs.map((f, i) => (
          <AnimatedContent key={f.q} delay={i * 0.06}>
            <div className={`faq-item${open === i ? ' open' : ''}`}>
              <button
                type="button"
                className="faq-q"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span>{f.q}</span>
                <span className="faq-chev" aria-hidden="true">⌄</span>
              </button>
              <div className="faq-a">
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
