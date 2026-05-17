'use client';
import { useEffect, useRef, useState } from 'react';

export default function EntryScene({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0); // 0=loading 1=scramble 2=done
  const [display, setDisplay] = useState('');
  const [visible, setVisible] = useState(true);
  const [loadPct, setLoadPct] = useState(0);
  const target = 'ARAVA HITHESH PREM';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ01';

  useEffect(() => {
    // Loading bar
    let pct = 0;
    const loadInt = setInterval(() => {
      pct += Math.random() * 18 + 4;
      if (pct >= 100) { pct = 100; clearInterval(loadInt); }
      setLoadPct(Math.min(pct, 100));
    }, 60);

    // Start scramble at 900ms
    const t1 = setTimeout(() => {
      setPhase(1);
      let iter = 0;
      const scr = setInterval(() => {
        setDisplay(
          target.split('').map((ch, i) => {
            if (ch === ' ') return ' ';
            if (i < iter) return ch;
            return chars[Math.floor(Math.random() * chars.length)];
          }).join('')
        );
        iter += 0.6;
        if (iter > target.length) { clearInterval(scr); setDisplay(target); setPhase(2); }
      }, 35);
    }, 900);

    // Auto exit at 3.5s
    const t2 = setTimeout(() => exit(), 3500);

    return () => { clearTimeout(t1); clearTimeout(t2); clearInterval(loadInt); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exit = () => {
    setVisible(false);
    setTimeout(onComplete, 600);
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        background: 'radial-gradient(ellipse at 50% 40%, #0f0f1f 0%, #050507 70%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.6s cubic-bezier(0.4,0,0.2,1)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {/* Animated grid lines */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(99,102,241,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.05) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }} />

      {/* Vertical scan line */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, width: '1px',
        background: 'linear-gradient(to bottom, transparent, rgba(34,211,238,0.6), transparent)',
        left: '50%',
        animation: 'hero-line-flow 2s ease-in-out infinite',
      }} />

      {/* Corner decorations */}
      {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
        <div key={i} style={{
          position: 'absolute',
          ...(pos.includes('top-0') ? { top: 32 } : { bottom: 32 }),
          ...(pos.includes('left-0') ? { left: 32 } : { right: 32 }),
          width: 48, height: 48,
          borderTop: pos.includes('top-0') ? '1px solid rgba(99,102,241,0.4)' : 'none',
          borderBottom: pos.includes('bottom-0') ? '1px solid rgba(99,102,241,0.4)' : 'none',
          borderLeft: pos.includes('left-0') ? '1px solid rgba(99,102,241,0.4)' : 'none',
          borderRight: pos.includes('right-0') ? '1px solid rgba(99,102,241,0.4)' : 'none',
        }} />
      ))}

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 2rem' }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '11px',
          letterSpacing: '0.2em', color: 'var(--cyan)',
          marginBottom: '2rem', opacity: phase >= 1 ? 1 : 0,
          transition: 'opacity 0.4s ease 0.2s',
        }}>
          PORTFOLIO.INIT ▸ LOADING ASSETS
        </div>

        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: 'clamp(32px, 6vw, 76px)',
          letterSpacing: '0.1em',
          color: phase === 2 ? '#f1f5f9' : 'var(--cyan)',
          textShadow: phase === 2
            ? '0 0 40px rgba(99,102,241,0.5), 0 0 80px rgba(99,102,241,0.2)'
            : '0 0 24px rgba(34,211,238,0.7), 0 0 48px rgba(34,211,238,0.3)',
          transition: 'color 0.5s ease, text-shadow 0.5s ease',
          minHeight: '1.1em',
        }}>
          {phase === 0
            ? <span style={{ opacity: 0.2 }}>{'▓'.repeat(18)}</span>
            : display || <span style={{ opacity: 0.2 }}>{'▓'.repeat(18)}</span>
          }
          {phase < 2 && <span className="cursor-blink" style={{ color: 'var(--cyan)', marginLeft: 4 }}>|</span>}
        </div>

        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '13px',
          color: 'var(--text-3)', marginTop: '1rem',
          letterSpacing: '0.15em',
          opacity: phase === 2 ? 1 : 0,
          transition: 'opacity 0.5s ease 0.4s',
        }}>
          Full Stack Developer &nbsp;·&nbsp; Cloud Engineer &nbsp;·&nbsp; VIT-AP '26
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        position: 'absolute', bottom: '5rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
        width: '260px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)', letterSpacing: '0.1em' }}>
            LOADING
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--cyan)' }}>
            {Math.round(loadPct)}%
          </span>
        </div>
        <div style={{
          width: '100%', height: '2px',
          background: 'rgba(255,255,255,0.08)', borderRadius: '1px', overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', borderRadius: '1px',
            background: 'linear-gradient(90deg, var(--indigo), var(--cyan))',
            width: `${loadPct}%`, transition: 'width 0.15s ease',
          }} />
        </div>
        <button
          onClick={exit}
          style={{
            fontFamily: 'var(--font-mono)', fontSize: '10px',
            letterSpacing: '0.15em', color: 'var(--text-3)',
            background: 'none', border: 'none', cursor: 'pointer',
            opacity: phase >= 1 ? 0.7 : 0,
            transition: 'opacity 0.3s, color 0.2s',
            marginTop: '4px',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-1)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-3)')}
        >
          SKIP INTRO →
        </button>
      </div>
    </div>
  );
}
