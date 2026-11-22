import { motion } from 'framer-motion';
import TechIcon from '../BrandIcons/TechIcon';

const skillGroups = [
  { title: 'Ngôn ngữ lập trình', tone: 'purple', tags: ['JavaScript (ES6+)', 'TypeScript', 'Java'] },
  { title: 'Backend và kiến trúc', wide: true, tags: ['Node.js', 'Express.js (Core)', 'Spring Boot', 'RESTful APIs', 'Socket.IO', 'JWT', 'MVC'] },
  { title: 'Frontend', tone: 'lilac', tags: ['React.js', 'Vite', 'React Router', 'HTML5/CSS3'] },
  { title: 'Cơ sở dữ liệu và ORM', tags: ['MySQL', 'MongoDB (Mongoose)', 'PostgreSQL', 'JPA/Hibernate'] },
  { title: 'Công cụ và Cloud', tone: 'dark', tags: ['Git (GitHub/GitLab)', 'Postman', 'Swagger', 'Jira', 'Vercel', 'Render', 'Cloudflare', 'Cloudinary'] },
];

export default function Skills({ t }) {
  return (
    <section className="section wrap" id="ky-nang">
      <div className="section-heading"><div><span className="eyebrow">{t.skills.eyebrow}</span><h2>{t.skills.title}</h2><p>{t.skills.intro}</p></div></div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <motion.article whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} className={`skill-tile spotlight-card ${group.tone || ''} ${group.wide ? 'wide' : ''}`} key={group.title}>
            <h3>{t.skills.groups[skillGroups.indexOf(group)]}</h3>
            <div className="skill-chips">{group.tags.map((tag) => <span key={tag}><TechIcon name={tag} size={14} />{tag}</span>)}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
