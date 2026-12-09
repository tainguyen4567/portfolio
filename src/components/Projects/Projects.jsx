import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import Disclosure from './ProjectDisclosure';
import TechIcon from '../BrandIcons/TechIcon';
import { defaultProjects } from '../../data/defaultPortfolioData';

export default function Projects({
  selectedTags = [],
  onSelectedTagsChange,
  t,
  language = 'en',
  projects = defaultProjects,
  sectionMeta,
}) {
  const [localTags, setLocalTags] = useState([]);
  const activeTags = onSelectedTagsChange ? selectedTags : localTags;
  const setActiveTags = onSelectedTagsChange || setLocalTags;
  const eyebrow = sectionMeta?.eyebrow?.[language] || t.projects.eyebrow;
  const title = sectionMeta?.title?.[language] || t.projects.title;
  const intro = sectionMeta?.intro?.[language] || t.projects.intro;

  const projectTags = useMemo(
    () => [...new Set(projects.flatMap((project) => project.tags || []))],
    [projects],
  );

  const visibleProjects = useMemo(
    () => [...projects]
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((project) => {
        const isVi = language === 'vi';
        return {
          ...project,
          meta: isVi ? (project.meta_vi || project.meta_en) : (project.meta_en || project.meta_vi),
          description: isVi ? (project.description_vi || project.description_en) : (project.description_en || project.description_vi),
          details: isVi
            ? (project.details_vi?.length ? project.details_vi : project.details_en)
            : (project.details_en?.length ? project.details_en : project.details_vi),
          matches: !activeTags.length || activeTags.some((tag) => (project.tags || []).includes(tag)),
        };
      }),
    [activeTags, language, projects],
  );

  const toggleTag = (tag) => setActiveTags((current) => (current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]));

  const resolveSourceLabel = (label) => {
    if (label === 'Frontend') return t.projects.frontend;
    if (label === 'Backend') return t.projects.backend;
    if (label === 'Mã nguồn' || label === 'Source code') return t.projects.source;
    return label;
  };

  return (
    <section className="section wrap" id="du-an">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        <button className="text-button" onClick={() => setActiveTags([])}>{t.projects.clear} <X size={15} /></button>
      </div>
      <div className="filter-chips" role="group" aria-label={t.projects.filter}>
        {projectTags.map((tag) => (
          <motion.button
            layout
            key={tag}
            className={activeTags.includes(tag) ? 'selected' : ''}
            aria-pressed={activeTags.includes(tag)}
            onClick={() => toggleTag(tag)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          >
            <TechIcon name={tag} size={14} />{tag}
          </motion.button>
        ))}
      </div>
      <p className="filter-count" aria-live="polite">
        {t.projects.count(visibleProjects.filter((project) => project.matches).length, projects.length, activeTags.length)}
      </p>
      <div className="disclosure-list">
        {visibleProjects.map((project) => {
          const links = [];
          if (project.url) links.push({ label: t.projects.demo, href: project.url });
          (project.sources || []).forEach((source) => {
            const label = Array.isArray(source) ? source[0] : source.label;
            const href = Array.isArray(source) ? source[1] : source.href;
            if (href) links.push({ label: resolveSourceLabel(label), href });
          });
          return (
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className={`project-wrap ${project.matches ? '' : 'dimmed'}`}
              key={project.id || project.name}
            >
              <Disclosure {...project} title={project.name} links={links} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
