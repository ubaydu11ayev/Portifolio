import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Hash, Sun, Moon, Phone, Send, X } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../context/ToastContext';
import { useAudio } from '../hooks/useAudio';
import { siteConfig } from '../data/site';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const { t, lang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const { playTick } = useAudio();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(siteConfig.phoneRaw);
    addToast(lang === 'uz' ? 'Telefon raqami nusxalandi! 📞' : 'Phone copied to clipboard! 📞', 'gold');
    onClose();
  };

  const openUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const jumpPrefix = t.cmdPalette.jumpTo;

  const commands: CommandItem[] = [
    { id: 'sec-hero', label: `${jumpPrefix}: ${t.nav.home}`, category: t.cmdPalette.sectionsCategory, icon: <Hash size={16} />, action: () => scrollToSection('hero') },
    { id: 'sec-about', label: `${jumpPrefix}: ${t.nav.about}`, category: t.cmdPalette.sectionsCategory, icon: <Hash size={16} />, action: () => scrollToSection('about') },
    { id: 'sec-skills', label: `${jumpPrefix}: ${t.nav.skills}`, category: t.cmdPalette.sectionsCategory, icon: <Hash size={16} />, action: () => scrollToSection('skills') },
    { id: 'sec-projects', label: `${jumpPrefix}: ${t.nav.projects}`, category: t.cmdPalette.sectionsCategory, icon: <Hash size={16} />, action: () => scrollToSection('projects') },
    { id: 'sec-journey', label: `${jumpPrefix}: ${t.nav.journey}`, category: t.cmdPalette.sectionsCategory, icon: <Hash size={16} />, action: () => scrollToSection('journey') },
    { id: 'sec-contact', label: `${jumpPrefix}: ${t.nav.contact}`, category: t.cmdPalette.sectionsCategory, icon: <Hash size={16} />, action: () => scrollToSection('contact') },

    { id: 'act-theme', label: `${t.cmdPalette.toggleThemeLabel} (${theme})`, category: t.cmdPalette.actionsCategory, icon: theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />, action: () => { toggleTheme(); onClose(); } },
    { id: 'act-phone', label: `${t.cmdPalette.copyPhoneLabel} (${siteConfig.phone})`, category: t.cmdPalette.actionsCategory, icon: <Phone size={16} />, action: copyPhone },
    { id: 'act-telegram', label: `${t.cmdPalette.openTelegramLabel} (${siteConfig.socials.telegram.handle})`, category: t.cmdPalette.socialsCategory, icon: <Send size={16} />, action: () => openUrl(siteConfig.socials.telegram.url) },
    { id: 'act-github', label: `${t.cmdPalette.openGithubLabel}`, category: t.cmdPalette.socialsCategory, icon: <GithubIcon size={16} />, action: () => openUrl(siteConfig.github.url) },
  ];

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      playTick(700);
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      playTick(700);
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        playTick(1000);
        filtered[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: '10vh',
            paddingLeft: '1rem',
            paddingRight: '1rem',
          }}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            style={{
              width: '100%',
              maxWidth: '600px',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-card)',
              overflow: 'hidden',
            }}
          >
            {/* Input Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '16px 20px',
                borderBottom: '1px solid var(--border)',
                gap: '12px',
              }}
            >
              <Search size={20} color="var(--gold)" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.cmdPalette.placeholder}
                style={{
                  width: '100%',
                  backgroundColor: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '1rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text)',
                }}
              />
              <button onClick={onClose} aria-label="Close command palette" style={{ color: 'var(--text-dim)' }}>
                <X size={18} />
              </button>
            </div>

            {/* Command List */}
            <div style={{ maxHeight: '350px', overflowY: 'auto', padding: '8px' }}>
              {filtered.length === 0 ? (
                <div
                  style={{
                    padding: '24px',
                    textAlign: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    color: 'var(--text-dim)',
                  }}
                >
                  No matching commands found.
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={() => {
                        playTick(1000);
                        cmd.action();
                      }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: isSelected ? 'var(--gold-glow)' : 'transparent',
                        borderLeft: isSelected ? '3px solid var(--gold)' : '3px solid transparent',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ color: isSelected ? 'var(--gold)' : 'var(--text-muted)' }}>{cmd.icon}</span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.88rem',
                            color: isSelected ? 'var(--gold)' : 'var(--text)',
                            fontWeight: isSelected ? 600 : 400,
                          }}
                        >
                          {cmd.label}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-dim)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {cmd.category}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div
              style={{
                padding: '10px 20px',
                borderTop: '1px solid var(--border)',
                backgroundColor: 'var(--surface-2)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--text-dim)',
                textAlign: 'center',
              }}
            >
              {t.cmdPalette.hint}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
