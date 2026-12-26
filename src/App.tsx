import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollMarquee } from './components/ScrollMarquee';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100svh] bg-[#0C0C0C]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <main id="main-content">
          <HeroSection />
          <ScrollMarquee />
          <AboutSection />
          <CapabilitiesSection />
          <ProjectsSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
