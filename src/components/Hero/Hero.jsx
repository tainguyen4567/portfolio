import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  FileText,
  GraduationCap,
  Layers3,
  Mail,
  PanelsTopLeft,
  ExternalLink,
} from 'lucide-react';
import { GitHubIcon, GitLabIcon } from '../BrandIcons';
import { resumeConfig } from '../../portfolioConfig';
import './Hero.scss';

const roles = [
  'Software Engineer',
  'Backend & Full-Stack Developer',
  'System Architecture Enthusiast',
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const cardRotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [8, -8]),
    { stiffness: 200, damping: 20 }
  );
  const cardRotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-10, 10]),
    { stiffness: 200, damping: 20 }
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const handleCardMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetCard = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section id="about" className="hero-section">
      <div className="hero-container">
        {/* Left column: Text content */}
        <motion.div
          className="hero-text-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Signal badges */}
          <div className="hero-badges">
            <span className="badge glass-panel">Final-Year SE</span>
            <span className="badge glass-panel">Backend Focused</span>
            <span className="badge glass-panel badge-tertiary">Immediate Availability</span>
          </div>

          <h1 className="hero-title">
            Architecting <br />
            <span className="text-gradient-crimson">Digital Reality</span>
          </h1>

          <div className="hero-identity">
            <h2 className="hero-name">Nguyễn Tấn Tài</h2>
            <div className="hero-role-ticker">
              <span className="ticker-prefix">Focus: </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="ticker-text"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="hero-description">
            Software Engineering graduate with a solid foundation in backend systems,
            scalable REST APIs, database architecture, and full-stack product development.
          </p>

          {/* Action CTAs */}
          <div className="hero-actions-container">
            {/* Primary Action Buttons */}
            <div className="primary-actions-row">
              <a href="#projects" className="btn btn-primary glow-primary hover-glow-primary">
                <PanelsTopLeft size={16} />
                <span>View Projects</span>
              </a>
              <a href="#contact" className="btn btn-glass">
                <Mail size={16} />
                <span>Contact Me</span>
              </a>
              {resumeConfig.isAvailable ? (
                <a
                  href={resumeConfig.href}
                  download={resumeConfig.downloadName}
                  className="btn btn-secondary"
                >
                  <Download size={15} />
                  <span>Resume</span>
                </a>
              ) : (
                <a href="#education" className="btn btn-glass">
                  <GraduationCap size={16} />
                  <span>Education & Certs</span>
                </a>
              )}
            </div>

            {/* Developer Profiles & Socials */}
            <div className="social-actions-row">
              <a
                href="https://gitlab.com/tainguyen4567"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <GitLabIcon className="w-4 h-4" />
                <span>GitLab</span>
                <ExternalLink size={13} />
              </a>
              <a
                href="https://github.com/tainguyen4567"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right column: 3D Tilt Portrait Card */}
        <motion.div
          className="hero-card-column"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="portrait-card glass-panel hover-glow-primary"
            onPointerMove={handleCardMove}
            onPointerLeave={resetCard}
            style={{
              rotateX: cardRotateX,
              rotateY: cardRotateY,
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="card-image-wrapper">
              <img
                src="/profile.jpg"
                alt="Nguyễn Tấn Tài Portrait"
                className="portrait-img"
              />
              <div className="card-overlay-gradient" />
            </div>

            {/* System Status indicator */}
            <div className="system-status-indicator">
              <span className="status-dot" />
              <span className="status-label">System Ready</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
