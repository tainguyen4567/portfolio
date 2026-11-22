import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import About from './components/About/About';
import CommandPalette from './components/CommandPalette/CommandPalette';
import Contact from './components/Contact/Contact';
import Hero from './components/Hero/Hero';
import SiteHeader from './components/Navbar/Navbar';
import Skills from './components/Skills/Skills';
import ClickSpark from './components/ClickSpark/ClickSpark';
import { translations, navIds } from './data/translations';
import { projectTags } from './data/projects';
import './styles/portfolio-global.scss';

function Portfolio() {
  const [dark, setDark] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('du-an');
  const [language, setLanguage] = useState('en');
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === 'Escape') {
        setPaletteOpen(false);
      }
    };

    const onScroll = () => {
      const current = navIds.slice().reverse().find((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top < 150;
      });
      if (current) setActiveSection(current);
    };

    const onSpotlightMove = (event) => {
      if (reducedMotion || !(event.target instanceof Element)) return;
      const card = event.target.closest('.spotlight-card');
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--sx', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--sy', `${event.clientY - bounds.top}px`);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!reducedMotion) window.addEventListener('pointermove', onSpotlightMove, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
      if (!reducedMotion) window.removeEventListener('pointermove', onSpotlightMove);
    };
  }, [language]);

  const paletteItems = useMemo(() => [
    ...navIds.map((id, index) => [t.nav[index], id]),
    ...projectTags.map((tag) => [tag, 'du-an']),
  ].filter(([label]) => label.toLowerCase().includes(query.toLowerCase())).slice(0, 9), [query, t]);

  const jumpTo = (id, tag) => {
    if (tag) setSelectedTags((current) => current.includes(tag) ? current : [...current, tag]);
    setPaletteOpen(false);
    setQuery('');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('tantainguyen5342@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:tantainguyen5342@gmail.com';
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="new-portfolio" data-theme={dark ? 'dark' : 'light'}>
        <ClickSpark />
        <SiteHeader activeSection={activeSection} dark={dark} language={language} onToggleLanguage={() => setLanguage((value) => value === 'en' ? 'vi' : 'en')} onToggleTheme={() => setDark((value) => !value)} onOpenSearch={() => setPaletteOpen(true)} t={t} />
        <Hero t={t} language={language} />
        <Projects selectedTags={selectedTags} onSelectedTagsChange={setSelectedTags} t={t} />
        <Experience t={t} />
        <Skills t={t} />
        <About t={t} />
        <Contact copied={copied} onCopyEmail={copyEmail} t={t} />
        <CommandPalette
          open={paletteOpen}
          query={query}
          onQueryChange={setQuery}
          items={paletteItems}
          onOpen={() => setPaletteOpen(true)}
          onClose={setPaletteOpen}
          onSelect={jumpTo}
          projectTags={projectTags}
          t={t}
        />
      </main>
    </MotionConfig>
  );
}

export default Portfolio;
