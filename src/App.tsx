import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import type { SectionId } from './data/portfolioData';
import { usePortfolioStore } from './store/usePortfolioStore';
import { AmbientCanvas } from './components/AmbientCanvas';
import { CinematicIntro } from './components/CinematicIntro';
import { ScanlineOverlay } from './components/ScanlineOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { VolunteeringSection } from './components/VolunteeringSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { EducationSection } from './components/EducationSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectDetailModal } from './components/ProjectDetailModal';

const SECTION_IDS: SectionId[] = [
  'about',
  'skills',
  'experience',
  'volunteering',
  'projects',
  'certifications',
  'education',
  'contact',
];

export default function App() {
  const mode = usePortfolioStore((s) => s.mode);
  const sweepCount = usePortfolioStore((s) => s.sweepCount);
  const introDone = usePortfolioStore((s) => s.introDone);
  const selectedProject = usePortfolioStore((s) => s.selectedProject);
  const setSelectedProject = usePortfolioStore((s) => s.setSelectedProject);
  const setActiveSection = usePortfolioStore((s) => s.setActiveSection);
  const completeIntro = usePortfolioStore((s) => s.completeIntro);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0D10] text-[#F8FAFC] antialiased selection:bg-[#38BDF8]/30 selection:text-[#F8FAFC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#F8FAFC] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0D10]"
        >
          Skip to main content
        </a>

        {/* Live 60fps HTML5 Architectural Grid, Drifting Nodes & Light Beam Canvas */}
        <AmbientCanvas mode={mode} />

        {/* Circular AP Monogram Intro with Skip Intro button */}
        <CinematicIntro visible={!introDone} onComplete={completeIntro} />

        {/* Horizontal emerald scanline sweep when entering QA VERIFY */}
        <ScanlineOverlay sweepCount={sweepCount} />

        {/* Top Navbar with Circular AP Emblem & DEV BUILD | QA VERIFY Toggle */}
        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <SkillsSection />
          <ExperienceSection />
          <VolunteeringSection />
          <ProjectsSection />
          <CertificationsSection />
          <EducationSection />
        </main>

        <ContactFooter />

        <ProjectDetailModal
          project={selectedProject}
          mode={mode}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
