import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['0 1', '1 1'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [12, 0]);

  const stats = [
    { label: 'Year', value: '4th', icon: '🎓', color: '#4f772d' },
    { label: 'Major', value: 'SE', icon: '💻', color: '#0ea5e9' },
    { label: 'Projects', value: '3+', icon: '🚀', color: '#e67e22' },
    { label: 'Skills', value: '30+', icon: '🛠️', color: '#90a955' },
  ];

  const highlights = [
    { icon: '📚', text: 'Software Development Life Cycle', color: '#4f772d' },
    { icon: '🧠', text: 'Algorithms & Data Structures', color: '#0ea5e9' },
    { icon: '🌐', text: 'Full-Stack Web Development', color: '#e67e22' },
    { icon: '📱', text: 'Mobile App Development', color: '#90a955' },
  ];

  return (
    <section id="about" className="relative py-32 px-4 overflow-hidden" ref={ref}
      style={{ background: 'linear-gradient(180deg, #f2f7f4 0%, #e8f5e9 30%, #f1f8e9 50%, #e8f5e9 70%, #f2f7f4 100%)' }}>

      {/* Butterflies ambient effect */}
      <ParticleCanvas mode="butterflies" density={10} />

      {/* Sunrise */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(230,126,34,0.15) 0%, transparent 60%)', filter: 'blur(50px)' }} />
      <div className="absolute top-0 left-0 right-0 z-0" style={{ height: '200px' }}>
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,200 L0,120 Q360,20 720,100 Q1080,0 1440,80 L1440,200Z" fill="rgba(79,119,45,0.04)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div style={{ scale, opacity, perspective: 1200 }}>
          <motion.div style={{ rotateX, transformStyle: 'preserve-3d' }}>
            <h2 className="text-4xl md:text-6xl font-bold mb-10 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span style={{ color: '#e67e22' }}>01.</span> <span className="text-[#132a13]">About Me</span>
            </h2>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-3 mb-10 max-w-2xl mx-auto">
              {stats.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="text-center p-4 rounded-2xl transition-all duration-300 hover:scale-105 group cursor-default"
                  style={{ background: 'rgba(255,255,255,0.8)', border: `1px solid rgba(79,119,45,0.15)`, boxShadow: '0 8px 30px rgba(79,119,45,0.04)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${s.color}60`; e.currentTarget.style.boxShadow = `0 8px 25px ${s.color}15`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(79,119,45,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <div className="text-xl mb-1">{s.icon}</div>
                  <div className="text-xl font-black text-[#132a13]">{s.value}</div>
                  <div className="text-[10px] text-gray-600 uppercase tracking-wider">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Main card */}
            <div className="rounded-3xl relative overflow-hidden" style={{
              background: 'rgba(255, 255, 255, 0.75)',
              border: '1px solid rgba(79, 119, 45, 0.18)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(79,119,45,0.06)',
            }}>
              <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full" style={{ background: 'radial-gradient(circle, rgba(230,126,34,0.08), transparent 70%)', filter: 'blur(30px)' }} />
              <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full" style={{ background: 'radial-gradient(circle, rgba(79,119,45,0.06), transparent 70%)', filter: 'blur(30px)' }} />

              <div className="grid md:grid-cols-12 gap-0 relative z-10">
                {/* Profile column */}
                <div className="md:col-span-4 p-8 flex flex-col items-center justify-center gap-5"
                  style={{ borderRight: '1px solid rgba(79,119,45,0.1)' }}>
                  <motion.div className="relative group" whileHover={{ scale: 1.03 }}>
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className="absolute -inset-2 rounded-3xl" style={{ background: 'conic-gradient(from 0deg, #4f772d, #e67e22, #0ea5e9, #4f772d)', opacity: 0.25 }} />
                    <div className="absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-50 transition-opacity" style={{ background: 'conic-gradient(from 0deg, #4f772d, #e67e22, #0ea5e9, #4f772d)', filter: 'blur(10px)' }} />
                    <div className="relative w-36 h-36 rounded-3xl overflow-hidden" style={{ border: '2px solid rgba(79,119,45,0.2)' }}>
                      <img src="/profile.jpg" alt="Nguyễn Tấn Tài" className="w-full h-full object-cover object-top" />
                    </div>
                  </motion.div>
                  <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }}
                    className="py-1.5 px-4 rounded-full text-xs font-bold"
                    style={{ background: 'rgba(79,119,45,0.1)', border: '1px solid rgba(79,119,45,0.2)', color: '#4f772d' }}>
                    🎓 4th Year SE
                  </motion.div>
                  {/* Languages */}
                  <div className="w-full space-y-2 mt-2">
                    <div className="flex items-center gap-2 p-2.5 rounded-xl" style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(79,119,45,0.12)' }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#4f772d' }} />
                      <span className="text-xs text-[#132a13] font-bold">English</span>
                      <span className="text-[10px] text-gray-600 ml-auto">Proficient</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-xl" style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(230,126,34,0.12)' }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#e67e22' }} />
                      <span className="text-xs text-[#132a13] font-bold">Japanese</span>
                      <span className="text-[10px] text-gray-600 ml-auto">N5</span>
                    </div>
                  </div>
                </div>

                {/* Text column */}
                <div className="md:col-span-8 p-8 flex flex-col justify-center">
                  <motion.p initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: 0.2 }}
                    className="text-gray-800 text-base leading-relaxed mb-4">
                    I am a <span style={{ color: '#4f772d', fontWeight: 700 }}>4th-year Software Engineering student</span> at{' '}
                    <span style={{ color: '#e67e22', fontWeight: 700 }}>FPT University Can Tho</span>.
                    With a strong foundation in logical thinking and problem-solving,
                    I am proficient in modern web development and software engineering principles.
                  </motion.p>
                  <motion.p initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: 0.3 }}
                    className="text-gray-600 text-base leading-relaxed mb-6">
                    Seeking an internship to apply my knowledge, enhance skills, and gain hands-on experience in a fast-paced tech environment.
                  </motion.p>

                  {/* Highlight grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {highlights.map((h, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.08 }}
                        className="flex items-center gap-2.5 p-3 rounded-xl transition-all duration-300 group cursor-default"
                        style={{ background: 'rgba(255,255,255,0.9)', border: `1px solid rgba(79,119,45,0.1)` }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${h.color}40`; e.currentTarget.style.background = `${h.color}05`; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(79,119,45,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.9)'; }}>
                        <span className="text-lg">{h.icon}</span>
                        <span className="text-xs text-gray-800 font-bold">{h.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
