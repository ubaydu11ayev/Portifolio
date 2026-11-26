import React, { useState, useEffect } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { dashboardData } from '../data/dashboard';
import { useLanguage } from '../context/LanguageContext';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { Clock, MapPin, Activity, Zap, Cpu, Compass } from 'lucide-react';

export const DashboardSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const [liveTime, setLiveTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLiveTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Tashkent',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="dashboard" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.dashboard.index}
          title={t.dashboard.title}
          subtitle={t.dashboard.subtitle}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {/* Status Card */}
          <Reveal delay={0.05}>
            <TiltCard
              style={{
                padding: '1.75rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <Activity size={20} color="var(--gold)" />
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#10B981' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981', boxShadow: '0 0 10px #10B981' }} />
                  {t.dashboard.online}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '4px' }}>
                {t.dashboard.status}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--text)' }}>
                {lang === 'uz' ? dashboardData.status.labelUz : dashboardData.status.label}
              </div>
            </TiltCard>
          </Reveal>

          {/* Local Time Card */}
          <Reveal delay={0.1}>
            <TiltCard
              style={{
                padding: '1.75rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <Clock size={20} color="var(--gold)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--gold-soft)' }}>
                  UTC+5
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '4px' }}>
                {t.dashboard.localTime}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--gold)' }}>
                {liveTime || '10:30:00'}
              </div>
            </TiltCard>
          </Reveal>

          {/* Focus Card */}
          <Reveal delay={0.15}>
            <TiltCard
              style={{
                padding: '1.75rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <Zap size={20} color="var(--gold)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                  {t.dashboard.current}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '4px' }}>
                {t.dashboard.focus}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--text)' }}>
                {lang === 'uz' ? dashboardData.focusUz : dashboardData.focus}
              </div>
            </TiltCard>
          </Reveal>

          {/* Learning Card */}
          <Reveal delay={0.2}>
            <TiltCard
              style={{
                padding: '1.75rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <Cpu size={20} color="var(--gold)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--gold-soft)' }}>
                  {t.dashboard.nextGen}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '4px' }}>
                {t.dashboard.learning}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--text)' }}>
                {lang === 'uz' ? dashboardData.learningUz : dashboardData.learning}
              </div>
            </TiltCard>
          </Reveal>

          {/* Location Card */}
          <Reveal delay={0.25}>
            <TiltCard
              style={{
                padding: '1.75rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <MapPin size={20} color="var(--gold)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                  {t.dashboard.base}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '4px' }}>
                {t.dashboard.location}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--text)' }}>
                {lang === 'uz' ? dashboardData.locationUz : dashboardData.location}
              </div>
            </TiltCard>
          </Reveal>

          {/* Response Time Card */}
          <Reveal delay={0.3}>
            <TiltCard
              style={{
                padding: '1.75rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <Compass size={20} color="var(--gold)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#10B981' }}>
                  {t.dashboard.fast}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '4px' }}>
                {t.dashboard.responseTime}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--gold)' }}>
                {lang === 'uz' ? dashboardData.responseTimeUz : dashboardData.responseTime}
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
