import Aurora from './components/reactbits/Aurora';
import BlurText from './components/reactbits/BlurText';
import ShinyText from './components/reactbits/ShinyText';
import CountUp from './components/reactbits/CountUp';
import CircularText from './components/reactbits/CircularText';
import ScrollVelocity from './components/reactbits/ScrollVelocity';
import GradientText from './components/reactbits/GradientText';
import SpotlightCard from './components/reactbits/SpotlightCard';
import PillNav from './components/reactbits/PillNav';
import AnimatedContent from './components/reactbits/AnimatedContent';
import Magnet from './components/reactbits/Magnet';
import ClickSpark from './components/reactbits/ClickSpark';
import ScrollProgress from './components/fun/ScrollProgress';
import BackToTop from './components/fun/BackToTop';
import RotatingText from './components/fun/RotatingText';
import TiltCard from './components/fun/TiltCard';
import FunPlayground from './components/fun/FunPlayground';
import ScrollFloat from './components/fun/ScrollFloat';
import VariableProximity from './components/fun/VariableProximity';
import DecryptedText from './components/fun/DecryptedText';
import Parallax from './components/fun/Parallax';
import CylinderGallery from './components/fun/CylinderGallery';
import Ballpit from './components/fun/Ballpit';
import ScrollStack from './components/fun/ScrollStack';
import ScrollScrubText from './components/fun/ScrollScrubText';
import ScrubReveal from './components/fun/ScrubReveal';
import HorizontalScroll from './components/fun/HorizontalScroll';
import IntroReveal from './components/fun/IntroReveal';
import CursorGlow from './components/fun/CursorGlow';
import SectionDots from './components/fun/SectionDots';
import TourKey from './components/fun/TourKey';
import ZoomWord from './components/fun/ZoomWord';
import SqlTerminal from './components/fun/SqlTerminal';
import ContactForm from './components/fun/ContactForm';
import VelocitySkew from './components/fun/VelocitySkew';
import StickyShowcase from './components/fun/StickyShowcase';
import ResultsMarquee from './components/fun/ResultsMarquee';
import LibraryGrid from './components/fun/LibraryGrid';
import EffectLab from './components/fun/EffectLab';
import Faq from './components/fun/Faq';
import useInView from './hooks/useInView';
import heroCube from './assets/hero.png';
import { profile, stats, strengths, skills, toolsMarquee, projects, experience, sampleChart } from './data';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: '3D Lab', href: '#lab' },
  { label: 'Experience', href: '#experience' },
  { label: 'Fun Zone', href: '#fun' },
];

const ROTATING_ROLES = [
  'SQL Whisperer 🪄',
  'Dashboard Storyteller 📊',
  'Python Automator 🐍',
  'KPI Detective 🔍',
  'Excel Wizard 🧙',
];

function SectionHeading({ eyebrow, title, accent }) {
  return (
    <AnimatedContent className="section-heading">
      <ShinyText text={eyebrow} className="eyebrow" />
      <h2>{title} {accent && <GradientText>{accent}</GradientText>}</h2>
    </AnimatedContent>
  );
}

// Executive-style sample dashboard preview.
// Bars grow when scrolled into view (useInView hook).
function DashboardPreview() {
  const max = Math.max(...sampleChart.bars.map((b) => b.value));
  const [chartRef, chartInView] = useInView(0.4);
  return (
    <div className="dashboard-card" role="img" aria-label={`${sampleChart.title}. Values: ${sampleChart.bars.map((b) => `${b.label} ${b.value}`).join(', ')}`}>
      <div className="dashboard-head">
        <span>{sampleChart.title}</span>
        <span className="dashboard-badge">{sampleChart.badge}</span>
      </div>
      <div className="dashboard-kpis">
        {sampleChart.kpis.map((k) => (
          <div key={k.label}><strong>{k.value}</strong><small>{k.label}</small></div>
        ))}
      </div>
      <div className="chart" ref={chartRef}>
        {sampleChart.bars.map((b) => (
          <div key={b.label} className="chart-col" tabIndex={0} title={`${b.label}: ${b.value} ${sampleChart.unit || ''}`}>
            {b.value === max && chartInView && <span className="chart-peak">{b.value}</span>}
            <div
              className="chart-bar"
              style={{ height: chartInView ? `${(b.value / max) * 100}%` : '0%' }}
            />
            <span className="chart-label">{b.label}</span>
          </div>
        ))}
      </div>
      <p className="dashboard-note">Watch time in {sampleChart.unit} — sample values modelled on the Amazon Prime project. Swap in real numbers in <code>src/data.js</code>.</p>
    </div>
  );
}

