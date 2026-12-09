import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

export default function SiteHeader({
  activeSection,
  dark,
  language,
  onToggleLanguage,
  onToggleTheme,
  onOpenSearch,
  t,
  navItems,
  logoUrl = '/logo-ntt-tech.png',
}) {
  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label={language === 'en' ? 'Main navigation' : 'Điều hướng chính'}>
        <a className="wordmark" href="#top" aria-label={language === 'en' ? 'Back to top' : 'Về đầu trang'}>
          <img src={logoUrl || '/logo-ntt-tech.png'} alt="Logo" />
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <motion.a key={item.id} href={`#${item.id}`} className={activeSection === item.id ? 'active' : ''} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
              {item.label}
            </motion.a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="language-toggle" onClick={onToggleLanguage} aria-label={language === 'en' ? 'Switch language to Vietnamese' : 'Chuyển ngôn ngữ sang tiếng Anh'} title={language === 'en' ? 'Switch to Vietnamese' : 'Switch to English'}>{language.toUpperCase()}</button>
          <motion.button className="icon-button" whileTap={{ rotate: 25, scale: 0.9 }} transition={{ type: 'spring', stiffness: 320, damping: 15 }} onClick={onToggleTheme} aria-label={dark ? t.themeLight : t.themeDark}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </motion.button>
          <motion.button className="search-button" whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} onClick={onOpenSearch}>
            <span>{t.search}</span><kbd>Ctrl K</kbd>
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
