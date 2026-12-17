import React, { Suspense, lazy, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedShowreel } from './components/FeaturedShowreel';
import { Services } from './components/Services';
import { WhyVexa } from './components/WhyVexa';
import { Stats } from './components/Stats';
import { Industries } from './components/Industries';
import { Team } from './components/Team';
import { Process } from './components/Process';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { SeoHead } from './components/SeoHead';
import { Project } from './types';
import { projects } from './data/projects';
import { siteConfig } from './data/siteConfig';
import { getServiceBySlug } from './data/servicePages';
import { getBlogPostBySlug } from './data/blogPosts';
import { useCurrentPath } from './utils/navigation';

const PortfolioGrid = lazy(() =>
  import('./components/PortfolioGrid').then((m) => ({ default: m.PortfolioGrid }))
);
const BeforeAfter = lazy(() =>
  import('./components/BeforeAfter').then((m) => ({ default: m.BeforeAfter }))
);
const Testimonials = lazy(() =>
  import('./components/Testimonials').then((m) => ({ default: m.Testimonials }))
);

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ServicePage = lazy(() =>
  import('./pages/ServicePage').then((m) => ({ default: m.ServicePage }))
);
const BlogIndexPage = lazy(() =>
  import('./pages/BlogIndexPage').then((m) => ({ default: m.BlogIndexPage }))
);
const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const SectionFallback: React.FC = () => (
  <div className="py-20 bg-[#F8F8FA] min-h-[240px]" aria-hidden="true" />
);

export default function App() {
  const pathname = useCurrentPath();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const showreelProject: Project = {
    id: 'showreel-2026',
    title: siteConfig.showreelTitle,
    category: 'Talking Head',
    youtubeUrl: siteConfig.showreelYoutubeUrl,
    description:
      'A curated showcase of our narrative edits, cinematic pacing, custom motion graphics, and audio mastering across top creator channels and venture brands.',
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

  const renderPageContent = () => {
    if (pathname === '/') {
      return (
        <>
          {/* Section 1 & 2: Hero + Showreel Preview */}
          <Hero onOpenShowreelModal={handleOpenShowreel} />

          {/* Section 3: Featured Showreel Deep Dive */}
          <FeaturedShowreel onOpenShowreelModal={handleOpenShowreel} />

          {/* Section 4: Selected Work Portfolio Grid */}
          <Suspense fallback={<SectionFallback />}>
            <PortfolioGrid onSelectProject={handleOpenProject} />
          </Suspense>

          {/* Section 5: Services & Capabilities */}
          <Services />

          {/* Section 6: Raw Footage -> Finished Story Comparison Slider */}
          <Suspense fallback={<SectionFallback />}>
            <BeforeAfter />
          </Suspense>

          {/* Section 7: Why VEXA (5 Pillars) */}
          <WhyVexa />

          {/* Section 8: Experience & Statistics */}
          <Stats />

          {/* Section 9: Target Industries */}
          <Industries />

          {/* Section 10: Meet the Team */}
          <Team />

          {/* Section 11: 5-Step Process Timeline */}
          <Process />

          {/* Section 12: Testimonials */}
          <Suspense fallback={<SectionFallback />}>
            <Testimonials />
          </Suspense>

          {/* Section 13: High-Impact CTA */}
          <CTA />

          {/* Section 14: Contact & Project Inquiry Form */}
          <Contact />
        </>
      );
    }

    if (pathname === '/about') {
      return (
        <Suspense fallback={<SectionFallback />}>
          <AboutPage />
        </Suspense>
      );
    }

    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '');
      const service = getServiceBySlug(slug);
      if (service) {
        return (
          <Suspense fallback={<SectionFallback />}>
            <ServicePage service={service} onSelectProject={handleOpenProject} />
          </Suspense>
        );
      }
    }

    if (pathname === '/blog') {
      return (
        <Suspense fallback={<SectionFallback />}>
          <BlogIndexPage />
        </Suspense>
      );
    }

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '');
      const post = getBlogPostBySlug(slug);
      if (post) {
        return (
          <Suspense fallback={<SectionFallback />}>
            <BlogPostPage post={post} />
          </Suspense>
        );
      }
    }

    return (
      <Suspense fallback={<SectionFallback />}>
        <NotFoundPage />
      </Suspense>
    );
  };

  return (
    <div className="relative min-h-screen bg-[#F8F8FA] text-[#121217] selection:bg-[#5E43F3]/15 selection:text-[#5E43F3]">
      {/* Dynamic Head Metadata & Structured Data */}
      <SeoHead pathname={pathname} />

      {/* Top Sticky Navigation */}
      <Navbar onOpenShowreelModal={handleOpenShowreel} />

      {/* Main Content */}
      <main id="main-content">{renderPageContent()}</main>

      {/* Agency Footer */}
      <Footer onOpenShowreelModal={handleOpenShowreel} />

      {/* Global Video Modal */}
      <VideoModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        hasPrev={currentIndex > 0 || selectedProject?.id === 'showreel-2026'}
        hasNext={
          (currentIndex >= 0 && currentIndex < projects.length - 1) ||
          selectedProject?.id === 'showreel-2026'
        }
      />
    </div>
  );
}
