import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  Code2,
  Workflow,
  Calendar,
  ExternalLink,
  Award,
  CheckCircle2,
} from 'lucide-react';
import './Experience.scss';

const experienceData = [
  {
    title: 'Full-Stack Project Developer',
    organization: 'Capstone & Production-Grade Projects',
    period: '2024 — Present',
    type: 'Project Engineering',
    description:
      'Architected and delivered full-stack applications in mobility, fintech, and health (MeGo, SmartFinance AI). Implemented role-based access control, secure OAuth authentication, RESTful APIs, and MongoDB schemas.',
    highlights: [
      'Modular backend services with Node.js, Express, and JWT security',
      'Clean state management, async caching, and responsive frontend UX',
      'Continuous deployment pipelines using Vercel, Render, and GitLab CI',
    ],
    Icon: Code2,
  },
  {
    title: 'Software Engineering Trainee',
    organization: 'FPT Software Academy',
    period: 'Industry Training',
    type: 'On-the-Job Training',
    description:
      'Participated in structured enterprise software development workflows. Practiced Agile/Scrum ceremonies, code review discipline, enterprise testing standards, and effective technical communication.',
    highlights: [
      'Standardized Git workflows, branching strategies, and pull request reviews',
      'Backend development and database query optimization',
      'Collaborative problem solving in simulated enterprise environments',
    ],
    Icon: BriefcaseBusiness,
  },
  {
    title: 'Software Engineering Student',
    organization: 'FPT University Can Tho',
    period: '2022 — 2026',
    type: 'Academic Excellence',
    description:
      'Mastered software engineering principles, algorithms, data structures, object-oriented design patterns, database management systems (SQL/NoSQL), and cloud concepts.',
    highlights: [
      'Honor Student recognition for Academic Excellence',
      'Active contributor to academic software showcases',
      'English Level 6 (Summit 2) professional communication proficiency',
    ],
    Icon: Workflow,
  },
];

const courseraSpecializations = [
  {
    title: 'User Experience Research and Design',
    issuer: 'Coursera · Univ. of Michigan',
    link: 'https://coursera.org/share/1c30f3a3cfe0df098adbe87d55cac2e1',
  },
  {
    title: 'Project Management Principles and Practices',
    issuer: 'Coursera · UC Irvine',
    link: 'https://coursera.org/share/3e5a6565e95cd3eed1c4cc9c031bae55',
  },
  {
    title: 'Software Development Lifecycle (SDLC)',
    issuer: 'Coursera · Univ. of Minnesota',
    link: 'https://coursera.org/share/fce5563a8f5c17ae3843406bdc04449a',
  },
  {
    title: 'Certified Ethical Emerging Technologist',
    issuer: 'CertNexus · Coursera',
    link: 'https://coursera.org/share/13e22895f2877dec3e4a90ce13fbda51',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Career Journey</span>
          <h2 className="section-title">
            Experience & <span className="text-gradient-crimson">Milestones</span>
          </h2>
        </motion.div>

        {/* Timeline Layout */}
        <div className="timeline-wrapper">
          <div className="timeline-line" />

          <div className="timeline-items">
            {experienceData.map((item, index) => {
              const { Icon, title, organization, period, type, description, highlights } = item;
              return (
                <motion.div
                  key={title}
                  className="timeline-item"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: index * 0.1 }}
                >
                  <div className="timeline-node">
                    <div className="node-dot" />
                  </div>

                  <div className="timeline-content glass-panel hover-glow-primary">
                    <div className="content-header">
                      <div className="role-group">
                        <div className="icon-badge">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="role-title">{title}</h3>
                          <p className="org-name">{organization}</p>
                        </div>
                      </div>
                      <div className="meta-badges">
                        <span className="type-badge">{type}</span>
                        <span className="period-badge">
                          <Calendar size={12} />
                          {period}
                        </span>
                      </div>
                    </div>

                    <p className="role-description">{description}</p>

                    <div className="highlights-list">
                      {highlights.map((h, i) => (
                        <div key={i} className="highlight-row">
                          <CheckCircle2 size={15} className="check-icon" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Additional Continuous Learning Block */}
        <motion.div
          className="specializations-box glass-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="spec-header">
            <Award className="spec-icon" size={24} />
            <div>
              <h3 className="spec-title">Specialized Certifications</h3>
              <p className="spec-sub">Verified credentials from international academic institutions</p>
            </div>
          </div>

          <div className="spec-grid">
            {courseraSpecializations.map((spec) => (
              <a
                key={spec.title}
                href={spec.link}
                target="_blank"
                rel="noopener noreferrer"
                className="spec-item"
              >
                <div>
                  <h4 className="item-title">{spec.title}</h4>
                  <p className="item-issuer">{spec.issuer}</p>
                </div>
                <ExternalLink size={14} className="spec-link-icon" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
