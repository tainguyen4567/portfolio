import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ScrollProgress from './components/ScrollProgress';
import NatureCursor from './components/NatureCursor';
import {
  HeroToAboutDivider,
  AboutToSkillsDivider,
  SkillsToExperienceDivider,
  ExperienceToProjectsDivider,
  ProjectsToContactDivider,
} from './components/SectionDivider';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Refresh ScrollTrigger after all content loads
    ScrollTrigger.refresh();
  }, []);

  return (
    <main className="relative min-h-screen text-[#2b3a2a] overflow-hidden" style={{ background: '#f2f7f4' }}>
      {/* Custom Nature Cursor trail */}
      <NatureCursor />

      {/* Global ambient nature glow */}
      <div className="fixed inset-0 z-[0] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: 'rgba(79,119,45,0.06)', filter: 'blur(120px)', animation: 'float-slow 20s ease-in-out infinite' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: 'rgba(14,165,233,0.05)', filter: 'blur(100px)', animation: 'float-slow 25s ease-in-out infinite 5s' }} />
      </div>

      <div className="relative z-10">
        <ScrollProgress />
        <Navbar />
        <Hero />
        
        {/* Section transitions (custom organic shapes) */}
        <HeroToAboutDivider />
        <About />
        
        <AboutToSkillsDivider />
        <Skills />
        
        <SkillsToExperienceDivider />
        <Experience />
        
        <ExperienceToProjectsDivider />
        <Projects />
        
        <ProjectsToContactDivider />
        <Contact />
      </div>
    </main>
  );
}

export default App;
