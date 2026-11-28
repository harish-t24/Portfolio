import { useEffect } from 'react';
import { About } from './components/About';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Contact } from './components/Contact';
import { CursorGlow } from './components/CursorGlow';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { FloatingButtons } from './components/FloatingButtons';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Loader } from './components/Loader';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Toast } from './components/Toast';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useScrollState } from './hooks/useScrollState';
import { scrollToSection } from './utils/scrollToSection';

export function App() {
  const { progress, isScrolled, showTopBtn, activeSection } = useScrollState();

  useScrollReveal();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const sectionId = hash.substring(1);
      const timer = setTimeout(() => {
        scrollToSection(sectionId);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      <Loader />
      <BackgroundEffects />
      <CursorGlow />

      <Navbar
        progress={progress}
        isScrolled={isScrolled}
        activeSection={activeSection}
      />

      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Resume />
        <Contact />
      </main>

      <Footer />
      <FloatingButtons showTopBtn={showTopBtn} />
      <MobileBottomNav activeSection={activeSection} />
      <Toast />
    </>
  );
}

export default App;
