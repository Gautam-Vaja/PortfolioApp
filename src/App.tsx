import React, { useState } from 'react';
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
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import PortfolioFooter from './components/PortfolioFooter';
import ProjectDetailModal from './components/ProjectDetailModal';
import ResumeModal from './components/ResumeModal';
import CustomCursor from './components/ui/CustomCursor';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { usePointerMicroInteractions } from './hooks/usePointerMicroInteractions';
import { Project } from './types/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);

  useSmoothScroll();
  usePointerMicroInteractions();

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Accessible Skip Link */}
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Phase 3: Desktop Custom Cursor Ring (lerp 0.22) */}
      <CustomCursor />

      {/* Sticky Frosted Header Navigation + Progress Bar + Sliding Pill */}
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
        <ResumeSection onOpenResume={() => setIsResumeOpen(true)} />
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
  );
}
