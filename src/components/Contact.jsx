import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';
import { ContactScene } from './Scene3D';

const Contact = () => {
  return (
    <section id="contact" className="relative py-32 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f2f7f4 0%, #e8f5e9 30%, #e0f2fe 60%, #f2f7f4 100%)' }}>

      {/* 3D Background */}
      <div className="absolute inset-0 opacity-20">
        <ContactScene />
      </div>

      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full z-0"
        style={{ background: 'radial-gradient(circle, rgba(230,126,34,0.06) 0%, transparent 60%)', filter: 'blur(50px)' }} />

      <ParticleCanvas mode="fireflies" density={15} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span style={{ color: '#e67e22' }}>05.</span> <span className="text-[#132a13]">Get In Touch</span> <span className="text-3xl">🌙</span>
          </h2>
          <p className="text-gray-600 text-center max-w-md mx-auto mb-14 text-base">
            Let's connect, share ideas, and create wonderful solutions together.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 60, rotateX: 8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }} transition={{ duration: 1, type: 'spring', bounce: 0.2 }}
          style={{ perspective: 1200 }}>

          <div className="relative p-[1.5px] rounded-3xl"
            style={{ background: 'linear-gradient(135deg, rgba(79,119,45,0.3), rgba(14,165,233,0.2), rgba(230,126,34,0.15), rgba(79,119,45,0.1))' }}>
            <div className="rounded-3xl relative overflow-hidden"
              style={{ background: 'rgba(255, 255, 255, 0.75)', backdropFilter: 'blur(20px)' }}>

              <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full" style={{ background: 'radial-gradient(circle, rgba(79,119,45,0.06), transparent 70%)', filter: 'blur(30px)' }} />
              <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full" style={{ background: 'radial-gradient(circle, rgba(230,126,34,0.05), transparent 70%)', filter: 'blur(30px)' }} />

              <div className="grid md:grid-cols-12 gap-0 relative z-10">
                {/* Left — Info */}
                <div className="md:col-span-7 p-8 md:p-12" style={{ borderRight: '1px solid rgba(79,119,45,0.1)' }}>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#132a13]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Let's build something{' '}
                    <span style={{ background: 'linear-gradient(135deg, #4f772d, #0ea5e9, #e67e22)', backgroundSize: '200% auto', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'shimmer 4s linear infinite' }}>amazing</span>
                  </h3>
                  <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                    I'm actively seeking internship opportunities where I can contribute and grow.
                    Whether you have a question or a collaboration idea — let's talk!
                  </p>

                  <div className="space-y-3">
                    {[
                      { Icon: Phone, label: '0772 141 046', href: 'tel:0772141046', color: '#4f772d' },
                      { Icon: Mail, label: 'tantainguyen5342@gmail.com', href: 'mailto:tantainguyen5342@gmail.com', color: '#0ea5e9' },
                      { Icon: MapPin, label: 'Tra On, Vinh Long Province', href: null, color: '#e67e22' },
                    ].map((item) => {
                      const Tag = item.href ? 'a' : 'div';
                      return (
                        <Tag key={item.label} {...(item.href ? { href: item.href } : {})}
                          className="flex items-center gap-3 p-3 rounded-xl text-gray-700 transition-all duration-300 group"
                          style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(79,119,45,0.1)' }}
                          onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${item.color}30`; e.currentTarget.style.background = `${item.color}05`; }}
                          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(79,119,45,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.9)'; }}>
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: `${item.color}10`, border: `1px solid ${item.color}15` }}>
                            <item.Icon className="w-4 h-4" style={{ color: item.color }} />
                          </div>
                          <span className="text-sm font-bold group-hover:text-[#4f772d] transition-colors break-all">{item.label}</span>
                        </Tag>
                      );
                    })}
                  </div>

                  {/* Social */}
                  <div className="flex gap-2.5 mt-6">
                    {[
                      { href: 'https://github.com/tainguyen4567', label: 'GitHub', d: 'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z' },
                      { href: 'https://gitlab.com/tainguyen4567', label: 'GitLab', d: 'M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 01-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 014.82 2a.43.43 0 01.58 0c.05.05.09.11.11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0118.6 2a.43.43 0 01.58 0c.05.05.09.11.11.18l2.44 7.51L23 13.45a.84.84 0 01-.35.94z' },
                    ].map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-700 transition-all duration-300 hover:scale-110 hover:text-[#4f772d]"
                        style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(79,119,45,0.12)' }}>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.d} /></svg>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Right — CTA + Availability */}
                <div className="md:col-span-5 p-8 md:p-12 flex flex-col items-center justify-center gap-6 text-center">
                  {/* Availability badge */}
                  <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }}
                    className="flex items-center gap-2 py-2 px-5 rounded-full text-sm font-semibold"
                    style={{ background: 'rgba(79,119,45,0.08)', border: '1px solid rgba(79,119,45,0.2)' }}>
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#4f772d', boxShadow: '0 0 8px #4f772d' }} />
                    <span style={{ color: '#4f772d' }}>Available for Internship</span>
                  </motion.div>

                  <p className="text-gray-600 text-sm">
                    Ready to join your team and contribute from day one. Let's connect!
                  </p>

                  <a href="mailto:tantainguyen5342@gmail.com"
                    className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-2xl px-10 font-bold text-white w-full transition-all duration-300 hover:scale-105"
                    style={{ background: 'linear-gradient(135deg, #4f772d, #90a955)', boxShadow: '0 8px 25px rgba(79,119,45,0.2)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(79,119,45,0.3)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 8px 25px rgba(79,119,45,0.2)'; }}>
                    <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
                      <div className="relative h-full w-16 bg-white/20" />
                    </div>
                    <span className="flex items-center gap-2 text-base relative z-10">🌿 Say Hello</span>
                  </a>

                  <span className="text-gray-600 text-xs">Response within 24h ✨</span>

                  {/* Quick links */}
                  <div className="w-full pt-4 space-y-2" style={{ borderTop: '1px solid rgba(79,119,45,0.1)' }}>
                    <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">Quick Links</span>
                    <div className="flex flex-wrap justify-center gap-2 mt-2">
                      {['#about', '#skills', '#projects'].map((link) => (
                        <a key={link} href={link}
                          className="text-[11px] font-bold px-3 py-1.5 rounded-full transition-all text-gray-600 hover:text-[#4f772d]"
                          style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(79,119,45,0.1)' }}>
                          {link.replace('#', '').charAt(0).toUpperCase() + link.slice(2)}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <footer className="mt-20 text-center pb-6">
          <p className="text-gray-700 text-sm font-semibold">Designed & Built by <span className="text-[#4f772d] font-bold">Nguyễn Tấn Tài</span> 🌿</p>
          <p className="mt-1 text-gray-500 text-xs font-semibold">Nature-Inspired Portfolio • 2026</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
