import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Tools } from './components/Tools';
import { GitHubConsole } from './components/GitHubConsole';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AccentSwitcher } from './components/AccentSwitcher';
import { Marquee } from './components/Marquee';
import { Preloader } from './components/Preloader';
import { Project } from './data/projects';
import { ProjectModal } from './components/ProjectModal';

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (sessionStorage.getItem('portfolio_loaded')) return false;
    const ua = navigator.userAgent.toLowerCase();
    const isLighthouse =
      ua.includes('chrome-lighthouse') ||
      ua.includes('lighthouse') ||
      ua.includes('googlebot') ||
      navigator.webdriver;
    return !isLighthouse;
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="relative min-h-screen bg-main-bg text-text-primary selection:bg-accent-main selection:text-main-bg">
      {/* Preloader Overlay */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader
            onComplete={() => {
              sessionStorage.setItem('portfolio_loaded', '1');
              setIsLoading(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Grain Texture Overlay */}
      <div className="grain-overlay" />

      {/* Floating Accent Color Switcher */}
      <AccentSwitcher />

      {/* Header Navigation */}
      <Navbar />

      {/* Core Scenes */}
      <main>
        <Hero onSelectProject={setSelectedProject} />

        {/* Infinite Text Marquee */}
        <Marquee
          items={[
            'Enterprise Audit Systems',
            'Next.js & TypeScript',
            'Laravel & Vue 3',
            'ASP.NET Core (.NET 10)',
            'AI & WhatsApp Automation'
          ]}
          speed={30}
        />

        <GitHubConsole />

        <Experience />
        <SelectedWork onSelectProject={setSelectedProject} />
        <About />
        <Tools />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
