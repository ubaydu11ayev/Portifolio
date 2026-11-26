import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { useAudio } from '../hooks/useAudio';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../components/Reveal';
import { Phone, Send, Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { GithubIcon, InstagramIcon } from '../components/SocialIcons';

export const ContactSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const { addToast } = useToast();
  const { playTick } = useAudio();

  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');

  const copyPhone = () => {
    playTick(1100);
    navigator.clipboard.writeText(siteConfig.phoneRaw);
    setCopiedPhone(true);
    addToast((lang === 'uz' ? 'Telefon raqam nusxalandi: ' : 'Phone number copied: ') + siteConfig.phone, 'gold');
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) {
      addToast(lang === 'uz' ? 'Iltimos, barcha maydonlarni to\'ldiring!' : 'Please fill out all fields first!', 'info');
      return;
    }
    playTick(1200);
    const subject = encodeURIComponent(`Portfolio Contact from ${formName}`);
    const body = encodeURIComponent(`Name: ${formName}\nEmail: ${formEmail}\n\nMessage:\n${formMessage}`);
    window.open(`mailto:${siteConfig.email}?subject=${subject}&body=${body}`, '_blank');
    addToast(lang === 'uz' ? 'Pochta dasturi ochilmoqda...' : 'Opening mail client...', 'gold');
  };

  return (
    <section id="contact" style={{ padding: '6rem 0 2rem' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.contact.index}
          title={t.contact.heading}
          subtitle={t.contact.subheading}
        />

        {/* Giant CTA Banner */}
        <Reveal delay={0.1}>
          <div
            style={{
              padding: '2.5rem 1.5rem',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border-hover)',
              boxShadow: 'var(--neo-shadow-gold)',
              textAlign: 'center',
              marginBottom: '2.5rem',
              background: 'radial-gradient(ellipse at top, rgba(201,162,75,0.08) 0%, var(--surface) 65%)',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                fontWeight: 700,
                color: 'var(--text)',
                marginBottom: '1rem',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              {lang === 'uz' ? (
                <>Kelajak loyihangizni birgalikda <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>barpo etamiz</span>.</>
              ) : (
                <>Let's build something <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>extraordinary</span>.</>
              )}
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.1rem',
                color: 'var(--text-muted)',
                maxWidth: '600px',
                margin: '0 auto 2.5rem',
              }}
            >
              {t.contact.ctaSub}
            </p>

            <MagneticButton
              onClick={() => window.open(siteConfig.socials.telegram.url, '_blank')}
              data-cursor="START"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '16px 36px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--gold)',
                color: '#050505',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '1px',
                boxShadow: 'var(--shadow-gold)',
              }}
            >
              <span>{t.contact.btnStart}</span>
              <ArrowUpRight size={18} />
            </MagneticButton>
          </div>
        </Reveal>

        {/* Contact Grid: Direct Links + Mini Mail Form */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
          }}
        >
          {/* Direct Communication Channels */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '1.5rem' }}>
              {t.contact.directChannels}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Click-to-copy phone */}
              <div
                onClick={copyPhone}
                data-cursor="COPY"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--neo-shadow)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Phone size={20} color="var(--gold)" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                      {t.contact.phoneLabel}
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', color: 'var(--text)', fontWeight: 600 }}>
                      {siteConfig.phone}
                    </div>
                  </div>
                </div>
                {copiedPhone ? <Check size={18} color="#10B981" /> : <Copy size={18} color="var(--gold)" />}
              </div>

              {/* Telegram Deep Link */}
              <a
                href={siteConfig.socials.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="TELEGRAM"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--neo-shadow)',
                  textDecoration: 'none',
                  transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Send size={20} color="var(--gold)" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                      TELEGRAM
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', color: 'var(--text)', fontWeight: 600 }}>
                      {siteConfig.socials.telegram.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} color="var(--gold)" />
              </a>

              {/* Instagram Deep Link */}
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="INSTAGRAM"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--neo-shadow)',
                  textDecoration: 'none',
                  transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <InstagramIcon size={20} color="var(--gold)" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                      INSTAGRAM
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', color: 'var(--text)', fontWeight: 600 }}>
                      {siteConfig.socials.instagram.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} color="var(--gold)" />
              </a>

              {/* GitHub Link */}
              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GITHUB"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--neo-shadow)',
                  textDecoration: 'none',
                  transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <GithubIcon size={20} color="var(--gold)" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                      GITHUB
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', color: 'var(--text)', fontWeight: 600 }}>
                      {siteConfig.github.username}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} color="var(--gold)" />
              </a>
            </div>
          </div>

          {/* Mini Contact Form */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '1.5rem' }}>
              {t.contact.directMessage}
            </h3>

            <form
              onSubmit={handleFormSubmit}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                padding: '2rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--neo-shadow)',
              }}
            >
              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  {t.contact.formName}
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder={lang === 'uz' ? 'masalan, Nodirbek' : 'e.g. Alex Mercer'}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--neo-shadow-inset)',
                    outline: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    color: 'var(--text)',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  {t.contact.formEmail}
                </label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="e.g. alex@company.com"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--neo-shadow-inset)',
                    outline: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    color: 'var(--text)',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  {t.contact.formMessage}
                </label>
                <textarea
                  required
                  rows={4}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder={lang === 'uz' ? 'Loyiha hajmi va maqsadi haqida batafsil...' : 'Tell me about your project scope or vision...'}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--neo-shadow-inset)',
                    outline: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    color: 'var(--text)',
                    resize: 'vertical',
                  }}
                />
              </div>

              <button
                type="submit"
                data-cursor="SEND"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--gold)',
                  color: '#050505',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginTop: '0.5rem',
                  cursor: 'pointer',
                }}
              >
                <Mail size={16} />
                <span>{t.contact.btnSend}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