export default function App() {
  const [skillsRef, skillsInView] = useInView(0.2);

  return (
    <ClickSpark sparkColor="#8b5cf6">
      <div className="site">
        <ScrollProgress />
        <CursorGlow />
        <div className="grain" aria-hidden="true" />
        <IntroReveal />
        <PillNav logoText={profile.initials} links={NAV} ctaLabel="Hire Me" ctaHref="#contact" />

        {/* ── HERO ─────────────────────────────── */}
        <section id="home" className="hero">
          <Aurora />
          <span className="hero-badge b1" aria-hidden="true">SQL ⚡ 92%</span>
          <span className="hero-badge b2" aria-hidden="true">Power BI 📊</span>
          <span className="hero-badge b3" aria-hidden="true">Python 🐍</span>
          <span className="hero-badge b4" aria-hidden="true">PivotTable 🧙</span>
          <img src={heroCube} alt="" className="hero-cube" aria-hidden="true" />
          <div className="hero-content">
            <AnimatedContent>
              <span className="availability"><span className="dot" />{profile.availability}</span>
            </AnimatedContent>
            <ShinyText text={`${profile.name} · ${profile.role}`} className="hero-eyebrow" />
            <BlurText as="h1" text={profile.headline} className="hero-title" />
            <AnimatedContent delay={0.25}>
              <p className="hero-intro">{profile.intro}</p>
              <p className="rotating-wrap">
                Also a <RotatingText words={ROTATING_ROLES} />
              </p>
            </AnimatedContent>
            <AnimatedContent delay={0.35} className="hero-actions">
              <Magnet padding={20}>
                <a className="btn btn-primary" href="#projects">View My Work →</a>
              </Magnet>
              <Magnet padding={20}>
                <a className="btn btn-ghost" href="#lab">🧪 3D Lab</a>
              </Magnet>
            </AnimatedContent>
            <AnimatedContent delay={0.45} className="stats-bar">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <CountUp end={s.end} suffix={s.suffix} className="stat-num" />
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </AnimatedContent>
          </div>
          <a href="#about" aria-label="Scroll to about section" className="hero-circular">
            <CircularText text="DATA • INSIGHT • IMPACT • " size={124} />
          </a>
        </section>

        <ScrollVelocity texts={toolsMarquee} velocity={42} />

        {/* ── STATEMENT: ScrollFloat + VariableProximity + Parallax ── */}
        <section className="section statement-sec">
          <Parallax speed={0.18} className="statement-bg">
            <span>DATA</span>
          </Parallax>
          <h2 className="statement-title">
            <ScrollFloat text="Messy data in." />{' '}
            <GradientText><ScrollFloat text="Clear decisions out." delay={0.3} /></GradientText>
          </h2>
          <VariableProximity text="VASIF BHATTI" className="statement-name" />
          <ScrollScrubText
            className="statement-scrub"
            text="Every dataset has a story hiding in it. I clean the chaos, query out the truth, and visualize it until the *right decision* makes itself."
          />
          <p className="statement-sub">
            Psst — hover your cursor over the big name. And yes, the giant outlined DATA behind
            is parallaxing at a different speed. Fancy, right?
          </p>
        </section>

        {/* ── ABOUT ─────────────────────────────── */}
        <section id="about" className="section">
          <SectionHeading eyebrow="ABOUT ME" title="Numbers tell stories." accent="I make them heard." />
          <div className="about-grid">
            <AnimatedContent>
              <p className="lead">
                I'm <strong>{profile.name}</strong>, a {profile.role.toLowerCase()} who bridges the gap between raw
                databases and boardroom decisions. My work combines rigorous SQL and Python analysis with
                dashboards designed around one question: <em>“so what do we do next?”</em>
              </p>
              <div className="strength-list">
                {strengths.map((s, i) => (
                  <AnimatedContent key={s.title} delay={i * 0.12}>
                    <SpotlightCard className="strength-card">
                      <span className="strength-icon">{s.icon}</span>
                      <div>
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                      </div>
                    </SpotlightCard>
                  </AnimatedContent>
                ))}
              </div>
            </AnimatedContent>
            <ScrubReveal>
              <DashboardPreview />
            </ScrubReveal>
          </div>
        </section>

        {/* ── SKILLS ─────────────────────────────── */}
        <section id="skills" className="section">
          <SectionHeading eyebrow="SKILLS & TOOLS" title="My analytical" accent="toolkit" />
          <div className="skills-grid" ref={skillsRef}>
            {skills.map((s, i) => (
              <AnimatedContent key={s.name} delay={(i % 3) * 0.1}>
                <TiltCard className="tilt-fill">
                <SpotlightCard className="skill-card">
                  <div className="skill-top">
                    <h3>{s.name}</h3>
                    <span className="skill-level">{s.level}%</span>
                  </div>
                  <p>{s.detail}</p>
                  <div className="skill-bar" role="img" aria-label={`${s.name} proficiency ${s.level} percent`}>
                    <span style={{ width: skillsInView ? `${s.level}%` : '0%' }} />
                  </div>
                </SpotlightCard>
                </TiltCard>
              </AnimatedContent>
            ))}
          </div>
        </section>

        {/* ── ROADMAP: sticky horizontal scroll (Webflow-style) ── */}
        <HorizontalScroll />

        {/* ── ZOOM TYPO: pinned scaling word ── */}
        <ZoomWord />

        {/* ── PROJECTS ─────────────────────────────── */}
        <section id="projects" className="section">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects with" accent="measurable impact" />
          <VelocitySkew>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <AnimatedContent key={p.title} delay={i * 0.12}>
                <TiltCard className="tilt-fill">
                  <SpotlightCard className="project-card">
                    {i === 0 && <span className="flagship-badge">★ Flagship</span>}
                  <div className="project-metric">
                      {typeof p.metric?.value === 'number' ? (
                        <CountUp end={p.metric.value} prefix={p.metric.prefix || ''} suffix={p.metric.suffix || ''} />
                      ) : (
                        <span>{p.metric?.text}</span>
                      )}
                      <span>{p.metricLabel}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <div className="tags">
                      {p.tools.map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </SpotlightCard>
                </TiltCard>
              </AnimatedContent>
            ))}
          </div>
          </VelocitySkew>
        </section>

        {/* ── TOOLKIT: sticky showcase ── */}
        <StickyShowcase />

        {/* ── 3D LAB: CylinderGallery + Ballpit ───────────────── */}
        <section id="lab" className="section lab-section">
          <SectionHeading eyebrow="COMPONENT LAB" title="Interactive" accent="3D playground" />
          <ScrubReveal y={72} scale={0.93} rotate={-1}>
            <CylinderGallery />
          </ScrubReveal>
          <AnimatedContent delay={0.1}>
            <Ballpit />
          </AnimatedContent>
          <AnimatedContent delay={0.1}>
            <SqlTerminal />
          </AnimatedContent>
        </section>

        {/* ── EXPERIENCE: ScrollStack ─────────────────────────────── */}
        <section id="experience" className="section">
          <SectionHeading eyebrow="EXPERIENCE" title="Career" accent="journey" />
          <ScrollStack>
            {experience.map((e, i) => (
              <div key={e.role + e.period} className="stack-card" style={{ '--i': i }}>
                <span className="stack-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="timeline-period">{e.period}</span>
                <h3>{e.role} <span className="timeline-org">· {e.org}</span></h3>
                <p>{e.text}</p>
              </div>
            ))}
          </ScrollStack>
          <p className="stack-hint">Keep scrolling — each card pins and stacks. The ones underneath lean back. Very dramatic. Very demure.</p>
        </section>

        <ScrollVelocity
          className="marquee-reverse"
          texts={['Zero Boring Charts', '100% Fun', 'Click Everything', 'Data Party', 'Good Vibes Only']}
          velocity={58}
        />

        {/* ── FUN ZONE ─────────────────────────────── */}
        {/* ── RECEIPTS → PRICING → FAQ (HorizonX-style) ── */}
        <ResultsMarquee />
        <LibraryGrid />
        <EffectLab />
        <Faq />

        <FunPlayground />

        {/* ── CONTACT ─────────────────────────────── */}
        <section id="contact" className="section contact">
          <Aurora className="contact-aurora" />
          <div className="contact-inner">
            <ShinyText text="LET'S WORK TOGETHER" className="eyebrow" />
            <BlurText as="h2" text="Have data that needs answers?" className="contact-title" />
            <AnimatedContent delay={0.2}>
              <p className="contact-text">
                I'm currently open to Data Analyst roles and freelance engagements. Send a message and I'll
                reply within one business day — usually with questions that make the analysis better.
              </p>
              <div className="contact-actions">
                <Magnet padding={20}>
                  <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                    ✉ <DecryptedText text={profile.email} />
                  </a>
                </Magnet>
              </div>
              <div className="socials">
                {profile.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>
                ))}
              </div>
              <ContactForm />
              <p className="contact-meta">{profile.location}</p>
            </AnimatedContent>
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-cols">
            <div className="footer-brand">
              <span className="footer-logo">{profile.initials}</span>
              <p>{profile.headline}</p>
              <DecryptedText text="Built with React Bits fam + a confetti cannon 🎉" />
            </div>
            <nav className="footer-col" aria-label="Sitemap">
              <h4>Navigate</h4>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#lab">3D Lab</a>
              <a href="#library">Library</a>
              <a href="#tools">Effect Lab</a>
              <a href="#faq">FAQ</a>
            </nav>
            <div className="footer-col">
              <h4>Elsewhere</h4>
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>
              ))}
            </div>
            <div className="footer-col">
              <h4>Say hello</h4>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span className="footer-meta">{profile.location}</span>
              <a href="#contact" className="btn btn-ghost sm-btn">Start a project →</a>
            </div>
          </div>
          <div className="footer-word" aria-hidden="true">VASIF BHATTI</div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {profile.name} — {profile.role}</span>
            <span>{profile.availability}</span>
          </div>
        </footer>

        <SectionDots />
        <TourKey />
        <BackToTop />
      </div>
    </ClickSpark>
  );
}
