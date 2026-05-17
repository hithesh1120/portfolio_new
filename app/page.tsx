'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import EntryScene from '@/components/scenes/EntryScene';
import HeroScene from '@/components/scenes/HeroScene';
import AboutScene from '@/components/scenes/AboutScene';
import SkillsScene from '@/components/scenes/SkillsScene';
import ProjectsScene from '@/components/scenes/ProjectsScene';
import ExperienceScene from '@/components/scenes/ExperienceScene';
import HobbiesScene from '@/components/scenes/HobbiesScene';
import ContactScene from '@/components/scenes/ContactScene';
import Navbar from '@/components/ui/Navbar';

const ParticleBackground = dynamic(() => import('@/components/ui/ParticleBackground'), { ssr: false });
const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), { ssr: false });

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl flex items-center justify-center font-bold"
      style={{
        background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
        boxShadow: '0 8px 24px rgba(0,212,255,0.3)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        cursor: 'pointer',
        border: 'none',
        fontSize: '18px',
        color: '#000',
      }}
      aria-label="Back to top"
    >
      ↑
    </button>
  );
}

export default function Home() {
  const [showEntry, setShowEntry] = useState(true);

  return (
    <>
      <CustomCursor />
      <ParticleBackground />

      {showEntry && (
        <EntryScene onComplete={() => setShowEntry(false)} />
      )}

      <div
        style={{
          opacity: showEntry ? 0 : 1,
          transition: 'opacity 0.6s ease',
          pointerEvents: showEntry ? 'none' : 'auto',
        }}
      >
        <Navbar />
        <main>
          <HeroScene />
          <AboutScene />
          <SkillsScene />
          <ProjectsScene />
          <ExperienceScene />
          <HobbiesScene />
          <ContactScene />
        </main>
      </div>

      <BackToTop />
    </>
  );
}
