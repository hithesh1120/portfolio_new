'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/lib/data';

export default function ProjectsScene() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section
      id="projects"
      className="scene"
      style={{
        background: 'linear-gradient(180deg, var(--deep) 0%, var(--void) 100%)',
        paddingTop: '6rem', paddingBottom: '7rem',
      }}
    >
      {/* Glowing orb */}
      <div style={{
        position: 'absolute', bottom: '-10%', right: '-5%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(244,63,94,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <motion.span
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="label label-accent"
          style={{ display: 'block', marginBottom: '1rem' }}
        >
          // 04 — PROJECTS
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="display-lg"
          style={{ marginBottom: '4rem' }}
        >
          What I <span className="grad-rose">Built</span>
        </motion.h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="glass glow-line"
                style={{
                  borderRadius: '16px', overflow: 'hidden',
                  border: `1px solid ${expanded === p.id ? p.color + '44' : 'var(--border)'}`,
                  boxShadow: expanded === p.id ? `0 0 40px ${p.color}15` : 'none',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                  cursor: 'none',
                }}
                onClick={() => setExpanded(expanded === p.id ? null : p.id)}
              >
                {/* Color bar */}
                <div style={{ height: '3px', background: `linear-gradient(90deg, ${p.color}, transparent 80%)` }} />

                <div style={{ padding: '2rem' }}>
                  {/* Header row */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', flex: 1 }}>
                      {/* Project number */}
                      <div style={{
                        fontFamily: 'var(--font-mono)', fontSize: '11px', color: p.color,
                        background: p.color + '14', border: `1px solid ${p.color}33`,
                        padding: '4px 10px', borderRadius: '4px', flexShrink: 0, marginTop: '2px',
                      }}>
                        0{i + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{
                          fontFamily: 'var(--font-display)', fontWeight: 700,
                          fontSize: 'clamp(20px, 3vw, 28px)',
                          color: 'var(--text-1)', marginBottom: '4px', lineHeight: 1.1,
                        }}>
                          {p.title}
                        </h3>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: p.color, marginBottom: '12px' }}>
                          {p.subtitle}
                        </div>
                        <p style={{ color: 'var(--text-2)', fontSize: '14px', lineHeight: 1.75, maxWidth: '640px' }}>
                          {p.problem}
                        </p>
                        {/* Tech stack */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '14px' }}>
                          {p.tech.map(t => (
                            <span key={t} className="pill" style={{ fontSize: '10px' }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* Expand toggle */}
                    <button
                      onClick={e => { e.stopPropagation(); setExpanded(expanded === p.id ? null : p.id); }}
                      style={{
                        fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em',
                        padding: '8px 16px', borderRadius: '6px',
                        border: `1px solid ${p.color}44`, color: p.color,
                        background: 'transparent', cursor: 'none', flexShrink: 0,
                        transition: 'all 0.2s',
                      }}
                    >
                      {expanded === p.id ? '← CLOSE' : 'DETAILS →'}
                    </button>
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {expanded === p.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{
                          marginTop: '2rem', paddingTop: '2rem',
                          borderTop: `1px solid ${p.color}22`,
                          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem',
                        }}>
                          {[
                            { label: 'PROBLEM', text: p.problem },
                            { label: 'SOLUTION', text: p.solution },
                            { label: 'IMPACT', text: p.impact },
                          ].map(col => (
                            <div key={col.label}>
                              <div style={{
                                fontFamily: 'var(--font-mono)', fontSize: '10px',
                                letterSpacing: '0.15em', color: p.color, marginBottom: '8px',
                              }}>
                                {col.label}
                              </div>
                              <p style={{ fontSize: '13px', lineHeight: 1.75, color: 'var(--text-2)' }}>
                                {col.text}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '12px' }}>
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost"
                            style={{ fontSize: '13px', padding: '10px 22px' }}
                          >
                            GitHub Repository ↗
                          </a>
                          {p.live && (
                            <a
                              href={p.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-solid"
                              style={{ fontSize: '13px', padding: '10px 22px' }}
                            >
                              Live Website ↗
                            </a>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #projects .wrap .glass > div > div[style*="grid-template-columns: 1fr 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          #projects button[style*="cursor: none"] {
            cursor: pointer !important;
          }
        }
      `}</style>
    </section>
  );
}
