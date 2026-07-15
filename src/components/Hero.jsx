import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleCanvas from './ParticleCanvas';
import { HeroScene } from './Scene3D';

gsap.registerPlugin(ScrollTrigger);

const roles = ['Software Engineer', 'Full-Stack Developer', 'Problem Solver', 'Creative Thinker'];

const Hero = () => {
  const containerRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const treesY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const fogOpacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 0.8]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => setRoleIndex((p) => (p + 1) % roles.length), 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-mt-1', { y: 40 }, { y: -30, ease: 'none', scrollTrigger: { trigger: containerRef.current, start: 'top top', end: 'bottom top', scrub: 1 } });
      gsap.fromTo('.hero-mt-2', { y: 20 }, { y: -50, ease: 'none', scrollTrigger: { trigger: containerRef.current, start: 'top top', end: 'bottom top', scrub: 1 } });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #e0f2fe 0%, #ecfdf5 35%, #f2f7f4 70%, #dcfce7 100%)' }}>

      {/* 3D WebGL Scene */}
      <HeroScene />

      {/* Sun glow / sky light */}
      <div className="absolute inset-0 z-[1]" style={{
        background: 'radial-gradient(circle at 50% 20%, rgba(254,240,138,0.4) 0%, transparent 60%), radial-gradient(circle at 10% 30%, rgba(134,239,172,0.2) 0%, transparent 50%)'
      }} />

      {/* Parallax Mountains (Light Theme Colors) */}
      <div className="hero-mt-1 absolute bottom-0 left-0 right-0 z-[5]" style={{ height: '35%' }}>
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <defs>
            <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path d="M0,400 L0,280 Q120,140 240,220 Q360,80 480,190 Q600,40 720,160 Q840,60 960,140 Q1080,30 1200,120 Q1320,70 1440,180 L1440,400Z" fill="url(#m1)" />
        </svg>
      </div>
      <div className="hero-mt-2 absolute bottom-0 left-0 right-0 z-[6]" style={{ height: '28%' }}>
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <defs>
            <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d="M0,300 L0,220 Q180,90 360,180 Q540,40 720,140 Q900,20 1080,110 Q1260,50 1440,150 L1440,300Z" fill="url(#m2)" />
        </svg>
      </div>

      {/* Fresh Green Trees */}
      <motion.div style={{ y: treesY }} className="absolute bottom-0 left-0 right-0 z-[7]">
        <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="w-full" style={{ height: '160px' }}>
          <path d="M20,180 L40,70 L60,180Z" fill="#1b4332" />
          <path d="M50,180 L75,35 L100,180Z" fill="#2d6a4f" />
          <path d="M100,180 L125,55 L150,180Z" fill="#40916c" />
          <path d="M190,180 L210,60 L230,180Z" fill="#1b4332" />
          <path d="M280,180 L310,25 L340,180Z" fill="#2d6a4f" />
          <path d="M400,180 L430,40 L460,180Z" fill="#40916c" />
          <path d="M560,180 L590,20 L620,180Z" fill="#1b4332" />
          <path d="M700,180 L730,30 L760,180Z" fill="#2d6a4f" />
          <path d="M850,180 L880,15 L910,180Z" fill="#40916c" />
          <path d="M1000,180 L1030,35 L1060,180Z" fill="#1b4332" />
          <path d="M1100,180 L1130,25 L1160,180Z" fill="#2d6a4f" />
          <path d="M1250,180 L1280,40 L1310,180Z" fill="#40916c" />
          <path d="M1370,180 L1400,30 L1430,180Z" fill="#1b4332" />
          <rect x="0" y="165" width="1440" height="20" fill="#132a13" />
        </svg>
      </motion.div>

      {/* Sunlit Fog / Morning Mist */}
      <motion.div style={{ opacity: fogOpacity }} className="absolute bottom-[10%] left-0 right-0 z-[8] h-32">
        <div className="fog-layer" style={{ background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.9) 0%, transparent 80%)' }} />
      </motion.div>

      {/* ===== CONTENT ===== */}
      <motion.div style={{ y: textY, opacity: textOpacity }}
        className="relative z-[10] px-4 w-full max-w-6xl mx-auto">

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Main Text Content */}
          <div className="lg:col-span-3 text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.3 }}>
              <span className="inline-block py-2 px-6 rounded-full text-sm mb-6 font-semibold"
                style={{ background: 'rgba(79,119,45,0.08)', border: '1px solid rgba(79,119,45,0.2)', color: '#4f772d', boxShadow: '0 4px 15px rgba(79,119,45,0.06)' }}>
                🌿 Welcome to my Forest
              </span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.5 }}
              className="text-5xl sm:text-6xl md:text-8xl font-black mb-4 tracking-tighter leading-[0.9]"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-[#132a13]">Nguyễn</span><br />
              <span style={{ background: 'linear-gradient(135deg, #31572c 0%, #4f772d 30%, #e67e22 70%, #0ea5e9 100%)', backgroundSize: '200% auto', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'shimmer 5s linear infinite' }}>Tấn Tài</span>
            </motion.h1>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }} className="h-9 mb-8 flex items-center lg:justify-start justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.h2 key={roleIndex}
                  initial={{ y: 30, opacity: 0, filter: 'blur(8px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -30, opacity: 0, filter: 'blur(8px)' }}
                  transition={{ duration: 0.5 }}
                  className="text-lg md:text-xl font-bold tracking-widest uppercase" style={{ color: '#4f772d' }}>
                  {roles[roleIndex]}
                </motion.h2>
              </AnimatePresence>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }} className="flex flex-col sm:flex-row lg:justify-start justify-center gap-4">
              <a href="#contact" className="group px-8 py-3.5 rounded-full font-bold text-white hover:scale-105 transition-all hover:shadow-[0_8px_30px_rgba(79,119,45,0.3)]"
                style={{ background: 'linear-gradient(135deg, #4f772d, #90a955)' }}>
                <span className="flex items-center justify-center gap-2">🌱 Contact Me</span>
              </a>
              <a href="#projects" className="px-8 py-3.5 rounded-full font-bold hover:scale-105 transition-all text-[#4f772d]"
                style={{ border: '2px solid rgba(79,119,45,0.3)', background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(10px)' }}>🌲 View Projects</a>
            </motion.div>

            {/* Social Links */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
              className="flex lg:justify-start justify-center gap-3 mt-6">
              {[
                { href: 'https://github.com/tainguyen4567', label: 'GitHub', d: 'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z' },
                { href: 'https://gitlab.com/tainguyen4567', label: 'GitLab', d: 'M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 01-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 014.82 2a.43.43 0 01.58 0c.05.05.09.11.11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0118.6 2a.43.43 0 01.58 0c.05.05.09.11.11.18l2.44 7.51L23 13.45a.84.84 0 01-.35.94z' },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-gray-700 transition-all duration-300 hover:scale-110 hover:text-[#4f772d]"
                  style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(79,119,45,0.15)', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.d} /></svg>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Side Info Cards */}
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="lg:col-span-2 hidden lg:flex flex-col gap-4">
            {[
              { icon: '🎓', title: 'FPT University', sub: 'Software Engineering • Year 4', color: '#4f772d' },
              { icon: '🚀', title: '3+ Projects', sub: 'MeGo • SmartFinance AI • Co-Fitness', color: '#0ea5e9' },
              { icon: '🛠️', title: '30+ Technologies', sub: 'React • Node.js • MongoDB • Docker', color: '#e67e22' },
              { icon: '🌍', title: 'Bilingual', sub: 'English (Proficient) • Japanese (N5)', color: '#90a955' },
            ].map((card, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 40, rotateY: -15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 1.2 + i * 0.15, duration: 0.7, type: 'spring' }}
                className="flex items-center gap-4 p-4 rounded-2xl group cursor-default transition-all duration-300 hover:-translate-x-1"
                style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(79,119,45,0.12)', backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(79,119,45,0.04)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${card.color}60`; e.currentTarget.style.boxShadow = `0 8px 30px ${card.color}15`; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(79,119,45,0.12)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div className="text-2xl w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${card.color}10` }}>{card.icon}</div>
                <div>
                  <div className="text-[#132a13] font-bold text-sm">{card.title}</div>
                  <div className="text-gray-600 text-xs mt-0.5">{card.sub}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[10] flex flex-col items-center gap-2">
        <span className="text-gray-600 text-[10px] tracking-[0.3em] uppercase font-bold">Explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity }}
          className="w-5 h-9 rounded-full flex justify-center pt-2" style={{ border: '2px solid rgba(79,119,45,0.4)' }}>
          <motion.div animate={{ opacity: [0.3, 1, 0.3], height: ['4px', '8px', '4px'] }}
            transition={{ duration: 2.5, repeat: Infinity }} className="w-1 rounded-full" style={{ background: '#4f772d' }} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
