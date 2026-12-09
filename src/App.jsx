import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import About from './components/About/About';
import CommandPalette from './components/CommandPalette/CommandPalette';
import Contact from './components/Contact/Contact';
import CustomSection from './components/CustomSection/CustomSection';
import Hero from './components/Hero/Hero';
import SiteHeader from './components/Navbar/Navbar';
import Skills from './components/Skills/Skills';
import ClickSpark from './components/ClickSpark/ClickSpark';
import { translations, navIds } from './data/translations';
import { defaultProjects, defaultSiteData } from './data/defaultPortfolioData';
import { fetchPortfolioBundle } from './services/portfolioService';
import './styles/portfolio-global.scss';

const AdminPage = lazy(() => import('./pages/AdminPage'));

function PortfolioHome() {
  const [dark, setDark] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('du-an');
  const [language, setLanguage] = useState('en');
  const [projects, setProjects] = useState(defaultProjects);
  const [siteData, setSiteData] = useState(defaultSiteData);
  const t = translations[language];

  useEffect(() => {
    let active = true;
    fetchPortfolioBundle({ includeHidden: false }).then((bundle) => {
      if (!active) return;
      setProjects(bundle.projects);
      setSiteData(bundle.siteData);
      if (bundle.siteData.theme?.defaultMode === 'dark') setDark(true);
      if (bundle.siteData.theme?.defaultLanguage === 'vi') setLanguage('vi');
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (siteData.branding?.siteTitle) {
      document.title = siteData.branding.siteTitle;
    }
  }, [siteData.branding?.siteTitle]);

  const navItems = useMemo(() => {
    const sections = siteData.sections || defaultSiteData.sections;
    const base = [
      { id: 'du-an', visible: sections.projects?.visible !== false, label: sections.projects?.navLabel?.[language] || t.nav[0] },
      { id: 'kinh-nghiem', visible: sections.experience?.visible !== false, label: sections.experience?.navLabel?.[language] || t.nav[1] },
      { id: 'ky-nang', visible: sections.skills?.visible !== false, label: sections.skills?.navLabel?.[language] || t.nav[2] },
      { id: 'gioi-thieu', visible: sections.about?.visible !== false, label: sections.about?.navLabel?.[language] || t.nav[3] },
      { id: 'lien-he', visible: sections.contact?.visible !== false, label: sections.contact?.navLabel?.[language] || t.nav[4] },
    ].filter((item) => item.visible);

    const customNav = (siteData.customSections || [])
      .filter((sec) => sec.isVisible !== false && sec.showInNav)
      .map((sec) => ({
        id: sec.id || 'custom-section',
        label: sec.title?.[language] || sec.title?.vi || sec.title?.en || 'Section',
      }));

    return [...base, ...customNav];
  }, [language, siteData.customSections, siteData.sections, t.nav]);

  useEffect(() => {
    document.documentElement.lang = language;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollIds = navItems.map((item) => item.id);

    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === 'Escape') {
        setPaletteOpen(false);
      }
    };

    const onScroll = () => {
      const current = (scrollIds.length ? scrollIds : navIds).slice().reverse().find((id) => {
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
  }, [language, navItems]);

  const projectTags = useMemo(
    () => [...new Set(projects.flatMap((project) => project.tags || []))],
    [projects],
  );

  const paletteItems = useMemo(() => [
    ...navItems.map((item) => [item.label, item.id]),
    ...projectTags.map((tag) => [tag, 'du-an']),
  ].filter(([label]) => label.toLowerCase().includes(query.toLowerCase())).slice(0, 9), [navItems, projectTags, query]);

  const jumpTo = (id, tag) => {
    if (tag) setSelectedTags((current) => (current.includes(tag) ? current : [...current, tag]));
    setPaletteOpen(false);
    setQuery('');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = async (email = siteData.contact?.email || 'tantainguyen5342@gmail.com') => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const themePalette = dark
    ? (siteData.theme?.dark || defaultSiteData.theme.dark)
    : (siteData.theme?.light || defaultSiteData.theme.light);

  const dynamicThemeStyle = {
    '--bg': themePalette.bg,
    '--card': themePalette.card,
    '--ink': themePalette.ink,
    '--muted': themePalette.muted,
    '--line': themePalette.line,
    '--accent': themePalette.accent,
    '--accent-dark': themePalette.accentDark,
    '--lilac': themePalette.lilac,
    '--lilac-ink': themePalette.lilacInk,
    '--soft': themePalette.soft,
    ...(siteData.theme?.showDotGrid === false ? { backgroundImage: 'none' } : {}),
  };

  const renderCustomSections = (placement) => (siteData.customSections || [])
    .filter((section) => section.isVisible !== false && (section.placement || 'after-about') === placement)
    .map((section) => <CustomSection key={section.id} section={section} language={language} />);

  const sectionsMeta = siteData.sections || defaultSiteData.sections;

  return (
    <MotionConfig reducedMotion="user">
      <main className="new-portfolio" data-theme={dark ? 'dark' : 'light'} style={dynamicThemeStyle}>
        {siteData.theme?.showClickSpark !== false ? <ClickSpark /> : null}
        <SiteHeader
          activeSection={activeSection}
          dark={dark}
          language={language}
          onToggleLanguage={() => setLanguage((value) => (value === 'en' ? 'vi' : 'en'))}
          onToggleTheme={() => setDark((value) => !value)}
          onOpenSearch={() => setPaletteOpen(true)}
          t={t}
          navItems={navItems}
          logoUrl={siteData.branding?.logoUrl}
        />
        <Hero
          t={t}
          language={language}
          heroData={siteData.hero}
          resume={siteData.resume}
          identityData={siteData.identityCard}
          showAurora={siteData.theme?.showAurora !== false}
        />
        {renderCustomSections('after-hero')}
        {sectionsMeta.projects?.visible !== false ? (
          <Projects
            selectedTags={selectedTags}
            onSelectedTagsChange={setSelectedTags}
            t={t}
            language={language}
            projects={projects}
            sectionMeta={sectionsMeta.projects}
          />
        ) : null}
        {renderCustomSections('after-projects')}
        {sectionsMeta.experience?.visible !== false ? (
          <Experience
            t={t}
            language={language}
            experienceData={siteData.experience}
            sectionMeta={sectionsMeta.experience}
          />
        ) : null}
        {renderCustomSections('after-experience')}
        {sectionsMeta.skills?.visible !== false ? (
          <Skills
            t={t}
            language={language}
            skillsData={siteData.skills}
            sectionMeta={sectionsMeta.skills}
          />
        ) : null}
        {renderCustomSections('after-skills')}
        {sectionsMeta.about?.visible !== false ? (
          <About
            t={t}
            language={language}
            aboutData={siteData.about}
            sectionMeta={sectionsMeta.about}
          />
        ) : null}
        {renderCustomSections('after-about')}
        <Contact
          copied={copied}
          onCopyEmail={copyEmail}
          t={t}
          language={language}
          contactData={siteData.contact}
          branding={siteData.branding}
          showContactCard={sectionsMeta.contact?.visible !== false}
        />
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route
          path="/admin"
          element={(
            <Suspense fallback={<div style={{ padding: 32, fontFamily: 'sans-serif' }}>Đang tải trang quản trị...</div>}>
              <AdminPage />
            </Suspense>
          )}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
