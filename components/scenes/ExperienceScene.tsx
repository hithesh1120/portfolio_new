'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { experience, achievements, certifications, workshops } from '@/lib/data';

function CertModal({ link, title, onClose }: { link: string; title: string; onClose: () => void }) {
  const isImage = link.startsWith('/') || link.match(/\.(png|jpg|jpeg|webp)$/i);
  const previewUrl = (url: string) => {
    const m = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    return m ? `https://drive.google.com/file/d/${m[1]}/preview` : url;
  };
  return (
    <div
      className="modal-overlay open"
      onClick={onClose}
    >
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '15px', color: 'var(--text-1)' }}>
            {title}
          </span>
          <div style={{ display: 'flex', gap: '10px' }}>
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '12px' }}>
              Open ↗
            </a>
            <button onClick={onClose} className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '12px' }}>
              ✕
            </button>
          </div>
        </div>
        {isImage ? (
          <div style={{ flex: 1, width: '100%', overflow: 'auto', background: '#08080f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={link} alt={title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
          </div>
        ) : (
          <iframe src={previewUrl(link)} title={title} style={{ flex: 1, width: '100%', border: 'none' }} />
        )}
      </div>
    </div>
  );
}

export default function ExperienceScene() {
  const [modal, setModal] = useState<{ link: string; title: string } | null>(null);

  const certColors = ['#f59e0b', '#4ade80', '#f43f5e', '#22d3ee'];
  const certGrads = [
    'linear-gradient(135deg, #f59e0b, #f97316)',
    'linear-gradient(135deg, #4ade80, #16a34a)',
    'linear-gradient(135deg, #f43f5e, #dc2626)',
    'linear-gradient(135deg, #22d3ee, #0891b2)',
  ];

  return (
    <section
      id="experience"
      className="scene"
      style={{ background: 'var(--void)', paddingTop: '6rem', paddingBottom: '7rem' }}
    >
      <AnimatePresence>
        {modal && <CertModal link={modal.link} title={modal.title} onClose={() => setModal(null)} />}
      </AnimatePresence>

      {/* Subtle top-right glow */}
      <div style={{
        position: 'absolute', top: '-5%', right: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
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
          // 05 — EXPERIENCE &amp; CREDENTIALS
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="display-lg"
          style={{ marginBottom: '4rem' }}
        >
          Career <span className="grad-multi">Timeline</span>
        </motion.h2>

        {/* ── Timeline ── */}
        <div style={{ position: 'relative', paddingLeft: '3rem', marginBottom: '4rem' }}>
          <div className="timeline-track" />

          {/* Experience */}
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative', marginBottom: '2rem' }}
            >
              <div className="timeline-dot" style={{ top: '1.75rem' }} />
              <div
                className="glass"
                style={{
                  padding: '1.75rem', borderRadius: '14px',
                  borderLeft: `3px solid ${exp.color}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div>
                    <span className="label" style={{ color: exp.color, display: 'block', marginBottom: '4px' }}>
                      {exp.type.toUpperCase()} · {exp.location}
                    </span>
                    <h3 style={{
                      fontFamily: 'var(--font-display)', fontWeight: 700,
                      fontSize: '20px', color: 'var(--text-1)',
                    }}>
                      {exp.role}
                    </h3>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '15px', color: exp.color, marginTop: '2px' }}>
                      {exp.company}
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-3)', textAlign: 'right' }}>
                    {exp.period}
                  </div>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {exp.highlights.map((h, hi) => (
                    <li key={hi} style={{ display: 'flex', gap: '10px', fontSize: '13px', color: 'var(--text-2)' }}>
                      <span style={{ color: exp.color, flexShrink: 0, marginTop: '1px' }}>▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <a
                    href={exp.offerLetter}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block', marginTop: '12px',
                      fontFamily: 'var(--font-mono)', fontSize: '11px',
                      color: exp.color, textDecoration: 'underline', textUnderlineOffset: '4px',
                    }}
                  >
                    View Offer Letter ↗
                  </a>
                  {exp.completionCert && (
                    <a
                      href={exp.completionCert}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-block', marginTop: '12px',
                        fontFamily: 'var(--font-mono)', fontSize: '11px',
                        color: exp.color, textDecoration: 'underline', textUnderlineOffset: '4px',
                      }}
                    >
                      Completion Certificate ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Achievements */}
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (experience.length + i) * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative', marginBottom: '2rem' }}
            >
              <div className="timeline-dot" style={{ top: '1.75rem', background: ach.color, boxShadow: `0 0 0 3px var(--void), 0 0 0 5px ${ach.color}44, 0 0 16px ${ach.color}` }} />
              <div
                className="glass"
                style={{
                  padding: '1.5rem', borderRadius: '14px',
                  borderLeft: `3px solid ${ach.color}`,
                  display: 'flex', alignItems: 'center', gap: '16px',
                }}
              >
                <span style={{ fontSize: '2rem', flexShrink: 0 }}>{ach.icon}</span>
                <div>
                  <span className="label" style={{ color: ach.color, display: 'block', marginBottom: '4px' }}>{ach.year}</span>
                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontWeight: 700,
                    fontSize: '18px', color: 'var(--text-1)', marginBottom: '4px',
                  }}>{ach.title}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-2)' }}>{ach.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Certifications ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="label label-accent" style={{ marginBottom: '1.25rem', display: 'block' }}>
            OFFICIAL CERTIFICATIONS
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '2.5rem' }}>
            {certifications.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="cert-card"
                onClick={() => setModal({ link: c.link, title: c.title })}
              >
                <div style={{
                  width: '48px', height: '48px', borderRadius: '10px',
                  background: certGrads[i % certGrads.length], display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontFamily: 'var(--font-mono)',
                  fontWeight: 700, fontSize: '12px', color: '#fff', marginBottom: '12px',
                }}>
                  {c.abbr}
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontWeight: 600,
                  fontSize: '13px', color: 'var(--text-1)', lineHeight: 1.35, marginBottom: '4px',
                }}>
                  {c.title}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)' }}>
                  {c.issuer} · {c.year}
                </div>
                <div style={{
                  marginTop: '12px', fontFamily: 'var(--font-mono)', fontSize: '10px',
                  color: certColors[i % certColors.length], letterSpacing: '0.05em',
                }}>
                  Click to preview →
                </div>
              </motion.div>
            ))}
          </div>

          {/* Workshops */}
          <div className="label" style={{ color: 'var(--indigo)', marginBottom: '1rem', display: 'block', letterSpacing: '0.12em' }}>
            WORKSHOPS &amp; TRAINING
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '10px' }}>
            {workshops.map((w, i) => (
              <motion.div
                key={w.id}
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setModal({ link: w.link, title: w.title })}
                style={{
                  padding: '16px 12px', borderRadius: '10px', textAlign: 'center',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)', cursor: 'none',
                  transition: 'all 0.25s',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = 'rgba(99,102,241,0.4)';
                  el.style.background = 'rgba(99,102,241,0.08)';
                  el.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = 'var(--border)';
                  el.style.background = 'var(--surface)';
                  el.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px', margin: '0 auto 8px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '10px', color: '#fff',
                }}>
                  {w.abbr}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--text-3)', lineHeight: 1.4 }}>
                  {w.title}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #experience .wrap div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2,1fr) !important; }
          #experience .wrap div[style*="grid-template-columns: repeat(6"] { grid-template-columns: repeat(3,1fr) !important; }
        }
        @media (max-width: 600px) {
          #experience .wrap div[style*="grid-template-columns: repeat(4"] { grid-template-columns: 1fr !important; }
          #experience .wrap div[style*="grid-template-columns: repeat(6"] { grid-template-columns: repeat(2,1fr) !important; }
          .cert-card { cursor: pointer !important; }
        }
      `}</style>
    </section>
  );
}
