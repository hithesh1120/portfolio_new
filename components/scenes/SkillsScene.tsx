'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '@/lib/data';

const groupMeta = [
  { id: 'frontend', emoji: '🎨', color: '#22d3ee', desc: 'Building responsive, accessible and performant UIs' },
  { id: 'backend',  emoji: '⚙️', color: '#6366f1', desc: 'Server-side logic, APIs, and data management' },
  { id: 'cloud',   emoji: '☁️', color: '#f59e0b', desc: 'Cloud infrastructure, containerization, and DevOps' },
  { id: 'security',emoji: '🔐', color: '#f43f5e', desc: 'Network security, secure coding, and threat analysis' },
  { id: 'cs',      emoji: '🧠', color: '#4ade80', desc: 'Algorithms, data structures, OS, and computer networks' },
];

export default function SkillsScene() {
  const [active, setActive] = useState<string | null>(null);
  const activeDef = groupMeta.find(g => g.id === active);
  const activeSkill = skills.find(s => s.id === active);

  return (
    <section
      id="skills"
      className="scene"
      style={{
        background: 'var(--void)',
        paddingTop: '6rem', paddingBottom: '7rem',
      }}
    >
      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px', pointerEvents: 'none',
      }} />

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <motion.span
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="label label-accent"
          style={{ display: 'block', marginBottom: '1rem' }}
        >
          // 03 — TECH ARSENAL
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="display-lg"
          style={{ marginBottom: '1rem' }}
        >
          Skills &amp; <span className="grad-cyan">Stack</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ color: 'var(--text-3)', fontSize: '14px', marginBottom: '3.5rem' }}
        >
          Select a category to dive deeper
        </motion.p>

        {/* Category tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '2rem' }}>
          {groupMeta.map((g, i) => (
            <motion.button
              key={g.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setActive(active === g.id ? null : g.id)}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '14px',
                padding: '10px 20px', borderRadius: '8px',
                border: `1px solid ${active === g.id ? g.color + '66' : 'var(--border)'}`,
                background: active === g.id ? g.color + '14' : 'rgba(255,255,255,0.02)',
                color: active === g.id ? g.color : 'var(--text-2)',
                cursor: 'none',
                boxShadow: active === g.id ? `0 0 20px ${g.color}22` : 'none',
                transition: 'all 0.25s',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}
            >
              <span>{g.emoji}</span> {skills.find(s => s.id === g.id)?.label}
            </motion.button>
          ))}
        </div>

        {/* Expanded detail or overview grid */}
        <AnimatePresence mode="wait">
          {active && activeDef && activeSkill ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                borderRadius: '16px', padding: '2.5rem',
                background: activeDef.color + '0c',
                border: `1px solid ${activeDef.color}33`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '2.5rem' }}>{activeDef.emoji}</span>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontWeight: 700,
                    fontSize: '24px', color: activeDef.color,
                  }}>
                    {activeSkill.label}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-3)', marginTop: '2px' }}>{activeDef.desc}</p>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {activeSkill.items.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.06 }}
                    style={{
                      padding: '14px 22px', borderRadius: '10px',
                      background: 'rgba(0,0,0,0.35)',
                      border: `1px solid ${activeDef.color}30`,
                      fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '15px',
                      color: 'var(--text-1)',
                      cursor: 'default',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = activeDef!.color + '22';
                      el.style.color = activeDef!.color;
                      el.style.transform = 'translateY(-4px)';
                      el.style.boxShadow = `0 8px 24px ${activeDef!.color}22`;
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = 'rgba(0,0,0,0.35)';
                      el.style.color = 'var(--text-1)';
                      el.style.transform = 'translateY(0)';
                      el.style.boxShadow = 'none';
                    }}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="overview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}
            >
              {skills.map((s, gi) => {
                const meta = groupMeta.find(g => g.id === s.id)!;
                return (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.09 }}
                    onClick={() => setActive(s.id)}
                    className="glass"
                    style={{
                      padding: '1.5rem', cursor: 'none',
                      background: meta.color + '08',
                      border: `1px solid ${meta.color}20`,
                      borderRadius: '12px',
                    }}
                  >
                    <div style={{ fontSize: '1.75rem', marginBottom: '10px' }}>{meta.emoji}</div>
                    <div className="label" style={{ color: meta.color, marginBottom: '10px' }}>
                      {s.label.toUpperCase()}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {s.items.slice(0, 4).map(it => (
                        <div key={it} style={{
                          fontFamily: 'var(--font-mono)', fontSize: '10px',
                          color: 'var(--text-3)', padding: '3px 0',
                        }}>
                          → {it}
                        </div>
                      ))}
                      {s.items.length > 4 && (
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: meta.color }}>
                          +{s.items.length - 4} more
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #skills .wrap > div:last-child > div[style*="grid-template-columns: repeat(5"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 700px) {
          #skills .wrap > div:last-child > div[style*="grid-template-columns: repeat(5"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
