'use client';
import { motion } from 'framer-motion';
import { technicalHobbies, personalHobbies } from '@/lib/data';

export default function HobbiesScene() {
  return (
    <section
      id="hobbies"
      className="scene"
      style={{
        background: 'var(--deep)',
        paddingTop: '6rem', paddingBottom: '7rem',
      }}
    >
      {/* Subtle gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 0% 100%, rgba(244,63,94,0.05) 0%, transparent 50%), radial-gradient(ellipse at 100% 0%, rgba(34,211,238,0.04) 0%, transparent 50%)',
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
          // 06 — BEYOND THE CODE
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="display-lg"
          style={{ marginBottom: '1rem' }}
        >
          The <span className="grad-multi">Human</span> Side
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ color: 'var(--text-3)', fontSize: '14px', marginBottom: '4rem', maxWidth: '480px' }}
        >
          Great developers bring more than code. Here's what drives me when the terminal is closed.
        </motion.p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>

          {/* ── LEFT: Technical Programs ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="label" style={{ color: 'var(--cyan)', marginBottom: '1.5rem', display: 'block' }}>
              ⚡ TECHNICAL PROGRAMS
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {technicalHobbies.map((h, i) => (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass"
                  style={{
                    padding: '1.25rem', borderRadius: '12px',
                    border: `1px solid ${h.color}22`,
                    background: h.color + '06',
                    transition: 'all 0.25s',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = h.color + '55';
                    el.style.transform = 'translateY(-4px)';
                    el.style.boxShadow = `0 12px 32px ${h.color}18`;
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = h.color + '22';
                    el.style.transform = 'translateY(0)';
                    el.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{h.icon}</div>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '13px',
                    color: 'var(--text-1)', marginBottom: '4px', lineHeight: 1.3,
                  }}>
                    {h.name}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)', lineHeight: 1.5 }}>
                    {h.desc}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Personal ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >


            {/* Gaming */}
            <div>
              <div className="label" style={{ color: 'var(--text-3)', marginBottom: '0.75rem', display: 'block' }}>
                🎮 GAMES I PLAY
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {personalHobbies.gaming.map((g, i) => (
                  <motion.span
                    key={g.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="hobby-chip"
                    style={{
                      background: g.color + '14',
                      borderColor: g.color + '30',
                      color: 'var(--text-2)',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = g.color + '28';
                      el.style.borderColor = g.color + '66';
                      el.style.color = g.color;
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = g.color + '14';
                      el.style.borderColor = g.color + '30';
                      el.style.color = 'var(--text-2)';
                    }}
                  >
                    {g.emoji} {g.name}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Reading */}
            <div>
              <div className="label" style={{ color: 'var(--text-3)', marginBottom: '0.75rem', display: 'block' }}>
                📚 READING
              </div>
              <div
                className="glass"
                style={{ padding: '1.25rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}
              >
                <span style={{ fontSize: '1.75rem' }}>{personalHobbies.reading.emoji}</span>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontWeight: 600,
                    fontSize: '14px', color: 'var(--text-1)', marginBottom: '4px',
                  }}>
                    {personalHobbies.reading.name}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-3)' }}>
                    {personalHobbies.reading.note}
                  </div>
                </div>
              </div>
            </div>


          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #hobbies .wrap > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
