import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import Disclosure from './ProjectDisclosure';
import TechIcon from '../BrandIcons/TechIcon';
import projectList, { projectTags } from '../../data/projects';

const featuredOrder = ['MeGo', 'MovieTheater', 'MeBike', 'Co-Fitness'];


export default function Projects({ selectedTags = [], onSelectedTagsChange, t }) {
  const [localTags, setLocalTags] = useState([]);
  const activeTags = onSelectedTagsChange ? selectedTags : localTags;
  const setActiveTags = onSelectedTagsChange || setLocalTags;
  const visibleProjects = useMemo(() => [...projectList]
    .sort((a, b) => {
      const rank = (project) => {
        const index = featuredOrder.indexOf(project.name);
        return index === -1 ? featuredOrder.length : index;
      };
      return rank(a) - rank(b);
    })
    .map((project) => ({ ...project, ...t.projectsContent[project.name], matches: !activeTags.length || activeTags.some((tag) => project.tags.includes(tag)) })), [activeTags, t]);
  const toggleTag = (tag) => setActiveTags((current) => current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]);

  return <section className="section wrap" id="du-an">
    <div className="section-heading"><div><span className="eyebrow">{t.projects.eyebrow}</span><h2>{t.projects.title}</h2><p>{t.projects.intro}</p></div><button className="text-button" onClick={() => setActiveTags([])}>{t.projects.clear} <X size={15}/></button></div>
    <div className="filter-chips" role="group" aria-label={t.projects.filter}>{projectTags.map((tag) => <motion.button layout key={tag} className={activeTags.includes(tag)?'selected':''} aria-pressed={activeTags.includes(tag)} onClick={() => toggleTag(tag)} whileHover={{y:-2}} whileTap={{scale:.94}} transition={{type:'spring',stiffness:360,damping:22}}><TechIcon name={tag} size={14}/>{tag}</motion.button>)}</div>
    <p className="filter-count" aria-live="polite">{t.projects.count(visibleProjects.filter((project)=>project.matches).length, projectList.length, activeTags.length)}</p>
    <div className="disclosure-list">{visibleProjects.map((project)=><motion.div layout transition={{type:'spring',stiffness:280,damping:28}} className={`project-wrap ${project.matches?'':'dimmed'}`} key={project.name}><Disclosure {...project} title={project.name} links={[{label:t.projects.demo,href:project.url},...project.sources.map(([label,href])=>({label:label === 'Frontend' ? t.projects.frontend : label === 'Backend' ? t.projects.backend : t.projects.source,href}))]}/></motion.div>)}</div>
  </section>;
}
