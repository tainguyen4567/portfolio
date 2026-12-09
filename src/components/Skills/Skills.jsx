import { motion } from 'framer-motion';
import TechIcon from '../BrandIcons/TechIcon';
import { defaultSiteData } from '../../data/defaultPortfolioData';

export default function Skills({ t, language = 'en', skillsData = defaultSiteData.skills, sectionMeta }) {
  const skillGroups = skillsData?.length ? skillsData : defaultSiteData.skills;
  const eyebrow = sectionMeta?.eyebrow?.[language] || t.skills.eyebrow;
  const title = sectionMeta?.title?.[language] || t.skills.title;
  const intro = sectionMeta?.intro?.[language] || t.skills.intro;

  return (
    <section className="section wrap" id="ky-nang">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.article
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className={`skill-tile spotlight-card ${group.tone || ''} ${group.wide ? 'wide' : ''}`}
            key={group.id || index}
          >
            <h3>{group.title?.[language] || group.title?.vi || t.skills.groups[index] || ''}</h3>
            <div className="skill-chips">
              {(group.tags || []).map((tag) => (
                <span key={tag}><TechIcon name={tag} size={14} />{tag}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
