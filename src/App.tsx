import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedShowreel } from './components/FeaturedShowreel';
import { PortfolioGrid } from './components/PortfolioGrid';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { WhyVexa } from './components/WhyVexa';
import { Stats } from './components/Stats';
import { Industries } from './components/Industries';
import { Team } from './components/Team';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { Project } from './types';
import { projects } from './data/projects';
import { siteConfig } from './data/siteConfig';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const showreelProject: Project = {
    id: 'showreel-2026',
    title: siteConfig.showreelTitle,
    category: 'Talking Head',
    youtubeUrl: siteConfig.showreelYoutubeUrl,
    description: 'A curated showcase of our narrative edits, cinematic pacing, custom motion graphics, and audio mastering across top creator channels and venture brands.',
    client: 'Vexa Media',
    year: '2026',
    duration: '1:20',
    highlightMetric: 'Official Studio Showreel',
    tags: ['4K HDR', 'Master Cut', 'Pacing & Sound Design', 'Retention Engineering']
  };

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleOpenShowreel = () => {
    setSelectedProject(showreelProject);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  // Modal navigation across projects
  const currentIndex = selectedProject
    ? projects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handlePrevProject = () => {
    if (currentIndex > 0) {
      setSelectedProject(projects[currentIndex - 1]);
    } else if (currentIndex === -1 && selectedProject?.id === 'showreel-2026') {
      setSelectedProject(projects[projects.length - 1]);
    }
  };

  const handleNextProject = () => {
    if (currentIndex >= 0 && currentIndex < projects.length - 1) {
      setSelectedProject(projects[currentIndex + 1]);
    } else if (currentIndex === -1 && selectedProject?.id === 'showreel-2026') {
      setSelectedProject(projects[0]);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F8F8FA] text-[#121217] selection:bg-[#5E43F3]/15 selection:text-[#5E43F3]">
      {/* Top Sticky Navigation */}
      <Navbar onOpenShowreelModal={handleOpenShowreel} />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* Section 1 & 2: Hero + Showreel Preview */}
        <Hero onOpenShowreelModal={handleOpenShowreel} />

        {/* Section 3: Featured Showreel Deep Dive */}
        <FeaturedShowreel onOpenShowreelModal={handleOpenShowreel} />

        {/* Section 4: Selected Work Portfolio Grid */}
        <PortfolioGrid onSelectProject={handleOpenProject} />

        {/* Section 5: Services & Capabilities */}
        <Services />

        {/* Section 6: Raw Footage -> Finished Story Comparison Slider */}
        <BeforeAfter />

        {/* Section 7: Why VEXA (5 Pillars) */}
        <WhyVexa />

        {/* Section 8: Experience & Statistics */}
        <Stats />

        {/* Section 9: Target Industries */}
        <Industries />

        {/* Section 10: Meet the Team (Sourav B. & Diponkar B.) */}
        <Team />

        {/* Section 11: 5-Step Process Timeline */}
        <Process />

        {/* Section 12: Testimonials */}
        <Testimonials />

        {/* Section 13: High-Impact CTA */}
        <CTA />

        {/* Section 14: Contact & Project Inquiry Form */}
        <Contact />
      </main>

      {/* Section 15: Agency Footer */}
      <Footer onOpenShowreelModal={handleOpenShowreel} />

      {/* Global Video Modal */}
      <VideoModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        hasPrev={currentIndex > 0 || selectedProject?.id === 'showreel-2026'}
        hasNext={currentIndex >= 0 && currentIndex < projects.length - 1 || selectedProject?.id === 'showreel-2026'}
      />
    </div>
  );
}
