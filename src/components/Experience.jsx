import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const experienceData = [
  {
    title: 'Software Engineering Student',
    company: 'FPT University Can Tho',
    date: '10/2022 - Present',
    description: '4th-year student majoring in Software Engineering. Gaining deep understanding of SDLC, algorithms, and full-stack development.',
    icon: '🎓',
    color: '#4f772d',
  },
  {
    title: 'Team Project Member',
    company: 'Academic Projects',
    date: 'Various',
    description: 'Collaborated on several team projects including MeGo (vehicle rental platform), Co-Fitness, and SmartFinance AI — gaining real-world experience in software development, version control, and teamwork.',
    icon: '👥',
    color: '#0ea5e9',
  },
  {
    title: 'Event Volunteer',
    company: 'University Events',
    date: 'Various',
    description: 'Volunteered in various school events, improving my communication and organizational skills, as well as building strong relationships with peers.',
    icon: '🤝',
    color: '#e67e22',
  },
  {
    title: 'Certifications',
    company: 'Professional Development',
    date: '2022 - Present',
    icon: '📜',
    color: '#a78bfa',
    items: [
      { text: 'FPT University Certification', issuer: 'FPT University', link: 'https://fap.fpt.edu.vn/temp/5d042c31-a8ff-4cc6-ac37-a7cdb9c9459a.pdf' },
      { text: 'FPT University Certification', issuer: 'FPT University', link: 'https://fap.fpt.edu.vn/temp/6f785c70-c9df-43b3-897d-0293cc8c6853.pdf' },
    ],
  },
];

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

  return (
    <section id="experience" className="relative py-32 px-4 overflow-hidden" ref={ref}
      style={{ background: 'linear-gradient(180deg, #f2f7f4 0%, #e0f2fe 40%, #e8f5e9 70%, #f2f7f4 100%)' }}>

      {/* Water glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[900px] rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(14,165,233,0.12) 0%, transparent 60%)', filter: 'blur(80px)' }} />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span style={{ color: '#0ea5e9' }}>03.</span>{' '}
            <span className="text-[#132a13]">Experience River</span>{' '}
            <span className="text-3xl">🏔️</span>
          </h2>
          <p className="text-gray-600 text-center max-w-xl mx-auto mb-20 text-lg">
            My journey through education, collaboration, and growth.
          </p>
        </motion.div>

        <div className="relative">
          {/* River line */}
          <motion.div
            className="absolute left-6 md:left-1/2 md:-translate-x-[1.5px] top-0 bottom-0 w-[3px] origin-top"
            style={{
              scaleY,
              background: 'linear-gradient(180deg, rgba(14,165,233,0) 0%, rgba(14,165,233,0.3) 10%, rgba(2,132,199,0.6) 30%, rgba(14,165,233,0.7) 50%, rgba(2,132,199,0.6) 70%, rgba(14,165,233,0.3) 90%, rgba(14,165,233,0) 100%)',
              boxShadow: '0 0 15px rgba(14,165,233,0.3)',
            }}
          />

          <div className="space-y-16 md:space-y-24">
            {experienceData.map((item, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                {/* River node with pulse */}
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
                    className="relative"
                  >
                    {/* Pulse ring */}
                    <div className="absolute -inset-2 rounded-full animate-ping"
                      style={{ background: `${item.color}20`, animationDuration: '3s' }} />
                    {/* Node */}
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs relative"
                      style={{
                        background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)`,
                        boxShadow: `0 0 20px ${item.color}40`,
                        color: 'white'
                      }}>
                      {item.icon}
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -80 : 80, filter: 'blur(12px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, type: 'spring', bounce: 0.2 }}
                  className={`w-full md:w-5/12 ml-16 md:ml-0 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 text-left'}`}
                >
                  <div className="p-8 rounded-3xl group transition-all duration-500 hover:-translate-y-2 relative overflow-hidden" style={{
                    background: 'rgba(255, 255, 255, 0.75)',
                    border: `1px solid rgba(79, 119, 45, 0.15)`,
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 15px 45px rgba(0,0,0,0.03)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${item.color}40`;
                    e.currentTarget.style.boxShadow = `0 25px 50px rgba(79,119,45,0.08)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `rgba(79, 119, 45, 0.15)`;
                    e.currentTarget.style.boxShadow = '0 15px 45px rgba(0,0,0,0.03)';
                  }}>
                    {/* Hover glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                      style={{ background: `radial-gradient(circle at ${idx % 2 === 0 ? '100%' : '0%'} 0%, ${item.color}08, transparent 60%)` }} />

                    <span className="text-xs font-bold mb-3 block tracking-wider uppercase relative z-10" style={{ color: item.color }}>
                      {item.date}
                    </span>
                    <h3 className="text-2xl font-bold text-[#132a13] mb-2 transition-colors duration-300 relative z-10"
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      {item.title}
                    </h3>
                    <h4 className="text-base text-gray-600 font-semibold mb-4 relative z-10">{item.company}</h4>

                    {item.description && (
                      <p className="text-gray-700 leading-relaxed relative z-10 text-sm">{item.description}</p>
                    )}

                    {item.items && (
                      <div className="space-y-2.5 mt-3 relative z-10">
                        {item.items.map((subItem, sIdx) => (
                          <a key={sIdx} href={subItem.link} target="_blank" rel="noopener noreferrer"
                            className="flex items-center justify-between p-3.5 rounded-2xl transition-all duration-300 group/item"
                            style={{ background: 'rgba(255,255,255,0.9)', border: `1px solid rgba(79, 119, 45, 0.1)` }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${item.color}30`; e.currentTarget.style.background = `${item.color}05`; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = `rgba(79, 119, 45, 0.1)`; e.currentTarget.style.background = 'rgba(255,255,255,0.9)'; }}>
                            <div className="flex flex-col">
                              <span className="text-gray-800 font-bold text-xs">{subItem.text}</span>
                              <span className="text-gray-500 text-[10px] mt-0.5">{subItem.issuer}</span>
                            </div>
                            <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover/item:text-[#4f772d] transition-colors flex-shrink-0 ml-4" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
