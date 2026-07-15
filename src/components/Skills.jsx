import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';
import { SkillsScene } from './Scene3D';

const skillsData = [
  { category: 'Frontend', icon: '🌸', color: '#4f772d', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'ReactJS', 'Bootstrap 4', 'Tailwind CSS', 'Framer Motion'] },
  { category: 'Backend', icon: '🌳', color: '#31572c', items: ['NodeJS', 'Express', 'Java', 'C', 'Spring Boot'] },
  { category: 'Database', icon: '💎', color: '#0ea5e9', items: ['MongoDB', 'MongoAtlas', 'SQL', 'NoSQL', 'pgAdmin'] },
  { category: 'Tools & DevOps', icon: '🍃', color: '#e67e22', items: ['Git', 'Docker', 'Postman', 'Swagger', 'Vercel', 'Render'] },
  { category: 'Mobile', icon: '🌺', color: '#f472b6', items: ['Android Studio', 'Flutter', 'Dart'] },
  { category: 'AI Tools', icon: '✨', color: '#a78bfa', items: ['Codex', 'Gemini', 'ChatGPT', 'Antigravity'] },
];

const SkillCard = ({ group, index }) => {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale3d(1.04, 1.04, 1.04)`;
    const shine = card.querySelector('.shine');
    if (shine) {
      shine.style.background = `radial-gradient(circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(79,119,45,0.08) 0%, transparent 50%)`;
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (cardRef.current) cardRef.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale3d(1,1,1)';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.7, delay: index * 0.08, type: 'spring', bounce: 0.3 }}
    >
      <div ref={cardRef} onMouseMove={handleMouseMove} onMouseEnter={() => setHovered(true)} onMouseLeave={handleMouseLeave}
        className="p-6 rounded-2xl cursor-default h-full relative overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.75)',
          border: `1px solid rgba(79, 119, 45, 0.15)`,
          backdropFilter: 'blur(20px)',
          transition: 'transform 0.1s ease-out, box-shadow 0.4s ease',
          transformStyle: 'preserve-3d',
          boxShadow: `0 10px 30px rgba(79,119,45,0.04), inset 0 1px 0 rgba(255,255,255,0.6)`,
        }}>
        <div className="shine absolute inset-0 pointer-events-none z-20 transition-opacity" style={{ opacity: hovered ? 1 : 0 }} />
        <div className="absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 0%, ${group.color}10, transparent 50%)`, opacity: hovered ? 1 : 0 }} />

        <div className="flex items-center justify-between mb-5 relative z-10">
          <div className="flex items-center gap-2.5">
            <motion.span animate={hovered ? { rotate: [0, -10, 10, 0], scale: [1, 1.3, 1] } : {}} transition={{ duration: 0.5 }}
              className="text-2xl">{group.icon}</motion.span>
            <h3 className="text-lg font-bold" style={{ color: group.color }}>{group.category}</h3>
          </div>
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: `${group.color}10`, color: group.color, border: `1px solid ${group.color}20` }}>
            {group.items.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 relative z-10">
          {group.items.map((skill, sIdx) => (
            <motion.span key={skill}
              whileHover={{ scale: 1.15, y: -2 }}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-default transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.9)', border: `1px solid rgba(79, 119, 45, 0.1)`, color: '#2b3a2a' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = `${group.color}15`; e.currentTarget.style.borderColor = `${group.color}30`; e.currentTarget.style.color = group.color; e.currentTarget.style.boxShadow = `0 4px 15px ${group.color}10`; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.9)'; e.currentTarget.style.borderColor = `rgba(79, 119, 45, 0.1)`; e.currentTarget.style.color = '#2b3a2a'; e.currentTarget.style.boxShadow = 'none'; }}>
              {skill}
            </motion.span>
          ))}
        </div>

        {/* Bottom accent */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `linear-gradient(90deg, transparent, ${group.color}40, transparent)`, opacity: hovered ? 1 : 0, transition: 'opacity 0.3s' }} />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const totalSkills = skillsData.reduce((a, g) => a + g.items.length, 0);
  return (
    <section id="skills" className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f2f7f4 0%, #e8f5e9 40%, #f1f8e9 60%, #f2f7f4 100%)' }}>

      {/* 3D Background */}
      <div className="absolute inset-0 opacity-20">
        <SkillsScene />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full z-0"
        style={{ background: 'radial-gradient(circle, rgba(79,119,45,0.06) 0%, transparent 50%)', filter: 'blur(80px)' }} />

      <ParticleCanvas mode="leaves" density={12} />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span style={{ color: '#4f772d' }}>02.</span> <span className="text-[#132a13]">Skills Garden</span> <span className="text-3xl">🌿</span>
          </h2>
          <div className="flex justify-center gap-6 mb-14">
            <span className="text-gray-600 text-sm font-semibold">{totalSkills} technologies</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600 text-sm font-semibold">{skillsData.length} categories</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600 text-sm font-semibold">& growing 🌱</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillsData.map((group, idx) => <SkillCard key={group.category} group={group} index={idx} />)}
        </div>
      </div>
    </section>
  );
};

export default Skills;
