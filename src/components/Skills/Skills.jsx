import { motion } from 'framer-motion';
import {
  Bot,
  Code2,
  Database,
  Server,
  Smartphone,
  Wrench,
  Cpu,
} from 'lucide-react';
import './Skills.scss';

const skillGroups = [
  {
    category: 'Backend & Systems',
    Icon: Server,
    colorAccent: 'crimson',
    items: ['NodeJS', 'Express', 'Java', 'Spring Boot', 'C', 'REST APIs', 'JWT/OAuth'],
  },
  {
    category: 'Frontend & UI',
    Icon: Code2,
    colorAccent: 'tertiary',
    items: [
      'ReactJS',
      'JavaScript (ES6+)',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'HTML5/CSS3/SCSS',
      'Responsive Design',
    ],
  },
  {
    category: 'Databases & Storage',
    Icon: Database,
    colorAccent: 'secondary',
    items: ['MongoDB', 'MongoAtlas', 'PostgreSQL', 'pgAdmin', 'SQL / NoSQL', 'Schema Design'],
  },
  {
    category: 'Tools, DevOps & Cloud',
    Icon: Wrench,
    colorAccent: 'crimson',
    items: ['Git & GitHub/GitLab', 'Docker', 'Postman', 'Swagger', 'Vercel', 'Render'],
  },
  {
    category: 'Mobile Development',
    Icon: Smartphone,
    colorAccent: 'tertiary',
    items: ['Android Studio', 'Flutter', 'Dart', 'Mobile UI Patterns'],
  },
  {
    category: 'AI Workflow & Engineering',
    Icon: Bot,
    colorAccent: 'crimson',
    items: ['Antigravity', 'Gemini AI', 'ChatGPT', 'Codex', 'Prompt Engineering'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-left">
            <span className="section-subtitle">Technical Stack</span>
            <h2 className="section-title">
              Core Capabilities & <span className="text-gradient-crimson">Technologies</span>
            </h2>
          </div>
          <div className="header-right">
            <p className="header-desc">
              Comprehensive toolkit spanning backend system engineering, modern reactive frontend,
              database architecture, and intelligent developer workflows.
            </p>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skillGroups.map(({ category, Icon, colorAccent, items }, index) => (
            <motion.article
              key={category}
              className="skill-group-card glass-panel hover-glow-primary"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="card-top">
                <div className={`icon-wrapper accent-${colorAccent}`}>
                  <Icon size={22} />
                </div>
                <span className="capability-tag">Specialization</span>
              </div>

              <h3 className="category-title">{category}</h3>

              <div className="skill-tags">
                {items.map((skill, sIdx) => (
                  <motion.span
                    key={skill}
                    className="skill-tag"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.3,
                      delay: sIdx * 0.02 + index * 0.05,
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
