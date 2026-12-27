import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import HeaderNav from './components/HeaderNav';
import HeroShowcase from './components/HeroShowcase';
import MetricsStrip from './components/MetricsStrip';
import TechTicker from './components/TechTicker';
import AboutBento from './components/AboutBento';
import MobileAppsShowcase from './components/MobileAppsShowcase';
import AiBuildingSection from './components/AiBuildingSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import TechnicalSkills from './components/TechnicalSkills';
import HighlightsGrid from './components/HighlightsGrid';
import ContactSection from './components/ContactSection';
import PortfolioFooter from './components/PortfolioFooter';
import ProjectDetailModal from './components/ProjectDetailModal';
import ResumeModal from './components/ResumeModal';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Project } from './types/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);

  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        {/* Accessible Skip Link */}
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        {/* Sticky Frosted Header Navigation */}
        <HeaderNav onOpenResume={() => setIsResumeOpen(true)} />

        {/* Main Content */}
        <main id="main-content" tabIndex={-1}>
          <HeroShowcase onOpenResume={() => setIsResumeOpen(true)} />
          <MetricsStrip />
          <TechTicker />
          <AboutBento />
          <MobileAppsShowcase onSelectProject={(project) => setSelectedProject(project)} />
          <AiBuildingSection onSelectProject={(project) => setSelectedProject(project)} />
          <ExperienceTimeline />
          <TechnicalSkills />
          <HighlightsGrid />
          <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
        </main>

        <PortfolioFooter />

        {/* Native <dialog> Modals */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
