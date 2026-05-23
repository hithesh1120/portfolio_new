'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { personal } from '@/lib/data';

const roles = ['Full Stack Developer', 'Cloud Engineer', 'Cybersecurity Enthusiast', 'Problem Solver'];

export default function HeroScene() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleVisible, setRoleVisible] = useState(true);
  const lineRefs = useRef<HTMLDivElement[]>([]);

  // Rotating roles
  useEffect(() => {
    const id = setInterval(() => {
      setRoleVisible(false);
      setTimeout(() => { setRoleIdx(i => (i + 1) % roles.length); setRoleVisible(true); }, 350);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  // Ambient vertical lines
  const lines = [
    { left: '8%', height: '45vh', delay: '0s', dur: '5s' },
    { left: '22%', height: '30vh', delay: '1.2s', dur: '6s' },
    { left: '78%', height: '55vh', delay: '0.6s', dur: '4.5s' },
    { left: '92%', height: '35vh', delay: '2s', dur: '7s' },
  ];

  return (
    <section
      id="hero"
      className="scene hero-gradient grain"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      {/* Dot grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px', pointerEvents: 'none',
      }} />

      {/* Ambient vertical lines */}
      {lines.map((l, i) => (
        <div key={i} style={{
          position: 'absolute', bottom: 0, left: l.left, width: '1px',
          height: l.height, pointerEvents: 'none',
          background: `linear-gradient(to top, rgba(99,102,241,0.4), transparent)`,
          animationDuration: l.dur, animationDelay: l.delay,
          animation: `hero-line-flow ${l.dur} ease-in-out ${l.delay} infinite`,
        }} />
      ))}

      {/* Radial glow orb — top left */}
      <div style={{
        position: 'absolute', top: '-10%', left: '-5%',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="wrap-wide" style={{ position: 'relative', zIndex: 2, width: '100%', padding: '7rem 2.5rem 6rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) auto',
          gap: '4rem',
          alignItems: 'center',
        }}>

          {/* ── LEFT COLUMN ── */}
          <div>
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.75rem' }}
            >
              <div style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: 'var(--cyan)',
                boxShadow: '0 0 8px var(--cyan), 0 0 20px rgba(34,211,238,0.5)',
                animation: 'pulse-ring 2.5s ease-in-out infinite',
              }} />
              <span className="label label-accent">Available for work • Nellore, India</span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="display-xl"
              style={{ marginBottom: '1.5rem' }}
            >
              <span style={{ color: 'var(--text-1)' }}>Arava{'\n'}</span>
              <span className="grad-cyan">Hithesh</span>
              <br />
              <span style={{ color: 'var(--text-2)', fontSize: '0.65em' }}>Prem</span>
            </motion.h1>

            {/* Rotating role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 'clamp(18px, 2.5vw, 26px)',
                color: roleVisible ? 'var(--text-2)' : 'transparent',
                transition: 'color 0.35s ease',
                marginBottom: '1.5rem',
                letterSpacing: '-0.01em',
                height: '1.5em',
              }}
            >
              {roles[roleIdx]}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              style={{
                color: 'var(--text-2)', fontSize: '16px', lineHeight: 1.75,
                maxWidth: '520px', marginBottom: '2.5rem',
              }}
            >
              B.Tech CSE at VIT-AP. Completed 2 remote internships at LST RGInnotech and Infosys Springboard — shipping React, FastAPI &amp; Docker in production.
              AWS &amp; MongoDB certified. TCS CodeVita Round 2 qualifier.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '2.5rem' }}
            >
              <a href="#projects" className="btn btn-solid">View Projects →</a>
              <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Download Resume
              </a>
              <a href="#contact" className="btn btn-ghost">Get In Touch</a>
            </motion.div>

            {/* Social row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
            >
              {[
                { label: 'GitHub', href: personal.github },
                { label: 'LinkedIn', href: personal.linkedin },
                { label: 'Credly', href: personal.credly },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  {s.label} ↗
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN: Profile card ── */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}
            className="float-anim"
          >
            {/* Photo card */}
            <div
              className="pulse-ring"
              style={{
                width: 'clamp(240px, 28vw, 360px)',
                borderRadius: '20px', overflow: 'hidden',
                border: '1px solid rgba(99,102,241,0.25)',
                background: 'var(--surface)',
              }}
            >
              <div style={{ height: '3px', background: 'linear-gradient(90deg, var(--indigo), var(--cyan), var(--rose))' }} />
              <div style={{ aspectRatio: '3/3.5', overflow: 'hidden', background: 'var(--surface-2)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={personal.photo}
                  alt={personal.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                />
              </div>
              <div style={{ padding: '16px', background: 'rgba(8,8,15,0.95)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '15px', color: 'var(--text-1)', marginBottom: '4px' }}>
                  {personal.name}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--cyan)', marginBottom: '12px', letterSpacing: '0.05em' }}>
                  B.Tech CSE · VIT-AP · 2026
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['AWS CCP', 'MongoDB', 'Palo Alto', 'NPTEL'].map(c => (
                    <span key={c} className="pill" style={{ fontSize: '10px' }}>{c}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Achievement badge */}
            <div style={{
              padding: '12px 16px', borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(244,63,94,0.08))',
              border: '1px solid rgba(245,158,11,0.25)',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <span style={{ fontSize: '20px' }}>🏆</span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '12px', color: 'var(--amber)' }}>
                  TCS CodeVita Season 13
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)', letterSpacing: '0.05em' }}>
                  ROUND 2 QUALIFIER
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px',
            }}>
              {[
                { val: '8.03', label: 'CGPA' },
                { val: '4+', label: 'Certs' },
                { val: '2', label: 'Internships' },
                { val: '2026', label: 'Grad' },
              ].map(s => (
                <div key={s.label} style={{
                  padding: '12px', borderRadius: '10px', textAlign: 'center',
                  background: 'var(--surface)', border: '1px solid var(--border)',
                }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--cyan)' }}>
                    {s.val}
                  </div>
                  <div className="label" style={{ fontSize: '9px', marginTop: '2px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          style={{
            position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          }}
        >
          <span className="label" style={{ fontSize: '9px' }}>SCROLL TO EXPLORE</span>
          <div style={{
            width: '1px', height: '48px',
            background: 'linear-gradient(to bottom, var(--indigo), transparent)',
            animation: 'hero-line-flow 1.8s ease-in-out infinite',
          }} />
        </motion.div>
      </div>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 900px) {
          #hero .wrap-wide > div {
            grid-template-columns: 1fr !important;
          }
          #hero .float-anim {
            order: -1;
            align-items: center;
          }
          #hero .float-anim > div:first-child {
            width: min(300px, 85vw) !important;
          }
        }
      `}</style>
    </section>
  );
}
