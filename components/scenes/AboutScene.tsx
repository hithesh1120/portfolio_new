'use client';
import { useEffect, useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';

function Counter({ end, suffix = '', decimals = 0 }: { end: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const dur = 1600;
    const start = performance.now();
    const raf = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = (end * eased).toFixed(decimals) + suffix;
      if (t < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [inView, end, suffix, decimals]);

  return <span ref={ref}>0{suffix}</span>;
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function AboutScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scene"
      style={{
        background: 'var(--deep)',
        paddingTop: '6rem', paddingBottom: '7rem',
      }}
    >
      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>

        {/* Section label + heading */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="label label-accent"
          style={{ display: 'block', marginBottom: '1rem' }}
        >
          // 02 — ABOUT
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="display-lg"
          style={{ marginBottom: '4rem' }}
        >
          Who I <span className="grad-cyan">Am</span>
        </motion.h2>

        {/* Stats row */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1px', background: 'var(--border)',
            borderRadius: '16px', overflow: 'hidden', marginBottom: '3.5rem',
          }}
        >
          {[
            { end: 8.03, suffix: '/10', label: 'CGPA', dec: 2, color: 'var(--cyan)' },
            { end: 4, suffix: '+', label: 'CERTIFICATIONS', dec: 0, color: 'var(--indigo)' },
            { end: 2026, suffix: '', label: 'GRADUATING', dec: 0, color: 'var(--rose)' },
            { end: 2, suffix: '', label: 'COMPLETED INTERNSHIPS', dec: 0, color: 'var(--amber)' },
          ].map(s => (
            <motion.div
              key={s.label}
              variants={item}
              style={{
                background: 'var(--surface)', padding: '2rem',
                textAlign: 'center', display: 'flex',
                flexDirection: 'column', alignItems: 'center', gap: '6px',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: 'clamp(28px, 4vw, 48px)',
                color: s.color, lineHeight: 1,
              }}>
                <Counter end={s.end} suffix={s.suffix} decimals={s.dec} />
              </div>
              <div className="label">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Two-column bio */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            {
              color: 'var(--cyan)',
              label: 'THE DEVELOPER',
              title: 'Building in Production',
              body: 'B.Tech CSE student at VIT-AP (CGPA 8.03) who shipped real-world full-stack applications during remote internships at LST RGInnotech and Infosys Springboard. React frontends, FastAPI backends, PostgreSQL databases, Docker containers — not just learning, actively building.',
            },
            {
              color: 'var(--indigo)',
              label: 'THE EDGE',
              title: 'Certified & Competitive',
              body: 'AWS Certified Cloud Practitioner + MongoDB Certified Associate + Palo Alto Cybersecurity Foundation. Qualified TCS CodeVita Season 13 Round 2. The combination of frontend craft, cloud knowledge, and security awareness is rare.',
            },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="glass glow-line"
              style={{ padding: '2rem', borderLeft: `3px solid ${card.color}`, borderRadius: '12px' }}
            >
              <span className="label" style={{ color: card.color, display: 'block', marginBottom: '0.75rem' }}>
                {card.label}
              </span>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 600,
                fontSize: '20px', marginBottom: '0.75rem', color: 'var(--text-1)',
              }}>
                {card.title}
              </h3>
              <p style={{ color: 'var(--text-2)', fontSize: '14px', lineHeight: 1.8 }}>
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Education / Internship / Achievement strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass"
          style={{ padding: '2rem', borderRadius: '16px' }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
            position: 'relative',
          }}>
            {/* Dividers */}
            <div style={{ position: 'absolute', left: '33.33%', top: 0, bottom: 0, width: '1px', background: 'var(--border)' }} />
            <div style={{ position: 'absolute', left: '66.66%', top: 0, bottom: 0, width: '1px', background: 'var(--border)' }} />

            {[
              {
                accent: 'var(--cyan)', label: 'EDUCATION',
                title: 'VIT-AP University',
                sub: 'B.Tech CSE • 2022–2026',
                detail: 'CGPA: 8.03 / 10',
              },
              {
                accent: 'var(--indigo)', label: 'INTERNSHIP',
                title: 'LST RGInnotech Pvt. Ltd.',
                sub: 'Web Developer Intern',
                detail: 'Dec 2025 – Apr 2026 · Remote',
              },
              {
                accent: 'var(--amber)', label: 'ACHIEVEMENT',
                title: 'TCS CodeVita S13',
                sub: 'Qualified Round 2',
                detail: 'National competitive coding',
              },
            ].map(col => (
              <div key={col.label}>
                <span className="label" style={{ color: col.accent, display: 'block', marginBottom: '0.5rem' }}>
                  {col.label}
                </span>
                <div style={{
                  fontFamily: 'var(--font-display)', fontWeight: 600,
                  fontSize: '16px', color: 'var(--text-1)', marginBottom: '4px',
                }}>
                  {col.title}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-2)', marginBottom: '2px' }}>{col.sub}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: col.accent }}>
                  {col.detail}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #about .wrap > div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          #about .wrap > div + div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          #about .glass > div[style*="repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
