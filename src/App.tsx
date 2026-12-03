import { useEffect, useState } from 'react';
import FloatingNav from './components/FloatingNav';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SelectedWorkSection from './components/SelectedWorkSection';
import ExpertiseSection from './components/ExpertiseSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import SpotlightSearch from './components/SpotlightSearch';
import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'work', 'expertise', 'experience', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === '/' && !searchOpen && !selectedProject) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          setSearchOpen(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, selectedProject]);

  return (
    <div className="min-h-screen bg-[#f8f8f6] text-[#141517]">
      <FloatingNav
        activeSection={activeSection}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        <HeroSection scrollProgress={scrollProgress} />
        <AboutSection />
        <SelectedWorkSection onSelectProject={setSelectedProject} />
        <ExpertiseSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <SpotlightSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenProject={setSelectedProject}
      />
    </div>
  );
}
