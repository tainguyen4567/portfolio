import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollProgress from './components/ScrollProgress';
import NatureCursor from './components/NatureCursor';
import NatureAtmosphere from './components/NatureAtmosphere';
import SmoothScroll from './components/SmoothScroll';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import {
  HeroToAboutDivider,
  AboutToSkillsDivider,
  SkillsToExperienceDivider,
  ExperienceToProjectsDivider,
  ProjectsToContactDivider,
} from './components/SectionDivider';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <a className="skip-link" href="#about">Skip to content</a>
        <NatureCursor />
        <NatureAtmosphere />

        <main className="relative min-h-screen overflow-x-clip bg-[#f6fcf4] text-[#173d2a]">
          <ScrollProgress />
          <Navbar />
          <Hero />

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
        </main>
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
