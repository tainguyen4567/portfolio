import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const navItems = [
  { label: 'Home', href: '#hero', icon: '🏠' },
  { label: 'About', href: '#about', icon: '🌅' },
  { label: 'Skills', href: '#skills', icon: '🌿' },
  { label: 'Experience', href: '#experience', icon: '🏔️' },
  { label: 'Projects', href: '#projects', icon: '🌊' },
  { label: 'Contact', href: '#contact', icon: '📞' },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 100], [0.8, 0.98]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navItems.map(item => item.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
      className="fixed top-0 w-full z-50 flex justify-center py-4 px-4"
    >
      <motion.div
        style={{ opacity: navOpacity }}
        className={`
          relative px-2 py-2 flex items-center gap-1 sm:gap-2 rounded-full
          transition-all duration-500
          ${isScrolled
            ? 'bg-white/80 border border-[rgba(79,119,45,0.15)] shadow-[0_4px_30px_rgba(79,119,45,0.08)]'
            : 'bg-white/40 border border-black/5'
          }
        `}
        style={{ backdropFilter: 'blur(20px)' }}
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`
              relative px-3.5 py-2 sm:px-5 rounded-full text-xs sm:text-sm font-semibold
              transition-all duration-300
              ${activeSection === item.href.slice(1)
                ? 'text-[#4f772d]'
                : 'text-gray-600 hover:text-[#31572c]'
              }
            `}
          >
            {activeSection === item.href.slice(1) && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'rgba(79, 119, 45, 0.08)',
                  border: '1px solid rgba(79, 119, 45, 0.15)',
                }}
                transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
              />
            )}
            <span className="relative z-10 hidden sm:inline">{item.label}</span>
            <span className="relative z-10 sm:hidden">{item.icon}</span>
          </a>
        ))}
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
