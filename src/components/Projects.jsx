import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';

const projectsData = [
  {
    title: 'MeGo',
    description: 'A comprehensive vehicle rental platform — my capstone project (đồ án). Features include vehicle listing, booking management, contract handling, violation reporting, and full admin dashboard with role-based access.',
    image: null,
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'OAuth'],
    liveUrl: 'https://megofe.vercel.app',
    featured: true,
    emoji: '🚗',
    gradient: 'linear-gradient(135deg, #4f772d, #90a955)',
    badge: '🎓 Capstone Project',
  },
  {
    title: 'SmartFinance AI',
    description: 'An intelligent AI-powered finance tracking platform with Google OAuth, transaction management, spending analytics, smart budgeting, and privacy mode for secure financial management.',
    image: null,
    tags: ['React', 'Node.js', 'MongoDB', 'AI', 'OAuth'],
    liveUrl: 'https://smart-finance-ai-nu.vercel.app/',
    featured: true,
    emoji: '💰',
    gradient: 'linear-gradient(135deg, #e67e22, #fbbf24)',
    badge: '🤖 AI-Powered',
  },
  {
    title: 'Co-Fitness',
    description: 'A comprehensive fitness platform with workout tracking, exercise planning, and a beautiful responsive UI designed for fitness enthusiasts to track progress and achieve goals.',
    image: '/cofitness-preview.png',
    tags: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    liveUrl: 'https://co-fitness-fe-sztj.vercel.app/',
    featured: true,
    emoji: '💪',
    gradient: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
    badge: '⭐ Featured',
  },
];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    card.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) scale3d(1.02, 1.02, 1.02)`;
    const shine = card.querySelector('.card-shine');
    if (shine) {
      shine.style.background = `radial-gradient(circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(79,119,45,0.06) 0%, transparent 60%)`;
      shine.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1200px) rotateY(0) rotateX(0) scale3d(1, 1, 1)';
      const shine = cardRef.current.querySelector('.card-shine');
      if (shine) shine.style.opacity = '0';
    }
  };

  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateX: 5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: index * 0.15, type: 'spring', bounce: 0.25 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-3xl overflow-hidden group"
        style={{
          background: 'rgba(255, 255, 255, 0.75)',
          border: '1px solid rgba(79, 119, 45, 0.15)',
          backdropFilter: 'blur(20px)',
          transition: 'transform 0.12s ease-out, box-shadow 0.5s ease, border-color 0.5s ease',
          transformStyle: 'preserve-3d',
          boxShadow: '0 20px 50px rgba(0,0,0,0.03)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 30px 60px rgba(79,119,45,0.06), 0 0 40px rgba(79,119,45,0.04)';
          e.currentTarget.style.borderColor = 'rgba(79,119,45,0.3)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.03)';
          e.currentTarget.style.borderColor = 'rgba(79, 119, 45, 0.15)';
        }}
      >
        <div className="card-shine absolute inset-0 z-30 pointer-events-none opacity-0 transition-opacity duration-300" />

        <div className="absolute top-6 right-6 z-20">
          <span className="text-white text-xs font-bold py-2 px-5 rounded-full"
            style={{ background: project.gradient, boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            {project.badge}
          </span>
        </div>

        <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
          {/* Visual */}
          <div className="relative lg:w-1/2 h-64 lg:h-auto min-h-[280px] overflow-hidden flex items-center justify-center"
            style={{ background: 'rgba(79, 119, 45, 0.03)' }}>
            {project.image ? (
              <>
                <div className="absolute inset-0 z-10 opacity-0 lg:opacity-100"
                  style={{ background: isEven ? 'linear-gradient(to right, transparent 60%, rgba(255,255,255,0.95))' : 'linear-gradient(to left, transparent 60%, rgba(255,255,255,0.95))' }} />
                <img src={project.image} alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
              </>
            ) : (
              <div className="relative flex items-center justify-center w-full h-full">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-48 h-48 rounded-full"
                  style={{ background: `conic-gradient(from 0deg, ${project.gradient.includes('#4f772d') ? 'rgba(79,119,45,0.12)' : project.gradient.includes('#e67e22') ? 'rgba(230,126,34,0.12)' : 'rgba(14,165,233,0.12)'}, transparent, ${project.gradient.includes('#4f772d') ? 'rgba(79,119,45,0.12)' : project.gradient.includes('#e67e22') ? 'rgba(230,126,34,0.12)' : 'rgba(14,165,233,0.12)'})`, filter: 'blur(20px)' }}
                />
                <motion.span
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-[80px] md:text-[100px] relative z-10 drop-shadow-lg select-none">
                  {project.emoji}
                </motion.span>
              </div>
            )}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.4) 0%, transparent 50%)' }} />
          </div>

          {/* Info */}
          <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center relative z-10">
            <motion.h3
              className="text-3xl md:text-4xl font-bold text-[#132a13] mb-4 transition-colors duration-300"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="group-hover:opacity-0 transition-opacity duration-300 inline">{project.emoji}</span>{' '}
              <span className="group-hover:text-[#4f772d] transition-colors duration-300">{project.title}</span>
            </motion.h3>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <span key={tag} className="text-[10px] font-bold py-1.5 px-3.5 rounded-full tracking-wider uppercase"
                  style={{ background: 'rgba(79,119,45,0.06)', border: '1px solid rgba(79,119,45,0.12)', color: '#4f772d' }}>
                  {tag}
                </span>
              ))}
            </div>

            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-bold text-white hover:scale-105 transition-all duration-300 w-fit"
              style={{ background: project.gradient, boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(79,119,45,0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)'; }}>
              🌐 Live Demo
              <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: project.gradient }} />
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="relative py-32 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f2f7f4 0%, #e0f7fa 30%, #e1f5fe 60%, #f2f7f4 100%)' }}>

      {/* Ocean ambient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-0 opacity-10">
        <div className="wave-bg" />
        <div className="wave-bg" style={{ animationDelay: '2s', bottom: '10px' }} />
      </div>

      {/* Depth glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.06) 0%, transparent 60%)', filter: 'blur(80px)' }} />

      <ParticleCanvas mode="bubbles" density={15} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span style={{ color: '#0ea5e9' }}>04.</span>{' '}
            <span className="text-[#132a13]">Projects</span>{' '}
            <span className="text-3xl">🌊</span>
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-20 text-lg">
            Each project is a journey — built with passion, purpose, and a love for clean code.
          </p>
        </motion.div>

        <div className="space-y-12">
          {projectsData.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
  
