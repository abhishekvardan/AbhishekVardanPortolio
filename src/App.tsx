import { useState, useEffect } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { Hero } from './components/Hero';
import { BioSection } from './components/BioSection';
import { ContactSection } from './components/ContactSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectSection } from './components/ProjectSection';
import { projects, type Project } from './data/projects';
import { AnimatePresence } from 'framer-motion';
import { ProjectDetailsModal } from './components/ProjectDetailsModal';

function App() {
  const [activeColor, setActiveColor] = useState<string>('#4ade80');
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Find which project is currently most visible
      const projectElements = projects.map(p => document.getElementById(`project-${p.id}`));

      let maxVisibility = 0;
      let visibleId: string | null = null;

      projectElements.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const height = window.innerHeight;

        // Calculate how much of the element is visible
        const visibleHeight = Math.min(rect.bottom, height) - Math.max(rect.top, 0);
        const visibility = Math.max(0, visibleHeight / height);

        if (visibility > maxVisibility && visibility > 0.3) { // Threshold
          maxVisibility = visibility;
          visibleId = el.id;
        }
      });

      if (visibleId) {
        const pid = parseInt((visibleId as string).split('-')[1]);
        const project = projects.find(p => p.id === pid);
        if (project) {
          setActiveColor(project.color);
          setActiveImage(project.image || null);
        }
      } else {
        // If near top, maybe reset or keep first
        if (window.scrollY < window.innerHeight / 2) {
          // Hero area
          setActiveColor("#3b82f6");
          setActiveImage(null); // No image for hero, or could use a default one
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative min-h-screen">
      <BackgroundCanvas activeColor={activeColor} activeImage={activeImage} />

      <div className="relative z-10">
        <Hero />
        <BioSection />

        <div className="space-y-0">
          {projects.map((project, index) => (
            <ProjectSection
              key={project.id}
              project={project}
              index={index}
              onOpenDetails={() => setSelectedProject(project)}
            />
          ))}
        </div>

        <SkillsSection />
        <ContactSection />
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
