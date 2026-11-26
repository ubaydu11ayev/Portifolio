import React, { useState, useEffect, useRef } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { useAudio } from '../hooks/useAudio';
import { RefreshCw } from 'lucide-react';

export const ExperimentsSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const { playTick } = useAudio();

  // AI Simulator state
  const [aiPrompt, setAiPrompt] = useState('Build obsidian landing page');
  const [aiResult, setAiResult] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // UI Slider state
  const [sliderVal, setSliderVal] = useState(75);

  const simulateAi = () => {
    playTick(1100);
    setAiLoading(true);
    setAiResult('');
    let str = lang === 'uz' 
      ? "✓ Yaratilgan UI Tokenlari: #050505, #C9A24B, Lenis Slayd Faollashtirildi, 100% Lighthouse Bahosi."
      : "✓ Generated UI Tokens: #050505, #C9A24B, Lenis Scroll Activated, 100% Lighthouse Score.";
    let i = 0;
    const interval = setInterval(() => {
      if (i < str.length) {
        setAiResult((prev) => prev + str[i]);
        i++;
      } else {
        clearInterval(interval);
        setAiLoading(false);
      }
    }, 30);
  };

  // Canvas Flow Field Experiment
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = 280);
    let height = (canvas.height = 140);
    let time = 0;

    const render = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.15)';
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = '#C9A24B';
      ctx.lineWidth = 1;

      for (let x = 10; x < width; x += 20) {
        for (let y = 10; y < height; y += 20) {
          const angle = Math.sin(x * 0.02 + time) + Math.cos(y * 0.02 + time);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(angle) * 12, y + Math.sin(angle) * 12);
          ctx.stroke();
        }
      }

      time += 0.03;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  const categories = ['JS', 'CSS', 'AI', 'UI', 'Creative'];
  const tags = ['EXP_01 // CANVAS2D', 'EXP_02 // PURE_CSS', 'EXP_03 // LLM_STREAM', 'EXP_04 // MICRO_INTERACTION', 'EXP_05 // MATH_ART'];

  return (
    <section id="lab" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.lab.index}
          title={t.lab.title}
          subtitle={t.lab.subtitle}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {t.lab.experiments.map((exp, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <TiltCard
                cursorLabel="LAB"
                style={{
                  padding: '1.75rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-card)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '280px',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--gold)',
                        border: '1px solid var(--gold)',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-full)',
                      }}
                    >
                      {categories[idx]}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--text-dim)',
                      }}
                    >
                      {tags[idx]}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--text)', marginBottom: '0.4rem' }}>
                    {exp.title}
                  </h3>

                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                    {exp.desc}
                  </p>
                </div>

                {/* Live Widget Render per experiment */}
                <div
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {idx === 0 && (
                    <div style={{ textAlign: 'center', padding: '1rem' }}>
                      <div className="animate-pulse-glow" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--gold)', margin: '0 auto' }} />
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '8px' }}>
                        {lang === 'uz' ? 'FIZIKA ZARRACHALARI Faol' : 'PHYSICS PARTICLE SPRING Active'}
                      </div>
                    </div>
                  )}

                  {idx === 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70px' }}>
                      <div className="animate-spin-conic" style={{ width: '50px', height: '50px', borderRadius: '50%', border: '3px stroke var(--gold)', boxShadow: '0 0 20px var(--gold)' }} />
                    </div>
                  )}

                  {idx === 2 && (
                    <div>
                      <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                        <input
                          type="text"
                          value={aiPrompt}
                          onChange={(e) => setAiPrompt(e.target.value)}
                          style={{
                            flex: 1,
                            backgroundColor: 'var(--bg)',
                            border: '1px solid var(--border)',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-mono)',
                          }}
                        />
                        <button
                          onClick={simulateAi}
                          style={{
                            padding: '4px 10px',
                            backgroundColor: 'var(--gold)',
                            color: '#050505',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 600,
                          }}
                        >
                          {aiLoading ? <RefreshCw className="animate-spin" size={12} /> : (lang === 'uz' ? 'ISHLATISH' : 'RUN')}
                        </button>
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--gold-soft)', minHeight: '36px' }}>
                        {aiResult || (lang === 'uz' ? 'Simulyatsiyani boshlash uchun ISHLATISH tugmasini bosing...' : 'Press RUN to trigger simulation...')}
                      </div>
                    </div>
                  )}

                  {idx === 3 && (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--gold)', marginBottom: '4px' }}>
                        <span>{lang === 'uz' ? 'OLTIN CHASTOTA' : 'GOLD FREQUENCY'}</span>
                        <span>{sliderVal} Hz</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="200"
                        value={sliderVal}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setSliderVal(val);
                          playTick(val * 5);
                        }}
                        style={{ width: '100%', accentColor: 'var(--gold)', cursor: 'pointer' }}
                      />
                    </div>
                  )}

                  {idx === 4 && (
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <canvas ref={canvasRef} style={{ borderRadius: '4px' }} />
                    </div>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
