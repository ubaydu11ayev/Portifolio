import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Circle, Copy } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../context/LanguageContext';
import { useAudio } from '../hooks/useAudio';
import { useToast } from '../context/ToastContext';
import { siteConfig } from '../data/site';
import { useTheme } from '../hooks/useTheme';

interface HistoryEntry {
  command: string;
  output: React.ReactNode;
}

const AUTO_TYPING_SEQUENCE = [
  "initializing nodir.dev...",
  "loading skills...",
  "loading projects...",
  "loading creativity...",
  "system ready ✓"
];

export const TerminalSection: React.FC = () => {
  const { t } = useLanguage();
  const { playTick } = useAudio();
  const { addToast } = useToast();
  const { toggleTheme } = useTheme();
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const [inputVal, setInputVal] = useState('');
  const [autoIndex, setAutoIndex] = useState(0);
  const [autoDone, setAutoDone] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandList, setCommandList] = useState<string[]>([]);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);

  // Auto-typing sequence when scrolled into view
  useEffect(() => {
    if (!isInView || autoDone) return undefined;

    if (autoIndex < AUTO_TYPING_SEQUENCE.length) {
      const timeout = setTimeout(() => {
        const text = AUTO_TYPING_SEQUENCE[autoIndex];
        setHistory((prev) => [
          ...prev,
          { command: '', output: <span style={{ color: autoIndex === 4 ? 'var(--gold)' : 'var(--text-muted)' }}>{text}</span> },
        ]);
        setAutoIndex((prev) => prev + 1);
      }, 300);
      return () => clearTimeout(timeout);
    } else {
      setAutoDone(true);
      setHistory((prev) => [
        ...prev,
        {
          command: '',
          output: (
            <span style={{ color: 'var(--gold-soft)' }}>
              Terminal active. Type <strong style={{ color: 'var(--gold)' }}>'help'</strong> for commands.
            </span>
          ),
        },
      ]);
      return undefined;
    }
  }, [isInView, autoIndex, autoDone]);

  // Auto scroll terminal to bottom
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    playTick(1000);
    setCommandList((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    let output: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
        output = (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: 'var(--text-muted)' }}>
            <div>Available Commands:</div>
            <div><strong style={{ color: 'var(--gold)' }}>about</strong> - Print summary bio</div>
            <div><strong style={{ color: 'var(--gold)' }}>skills</strong> - List technical skill highlights</div>
            <div><strong style={{ color: 'var(--gold)' }}>projects</strong> - View featured projects</div>
            <div><strong style={{ color: 'var(--gold)' }}>contact</strong> - Get contact information</div>
            <div><strong style={{ color: 'var(--gold)' }}>github</strong> - Open GitHub profile</div>
            <div><strong style={{ color: 'var(--gold)' }}>theme</strong> - Toggle Dark / Light theme</div>
            <div><strong style={{ color: 'var(--gold)' }}>clear</strong> - Clear terminal window</div>
            <div><strong style={{ color: 'var(--gold)' }}>sudo hire-nodir</strong> - Secret easter egg</div>
          </div>
        );
        break;

      case 'about':
        output = <div style={{ color: 'var(--text)' }}>{siteConfig.bioShort}</div>;
        break;

      case 'skills':
        output = (
          <div style={{ color: 'var(--gold-soft)' }}>
            HTML5/CSS3 (90%) | JavaScript (90%) | React 18 (85%) | TypeScript (80%) | AI & LLM Tools (85%)
          </div>
        );
        break;

      case 'projects':
        output = (
          <div style={{ color: 'var(--text)' }}>
            AI Study Hub, CyberPulse Gaming, Apex Dev Dashboard, Aura Luxury Store, NeuralCraft AI Studio, Obsidian Identity.
          </div>
        );
        break;

      case 'contact':
        output = (
          <div style={{ color: 'var(--gold)' }}>
            Phone: {siteConfig.phone} | Email: {siteConfig.email} | Telegram: {siteConfig.socials.telegram.handle}
          </div>
        );
        break;

      case 'github':
        output = <div style={{ color: 'var(--gold)' }}>Opening https://github.com/{siteConfig.github.username}...</div>;
        window.open(siteConfig.github.url, '_blank');
        break;

      case 'theme':
        toggleTheme();
        output = <div style={{ color: 'var(--gold)' }}>Theme toggled successfully!</div>;
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'sudo hire-nodir':
      case 'hire-nodir':
        output = (
          <div style={{ color: '#10B981', fontWeight: 600 }}>
            ACCESS GRANTED 🎉 Excellent choice! Direct message line: {siteConfig.phone} | Telegram: {siteConfig.socials.telegram.handle}
          </div>
        );
        addToast('Sudo Hire-Nodir Triggered! 🎉', 'gold');
        break;

      default:
        output = <div style={{ color: '#EF4444' }}>Command not found: '{trimmed}'. Type 'help' for options.</div>;
    }

    setHistory((prev) => [...prev, { command: cmdStr, output }]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandList.length === 0) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx < commandList.length) {
        setHistoryIndex(nextIdx);
        setInputVal(commandList[commandList.length - 1 - nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(commandList[commandList.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <section id="terminal" ref={ref} style={{ padding: '4rem 0' }}>
      <div className="container">
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            backgroundColor: 'var(--surface)',
            boxShadow: 'var(--shadow-card)',
            overflow: 'hidden',
          }}
        >
          {/* Terminal Window Bar */}
          <div
            style={{
              padding: '12px 18px',
              backgroundColor: 'var(--surface-2)',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Circle size={12} fill="#EF4444" color="#EF4444" />
              <Circle size={12} fill="#F59E0B" color="#F59E0B" />
              <Circle size={12} fill="#10B981" color="#10B981" />
            </div>

            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <TerminalIcon size={14} color="var(--gold)" />
              <span>{t.terminal.title}</span>
            </div>

            <button
              onClick={() => {
                playTick(900);
                const text = history.map((h) => (h.command ? `$ ${h.command}` : '')).filter(Boolean).join('\n');
                navigator.clipboard.writeText(text || 'nodir.dev terminal');
                addToast('Terminal history copied!', 'info');
              }}
              title="Copy terminal output"
              style={{ color: 'var(--text-dim)' }}
            >
              <Copy size={14} />
            </button>
          </div>

          {/* Terminal Body */}
          <div
            ref={terminalBodyRef}
            onClick={() => inputRef.current?.focus()}
            style={{
              padding: '1.5rem',
              minHeight: '260px',
              maxHeight: '360px',
              overflowY: 'auto',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              lineHeight: 1.6,
              cursor: 'text',
            }}
          >
            {history.map((item, idx) => (
              <div key={idx} style={{ marginBottom: '8px' }}>
                {item.command && (
                  <div style={{ display: 'flex', gap: '8px', color: 'var(--gold)' }}>
                    <span>nodir@dev:~$</span>
                    <span style={{ color: 'var(--text)' }}>{item.command}</span>
                  </div>
                )}
                {item.output && <div style={{ marginTop: '2px' }}>{item.output}</div>}
              </div>
            ))}

            {/* Interactive Prompt line */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
              <span style={{ color: 'var(--gold)', fontWeight: 600 }}>nodir@dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={!autoDone}
                placeholder={autoDone ? "type a command..." : "initializing..."}
                style={{
                  flex: 1,
                  backgroundColor: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                }}
              />
              <span className="animate-blink" style={{ color: 'var(--gold)', fontWeight: 700 }}>
                ▌
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
