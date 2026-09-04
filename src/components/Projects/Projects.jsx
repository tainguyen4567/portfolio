import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
} from 'framer-motion';
import { useLenis } from 'lenis/react';
import {
  ArrowUpRight,
  BookOpenText,
  CheckCircle2,
  ExternalLink,
  Target,
  UserRound,
  Wrench,
  Lightbulb,
  X,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, GitLabIcon } from '../BrandIcons';
import './Projects.scss';

const projects = [
  {
    title: 'MeGo',
    flagship: true,
    category: 'Capstone Graduation Project · Motorbike & Vehicle Rental Ecosystem',
    description:
      'A comprehensive flagship graduation capstone project featuring a multi-role vehicle rental ecosystem with real-time bookings, digital contract lifecycles, identity verification through CCCD/GPLX OCR and face liveness checks, damage reporting, and administrative dashboards.',
    image: '/project-mego.jpg',
    tags: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Python', 'FastAPI', 'React', 'Vite', 'JWT', 'Google OAuth', 'EasyOCR', 'Tesseract OCR', 'OpenCV', 'YuNet/SFace', 'Socket.IO', 'Cloudinary', 'Brevo', 'VNPay', 'Vercel'],
    liveUrl: 'https://megofe.vercel.app',
    sources: [
      {
        label: 'Frontend source',
        href: 'https://gitlab.com/tainguyen4567/megofe',
        provider: 'gitlab',
      },
      {
        label: 'Backend source',
        href: 'https://gitlab.com/tainguyen4567/megobe',
        provider: 'gitlab',
      },
    ],
    role: 'Full-Stack Project Contributor & Core Architect',
    problem:
      'Large-scale vehicle rental operations involve complex asynchronous workflows across diverse user roles: inventory verification, dynamic scheduling, legally binding digital contracts, incident reporting, and administrative oversight.',
    contributions: [
      'Engineered responsive fleet discovery, multi-criteria filtering, and seamless booking reservation interfaces with React.',
      'Designed robust RESTful API endpoints for JWT-based Role-Based Access Control (RBAC) and digital contract lifecycle management.',
      'Constructed optimized MongoDB Aggregation pipelines for rental metrics, fleet availability tracking, and revenue summaries.',
      'Built a secure identity-verification flow: OCR for CCCD/GPLX documents and multi-frame face liveness/matching before approval.',
      'Integrated Brevo email delivery for OTP flows and Cloudinary private storage for sensitive verification documents.',
    ],
    challenge:
      'Ensuring strict data integrity across concurrent multi-role booking states while coordinating automated contract verifications.',
    takeaway:
      'Deepened mastery of scalable software engineering principles, enterprise-grade API architecture, and rigorous agile collaboration.',
  },
  {
    title: 'MeBike',
    flagship: false,
    category: 'E-Commerce · Motorbike Sales & Marketplace Platform',
    description:
      'A dedicated e-commerce web application designed for browsing, buying, and selling motorcycles with detailed specifications, price filters, customer inquiries, and secure checkout workflows.',
    image: '/project-mebike.jpg',
    tags: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'React', 'JWT', 'OAuth', 'Socket.IO', 'VNPay', 'Vercel'],
    liveUrl: 'https://mebikefe.vercel.app/',
    sources: [
      {
        label: 'Frontend source',
        href: 'https://gitlab.com/tainguyen4567/megofe',
        provider: 'gitlab',
      },
      {
        label: 'Backend source',
        href: 'https://gitlab.com/tainguyen4567/megobe',
        provider: 'gitlab',
      },
    ],
    role: 'Full-Stack Web Developer',
    problem:
      'Motorcycle retail marketplaces require high-performance catalogs, responsive mobile viewing of vehicle specifications, and transparent dealer-to-buyer inquiry pipelines.',
    contributions: [
      'Built interactive motorbike showcase interfaces with responsive galleries, search filters, and specification comparisons.',
      'Implemented backend product management APIs, order handling, and customer inquiry routing with Express and MongoDB.',
      'Integrated secure authentication workflows and optimized frontend assets for snappy mobile browsing.',
    ],
    challenge:
      'Optimizing vehicle image rendering and complex multi-parameter filtering without sacrificing page speed.',
    takeaway:
      'Gained practical experience building modern reactive e-commerce product catalogs and clean UI component structures.',
  },
  {
    title: 'MovieTheater',
    flagship: false,
    category: 'Entertainment · Online Movie Theater Platform',
    description:
      'A full-stack online movie theater platform for discovering films, browsing showtimes, selecting seats, and booking tickets through a streamlined digital cinema experience.',
    image: '/project-movie-theater.jpg',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Neon', 'TypeScript', 'React', 'JWT', 'VNPay', 'Vercel'],
    liveUrl: 'https://movie-theater-frontend-sigma.vercel.app/',
    sources: [
      {
        label: 'Frontend source',
        href: 'https://gitlab.com/tainguyen4567/movie-theater-frontend',
        provider: 'gitlab',
      },
      {
        label: 'Backend source',
        href: 'https://gitlab.com/tainguyen4567/movie-theater-backend',
        provider: 'gitlab',
      },
    ],
    role: 'Full-Stack Developer',
    problem:
      'Moviegoers need a responsive, secure way to explore available films, select seats, and book tickets online.',
    contributions: [
      'Built a responsive React and TypeScript experience for browsing films, showtimes, and seat availability.',
      'Developed REST APIs with Spring Boot, Spring Security, and JWT-based authentication.',
      'Integrated PostgreSQL on Neon and VNPay payment workflows; deployed the frontend on Vercel.',
    ],
    challenge:
      'Keeping seats and booking states consistent while delivering a fast, intuitive reservation flow.',
    takeaway:
      'Strengthened full-stack engineering skills across React, Spring Boot, secure APIs, and cloud-hosted PostgreSQL.',
  },
  {
    title: 'Co-Fitness',
    flagship: false,
    category: 'Health Tech · Gym Personal Trainer (PT) Booking & Coaching',
    description:
      'A streamlined fitness platform connecting trainees with personal trainers (PTs) at gym centers, facilitating trainer discovery, session scheduling, workout routine logging, and progress metrics.',
    image: '/project-cofitness.jpg',
    tags: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'React', 'Vite', 'JWT', 'Google OAuth', 'Ant Design', 'Vercel'],
    liveUrl: 'https://co-fitness-fe-sztj.vercel.app/',
    sources: [
      {
        label: 'Frontend source',
        href: 'https://gitlab.com/tainguyen4567/co-fitness_fe',
        provider: 'gitlab',
      },
      {
        label: 'Backend source',
        href: 'https://gitlab.com/tainguyen4567/co-fitness_be',
        provider: 'gitlab',
      },
    ],
    role: 'Full-Stack Developer',
    problem:
      'Gym members and personal trainers face scheduling friction and lack centralized tools to track customized workout plans and physical measurements over time.',
    contributions: [
      'Developed trainer discovery profiles, specialty tags, client reviews, and slot-based booking calendars.',
      'Designed distraction-free workout logging and weight-tracking interfaces optimized for active mobile use.',
      'Engineered backend booking conflict detection and persistent fitness evaluation histories.',
    ],
    challenge:
      'Preventing double-booking conflicts across peak gym hours while keeping scheduling operations lightning fast.',
    takeaway:
      'Sharpened TypeScript proficiency in end-to-end type safety and refined mobile-first UI patterns for active environments.',
  },
  {
    title: 'SmartFinance AI',
    flagship: false,
    category: 'Fintech · Personal Finance Workspace & AI Budgeting',
    description:
      'An intelligent personal financial workspace for automated transaction tracking, cash flow analytics, customizable budget limits, Google OAuth security, and AI-powered financial advisory.',
    image: '/project-smartfinance.jpg',
    tags: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'React', 'Vite', 'JWT', 'Google OAuth', 'Gemini AI', 'Vercel'],
    liveUrl: 'https://smart-finance-ai-nu.vercel.app/',
    sources: [
      {
        label: 'View source code',
        href: 'https://github.com/tainguyen4567/SmartFinanceAI',
        provider: 'github',
      },
    ],
    role: 'Full-Stack Developer & AI Integrator',
    problem:
      'Personal finance tracking is frequently fragmented and manual. Users struggle to identify expenditure patterns without structured visualizations and proactive budgetary warnings.',
    contributions: [
      'Engineered quick-entry transaction flows, categorization models, and interactive financial charts.',
      'Integrated Google OAuth for seamless, privacy-first authentication and isolated per-user data tenancy.',
      'Leveraged Gemini AI to analyze historical spending patterns and deliver contextual budgeting recommendations.',
    ],
    challenge:
      'Aggregating real-time financial summaries while maintaining absolute privacy and sub-second UI responsiveness.',
    takeaway:
      'Mastered the integration of generative AI within practical SaaS workflows, alongside robust OAuth authentication.',
  },
];

