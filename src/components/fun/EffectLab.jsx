import { useEffect, useRef, useState } from 'react';
import ShinyText from '../reactbits/ShinyText';
import GradientText from '../reactbits/GradientText';
import AnimatedContent from '../reactbits/AnimatedContent';

// Effect Lab (HorizonX Tools pattern): little browser-configurable
// components with live dials. Poke the sliders, watch them react.
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

function Slider({ label, value, display, min, max, step = 1, onChange }) {
  return (
    <label className="lab-slider">
      <span className="lab-slider-row"><span>{label}</span><b>{display}</b></span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
    </label>
  );
}

function WaveTool() {
  const canvasRef = useRef(null);
  const ampRef = useRef(18);
  const speedRef = useRef(1);
  const visibleRef = useRef(true);
  const [amp, setAmp] = useState(18);
  const [speed, setSpeed] = useState(1);

  // Pause when scrolled off-screen
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const io = new IntersectionObserver(
      ([e]) => { visibleRef.current = e.isIntersecting; },
      { threshold: 0.05 }
    );
    io.observe(canvas);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let t = 0;
    const H = 160;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const colors = ['#8b5cf6', '#19d3a2', '#f472b6'];
    const loop = () => {
      if (!visibleRef.current) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const w = canvas.clientWidth;
      ctx.clearRect(0, 0, w, H);
      t += 0.02 * speedRef.current;
      colors.forEach((c, i) => {
        ctx.beginPath();
        ctx.strokeStyle = c;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 7;
        for (let x = 0; x <= w; x += 4) {
          const y = H / 2
            + Math.sin(x * 0.02 + t * (1 + i * 0.35) + i * 1.7) * ampRef.current * (0.65 + i * 0.18)
            + Math.sin(x * 0.005 - t * 0.7) * 6;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke(); // soft halo pass
        ctx.globalAlpha = 1;
        ctx.lineWidth = 2.4;
        ctx.stroke(); // crisp core pass
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <div className="lab-card">
      <div className="lab-stage">
        <canvas ref={canvasRef} className="wave-canvas" aria-hidden="true" />
      </div>
      <h3>〰️ Wave Machine</h3>
      <p>Three glow-lines doing suspiciously smooth cardio.</p>
      <Slider label="Amplitude" value={amp} display={`${amp}px`} min={2} max={44}
        onChange={(v) => { setAmp(v); ampRef.current = v; }} />
      <Slider label="Speed" value={speed} display={`${speed.toFixed(1)}×`} min={0} max={3} step={0.1}
        onChange={(v) => { setSpeed(v); speedRef.current = v; }} />
    </div>
  );
}

export default function EffectLab() {
  const [hue, setHue] = useState(0);
  const [orbSize, setOrbSize] = useState(132);
  const [glow, setGlow] = useState(48);
  const [grainOpacity, setGrainOpacity] = useState(0.35);
  const [grainSize, setGrainSize] = useState(160);

  return (
    <section id="tools" className="section" aria-label="Interactive effect lab">
      <AnimatedContent className="section-heading">
        <ShinyText text="EFFECT LAB" className="eyebrow" />
        <h2>Tools you can <GradientText>poke</GradientText></h2>
      </AnimatedContent>

      <div className="lab-grid">
        <AnimatedContent delay={0}>
          <div className="lab-card">
            <div className="lab-stage orb-stage">
              <div
                className="lab-orb"
                style={{
                  width: orbSize,
                  height: orbSize,
                  filter: `hue-rotate(${hue}deg)`,
                  boxShadow: `0 0 ${glow}px rgba(139,92,246,.55)`,
                }}
                aria-hidden="true"
              />
            </div>
            <h3>🔮 Orb Configurator</h3>
            <p>One orb, infinite personalities. Hue it, size it, glow it.</p>
            <Slider label="Hue" value={hue} display={`${hue}°`} min={0} max={360} onChange={setHue} />
            <Slider label="Size" value={orbSize} display={`${orbSize}px`} min={70} max={190} onChange={setOrbSize} />
            <Slider label="Glow" value={glow} display={`${glow}px`} min={0} max={90} onChange={setGlow} />
          </div>
        </AnimatedContent>

        <AnimatedContent delay={0.1}>
          <WaveToolWrapper />
        </AnimatedContent>

        <AnimatedContent delay={0.18}>
          <div className="lab-card">
            <div className="lab-stage grain-stage">
              <div className="grain-panel" style={{ backgroundImage: NOISE, backgroundSize: grainSize, opacity: grainOpacity }} aria-hidden="true" />
              <span className="grain-word" aria-hidden="true">GRAIN</span>
            </div>
            <h3>📺 Grain-o-Meter</h3>
            <p>Film grain: the secret ingredient of every &quot;premium&quot; screenshot.</p>
            <Slider label="Strength" value={grainOpacity} display={`${Math.round(grainOpacity * 100)}%`} min={0} max={0.8} step={0.05} onChange={setGrainOpacity} />
            <Slider label="Tile size" value={grainSize} display={`${grainSize}px`} min={80} max={280} step={10} onChange={setGrainSize} />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}

// WaveTool needs its own <div className="lab-card"> in WaveTool above;
// this wrapper exists only to keep AnimatedContent children uniform.
function WaveToolWrapper() {
  return <WaveTool />;
}
