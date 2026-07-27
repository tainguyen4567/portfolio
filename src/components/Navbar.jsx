import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  House,
  Mail,
  PanelsTopLeft,
  Sparkles,
  UserRound,
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#hero', Icon: House },
  { label: 'About', href: '#about', Icon: UserRound },
  { label: 'Skills', href: '#skills', Icon: Sparkles },
  { label: 'Experience', href: '#experience', Icon: BriefcaseBusiness },
  { label: 'Projects', href: '#projects', Icon: PanelsTopLeft },
  { label: 'Contact', href: '#contact', Icon: Mail },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.15, 0.35] },
    );

    const observedSections = new Set();
    let mutationObserver;
    const observeSections = () => {
      navItems.forEach(({ href }) => {
        const section = document.querySelector(href);
        if (section && !observedSections.has(section)) {
          observedSections.add(section);
          observer.observe(section);
        }
      });
      if (observedSections.size === navItems.length) mutationObserver?.disconnect();
    };

    observeSections();
    mutationObserver = new MutationObserver(observeSections);
    if (observedSections.size < navItems.length) {
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    let frameId;
    const handleScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 24);
        frameId = undefined;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: 'easeOut', delay: 0.15 }}
      aria-label="Primary navigation"
      className="fixed inset-x-0 bottom-3 md:bottom-auto md:top-4 z-50 px-3 sm:px-5 pointer-events-none"
    >
      <div
        className={`mx-auto flex w-fit max-w-full items-center rounded-[1.35rem] md:rounded-full p-1.5 pointer-events-auto transition-[background-color,border-color,box-shadow] duration-300 ${
          isScrolled
            ? 'bg-[#fbfff9]/95 border border-[#34784c]/15 shadow-[0_12px_38px_rgba(45,111,64,0.13)]'
            : 'bg-[#fbfff9]/82 border border-[#34784c]/10 shadow-[0_8px_28px_rgba(45,111,64,0.08)]'
        }`}
        style={{ backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
      >
        <a
          href="#hero"
          className="mr-1 hidden items-center gap-2 pl-3 pr-4 font-black tracking-tight text-[#173d2a] lg:flex"
          aria-label="Nguyễn Tấn Tài — Home"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#1f6540] text-sm text-white shadow-[0_6px_16px_rgba(31,101,64,0.2)]">T</span>
          <span>Tấn Tài</span>
        </a>

        <div className="flex items-center">
          {navItems.map(({ label, href, Icon }) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                aria-label={label}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-11 min-w-11 sm:min-w-12 items-center justify-center gap-2 rounded-2xl md:rounded-full px-2.5 sm:px-3.5 text-xs font-bold transition-colors ${
                  isActive ? 'text-white' : 'text-[#647d6b] hover:text-[#1f6540]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-2xl bg-[#1f6540] shadow-[0_6px_18px_rgba(31,101,64,0.2)] md:rounded-full"
                    transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                  />
                )}
                <Icon className="relative z-10 h-[18px] w-[18px] shrink-0" strokeWidth={2.2} />
                <span className="relative z-10 hidden md:inline">{label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