const CaseStudyModal = ({ project, onClose }) => {
  const lenis = useLenis();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    lenis?.stop();
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      lenis?.start();
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [lenis, onClose]);

  return createPortal(
    <motion.div
      className="case-study-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        className="case-study-modal glass-panel"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <div className="modal-category-row">
              <span className="modal-category">{project.category}</span>
              {project.flagship && (
                <span className="modal-flagship-pill">⭐ Capstone Flagship</span>
              )}
            </div>
            <h3 className="modal-title">{project.title}</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body hide-scrollbar">
          {/* Banner Image */}
          {project.image && (
            <div className="modal-banner-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="modal-banner-img"
              />
              <div className="modal-banner-gradient" />
            </div>
          )}

          {/* Action links */}
          <div className="modal-links-row">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Live Demonstration</span>
                <ExternalLink size={14} />
              </a>
            )}
            {project.sources?.map((src) => (
              <a
                key={src.label}
                href={src.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {src.provider === 'gitlab' ? <GitLabIcon className="w-4 h-4" /> : <GitHubIcon className="w-4 h-4" />}
                <span>{src.label}</span>
              </a>
            ))}
          </div>

          {/* Problem & Role */}
          <div className="modal-section">
            <div className="section-label">
              <Target size={18} className="icon-crimson" />
              <h4>Problem Statement</h4>
            </div>
            <p className="section-text">{project.problem}</p>
          </div>

          {/* Role & Contributions */}
          <div className="modal-section">
            <div className="section-label">
              <UserRound size={18} className="icon-crimson" />
              <h4>Key Contributions ({project.role})</h4>
            </div>
            <div className="contributions-list">
              {project.contributions.map((c, i) => (
                <div key={i} className="contribution-item">
                  <CheckCircle2 size={16} className="check-icon" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Challenge & Takeaway */}
          <div className="modal-grid-two">
            <div className="sub-box glass-panel">
              <div className="section-label">
                <Wrench size={16} className="icon-crimson" />
                <h4>Technical Challenge</h4>
              </div>
              <p className="section-text">{project.challenge}</p>
            </div>

            <div className="sub-box glass-panel">
              <div className="section-label">
                <Lightbulb size={16} className="icon-crimson" />
                <h4>Key Takeaway</h4>
              </div>
              <p className="section-text">{project.takeaway}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

const ProjectCard = ({ project, onOpenCaseStudy, index }) => {
  return (
    <motion.div
      className={`project-card glass-panel hover-glow-primary ${project.flagship ? 'is-flagship-card' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Project Thumbnail Image */}
      {project.image && (
        <div className="project-thumbnail-wrapper">
          <img
            src={project.image}
            alt={project.title}
            className="project-thumbnail-img"
            loading="lazy"
          />
          <div className="thumbnail-gradient-overlay" />
          {project.flagship && (
            <div className="flagship-floating-badge">
              <Sparkles size={13} />
              <span>Capstone Flagship</span>
            </div>
          )}
        </div>
      )}

      <div className="card-top-row">
        <span className="project-category">{project.category}</span>
        <div className="external-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="action-icon-link"
              title="Live Demo"
            >
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag-item">
            {tag}
          </span>
        ))}
      </div>

      <div className="card-bottom-actions">
        <button
          onClick={() => onOpenCaseStudy(project)}
          className="btn-case-study"
        >
          <BookOpenText size={16} />
          <span>Read Case Study</span>
        </button>

        <div className="source-links">
          {project.sources?.map((src) => (
            <a
              key={src.label}
              href={src.href}
              target="_blank"
              rel="noopener noreferrer"
              className="src-link"
              title={src.label}
            >
              {src.provider === 'gitlab' ? (
                <GitLabIcon className="w-4 h-4" />
              ) : (
                <GitHubIcon className="w-4 h-4" />
              )}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Featured Engineering Work</span>
          <h2 className="section-title">
            Flagship & <span className="text-gradient-crimson">Production Projects</span>
          </h2>
          <p className="section-intro">
            A balanced portfolio of full-stack web applications, graduation capstone systems, and AI integrations
            built with scalable architecture and production-ready technologies.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
