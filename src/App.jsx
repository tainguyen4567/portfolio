import { MotionConfig } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import Background from './components/Background';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.scss';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="portfolio-app-root">
          <a className="skip-to-content" href="#about">
            Skip to content
          </a>

          {/* Interactive WebGL & Three.js Canvas Background Layers */}
          <Background />

          {/* Foreground UI Components */}
          <div className="portfolio-content-layer">
            <ScrollProgress />
            <Navbar />
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Contact />
          </div>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
