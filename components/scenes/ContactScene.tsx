'use client';
import { motion } from 'framer-motion';
import { personal } from '@/lib/data';

export default function ContactScene() {
  const links = [
    { label: 'Email', value: personal.email, href: `mailto:${personal.email}`, color: '#22d3ee', emoji: '✉️' },
    { label: 'GitHub', value: 'hithesh1120', href: personal.github, color: '#6366f1', emoji: '⌥' },
    { label: 'LinkedIn', value: 'Arava Hithesh Prem', href: personal.linkedin, color: '#0077b5', emoji: 'in' },
    { label: 'Phone', value: personal.phone, href: `tel:${personal.phone}`, color: '#4ade80', emoji: '☎' },
  ];

  return (
    <section
      id="contact"
      className="scene"
      style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'var(--void)',
        paddingTop: '6rem', paddingBottom: '6rem',
      }}
    >
      {/* Dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.09) 1px, transparent 1px)',
        backgroundSize: '32px 32px', pointerEvents: 'none',
      }} />

      {/* Centre glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: '700px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(99,102,241,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="wrap" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <motion.span
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="label label-accent"
          style={{ display: 'block', marginBottom: '1rem' }}
        >
          // 07 — CONTACT
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="display-lg"
          style={{ marginBottom: '1rem' }}
        >
          Let's <span className="grad-cyan">Build</span>
          <br />Something.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ color: 'var(--text-2)', fontSize: '16px', maxWidth: '480px', lineHeight: 1.75, marginBottom: '3.5rem' }}
        >
          Actively seeking internships, full-time roles, and project collaborations in software engineering, 
          full-stack development, and cloud engineering.
        </motion.p>

        {/* Contact grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '2.5rem' }}>
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.label !== 'Email' && l.label !== 'Phone' ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass"
              style={{
                padding: '1.75rem', borderRadius: '14px', textDecoration: 'none',
                border: `1px solid ${l.color}22`, display: 'block',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = l.color + '55';
                el.style.boxShadow = `0 20px 48px rgba(0,0,0,0.5), 0 0 24px ${l.color}15`;
                el.style.transform = 'translateY(-6px)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = l.color + '22';
                el.style.boxShadow = 'none';
                el.style.transform = 'translateY(0)';
              }}
            >
              <div style={{
                width: '40px', height: '40px', borderRadius: '8px',
                background: l.color + '1a', border: `1px solid ${l.color}33`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: '12px', color: l.color,
                marginBottom: '14px',
              }}>
                {l.emoji}
              </div>
              <div className="label" style={{ color: l.color, marginBottom: '6px' }}>{l.label}</div>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '13px',
                color: 'var(--text-1)', lineHeight: 1.4,
              }}>
                {l.value}
              </div>
              <div style={{
                marginTop: '12px', fontFamily: 'var(--font-mono)', fontSize: '10px',
                color: l.color, letterSpacing: '0.08em',
              }}>
                Connect →
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '5rem' }}
        >
          <a href={`mailto:${personal.email}`} className="btn btn-cyan">Send Email →</a>
          <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Download Resume
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          style={{
            paddingTop: '2rem', borderTop: '1px solid var(--border)',
            display: 'flex', flexDirection: 'column', gap: '1rem',
          }}
        >
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-3)' }}>
              © {new Date().getFullYear()} Arava Hithesh Prem · All rights reserved
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-3)' }}>
              Visually inspired by{' '}
              <a href="https://tbhx.net/en/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--rose)' }}>To Be Hero X</a>
              {' & '}
              Spider-Man: Across the Spider-Verse
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: 'var(--cyan)',
                boxShadow: '0 0 8px var(--cyan)',
                display: 'inline-block',
                animation: 'pulse-ring 2s ease-in-out infinite',
              }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--cyan)' }}>
                Open to work
              </span>
            </div>
          </div>
          {/* Tech stack note */}
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)',
            textAlign: 'center', letterSpacing: '0.08em',
          }}>
            Built with Next.js 15 · Framer Motion · GSAP · TypeScript · Tailwind CSS
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact .wrap div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 500px) {
          #contact .wrap div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
