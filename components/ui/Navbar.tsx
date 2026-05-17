'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#hobbies', label: 'Beyond' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? (window.scrollY / docH) * 100 : 0);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          height: '80px', display: 'flex', alignItems: 'center',
          padding: '0 2.5rem',
          background: scrolled ? 'rgba(5, 5, 7, 0.8)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="wrap-wide" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 0 }}>
          {/* Logo */}
          <div 
            onClick={() => scrollTo('#hero')}
            style={{ 
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '20px', 
              color: 'var(--text-1)', cursor: 'none', display: 'flex', alignItems: 'center', gap: '10px' 
            }}
          >
            <div style={{ 
              width: '32px', height: '32px', borderRadius: '8px', 
              background: 'linear-gradient(135deg, var(--indigo), var(--cyan))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: '14px', fontWeight: 800
            }}>AH</div>
            <span style={{ letterSpacing: '-0.02em' }}>Hithesh</span>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '8px' }} className="hidden md:flex">
            {navLinks.map(link => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    padding: '8px 16px', borderRadius: '6px',
                    fontFamily: 'var(--font-mono)', fontSize: '11px',
                    color: isActive ? 'var(--cyan)' : 'var(--text-2)',
                    background: isActive ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
                    border: 'none', cursor: 'none', transition: 'all 0.2s',
                    position: 'relative'
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.div 
                      layoutId="nav-glow"
                      style={{ 
                        position: 'absolute', inset: 0, borderRadius: '6px',
                        boxShadow: '0 0 15px rgba(34, 211, 238, 0.15)',
                        pointerEvents: 'none'
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <a href="#contact" className="btn btn-cyan" style={{ padding: '10px 20px', fontSize: '12px' }}>
              Let's Talk
            </a>
          </div>
        </div>
      </motion.nav>
    </>
  );
}
