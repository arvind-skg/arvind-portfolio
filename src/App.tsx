import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectsSection } from './components/ProjectsSection';
import { SowCareShowcase } from './components/SowCareShowcase';
import { ExperienceSection } from './components/ExperienceSection';
import { Skills } from './components/Skills';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#141413]">
        <Navbar />
        <main>
          <Hero />
          <ProjectsSection />
          <SowCareShowcase />
          <About />
          <ExperienceSection />
          <Skills />
          <CredentialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
