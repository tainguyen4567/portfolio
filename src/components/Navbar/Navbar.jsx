import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  House,
  Mail,
  PanelsTopLeft,
  Sparkles,
  UserRound,
  Menu,
  X,
} from 'lucide-react';
import './Navbar.scss';

const navItems = [
  { label: 'About', href: '#about', Icon: UserRound },
  { label: 'Education', href: '#education', Icon: Sparkles },
  { label: 'Experience', href: '#experience', Icon: BriefcaseBusiness },
  { label: 'Skills', href: '#skills', Icon: Sparkles },
  { label: 'Projects', href: '#projects', Icon: PanelsTopLeft },
  { label: 'Contact', href: '#contact', Icon: Mail },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Check if user has scrolled near the bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection('contact');
        return;
      }

      // Find current section in view
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (window.scrollY >= top - 220) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="portfolio-navbar-fixed" aria-label="Primary navigation">
      <div className={`navbar-container ${isScrolled ? 'scrolled' : ''}`}>
        {/* Brand Logo */}
        <a href="#about" className="brand-logo" aria-label="Nguyễn Tấn Tài — Portfolio">
          <img
            src="/logo-no-background.png"
            alt="TNT Logo"
            className="brand-logo-img"
          />
        </a>

        {/* Desktop Links */}
        <div className="nav-links-desktop">
          {navItems.map(({ label, href, Icon }) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={() => setActiveSection(href.slice(1))}
                className={`nav-link-item ${isActive ? 'active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="active-pill"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="nav-link-text">{label}</span>
              </a>
            );
          })}
        </div>

        {/* Available Badge */}
        <div className="status-badge-wrapper">
          <span className="status-badge">
            <span className="pulse-dot" />
            Available to Start
          </span>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mobile-drawer glass-panel"
        >
          <div className="mobile-drawer-links">
            {navItems.map(({ label, href, Icon }) => (
              <a
                key={href}
                href={href}
                onClick={() => {
                  setActiveSection(href.slice(1));
                  setMobileMenuOpen(false);
                }}
                className="mobile-drawer-item"
              >
                <Icon size={18} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
