import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  GraduationCap,
  ShieldCheck,
  Smartphone,
  Workflow,
  ExternalLink,
  Award,
  BookOpenCheck,
} from 'lucide-react';
import './About.scss';

const strengths = [
  {
    Icon: Workflow,
    title: 'Software Fundamentals',
    description: 'Clean code, requirement analysis, automated testing, and scalable architecture design.',
  },
  {
    Icon: BrainCircuit,
    title: 'Problem Solving',
    description: 'Structured algorithmic thinking grounded in data structures and performance optimization.',
  },
  {
    Icon: Code2,
    title: 'Backend & Full-Stack',
    description: 'Practical experience connecting resilient REST APIs, microservices, and databases.',
  },
  {
    Icon: Smartphone,
    title: 'Responsive & Accessible',
    description: 'Interfaces designed for seamless usability, high performance, and cross-device fluidity.',
  },
];

const certifications = [
  {
    title: 'Academic Excellence Recognition',
    issuer: 'FPT University',
    year: 'Honor Student',
    link: 'https://fap.fpt.edu.vn/temp/72a2ffda-7fb2-4dfc-a0c3-917273e64dec.pdf',
  },
  {
    title: 'On-the-Job Training Certificate',
    issuer: 'FPT Software Academy',
    year: 'OJT Graduate',
    link: 'https://fap.fpt.edu.vn/temp/aea7a77e-2898-49ef-be6d-2e2315df89e2.pdf',
  },
  {
    title: 'English Level 6 — Summit 2',
    issuer: 'FPT University',
    year: 'Proficient',
    link: 'https://fap.fpt.edu.vn/temp/bfdf6e7c-e8e6-45f2-bb8b-1b9be8208ccf.pdf',
  },
  {
    title: 'UX Research & Design Specialization',
    issuer: 'Coursera (Univ. of Michigan)',
    year: 'Specialization',
    link: 'https://www.coursera.org',
  },
];

const About = () => {
  return (
    <section id="education" className="about-section">
      <div className="about-container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Profile & Background</span>
          <h2 className="section-title">
            Education & <span className="text-gradient-crimson">Philosophy</span>
          </h2>
        </motion.div>

        {/* Education & Overview Grid */}
        <div className="education-grid">
          {/* Main Education Card */}
          <motion.div
            className="education-card glass-panel"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="glow-circle" />
            <div className="card-header">
              <div className="degree-info">
                <GraduationCap className="icon-grad" size={28} />
                <div>
                  <h3 className="degree-title">Software Engineering</h3>
                  <p className="university-name">FPT University Can Tho</p>
                </div>
              </div>
              <span className="period-badge">2022 — 2026</span>
            </div>

            <p className="card-desc">
              Strong focus on Backend Architecture, Object-Oriented Design, Database Systems,
              Distributed Systems, and Full-Stack Web Development.
            </p>

            <div className="quote-box">
              <p className="quote-text">
                “Committed to writing maintainable, resilient code and continuously learning modern software paradigms.”
              </p>
            </div>
          </motion.div>

          {/* Strengths Grid */}
          <motion.div
            className="strengths-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="strengths-grid">
              {strengths.map(({ Icon, title, description }, index) => (
                <div key={title} className="strength-card glass-panel hover-glow-primary">
                  <div className="icon-wrapper">
                    <Icon size={20} />
                  </div>
                  <h4 className="strength-title">{title}</h4>
                  <p className="strength-desc">{description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Certifications Row */}
        <div className="certifications-block">
          <h3 className="certs-heading">Certifications & Honors</h3>
          <div className="certs-scroller hide-scrollbar">
            {certifications.map(({ title, issuer, year, link }, idx) => (
              <motion.a
                key={title}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-card glass-panel hover-glow-primary"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div className="cert-top">
                  <Award className="cert-icon" size={24} />
                  <ExternalLink className="link-icon" size={14} />
                </div>
                <h4 className="cert-title">{title}</h4>
                <div className="cert-meta">
                  <span className="issuer">{issuer}</span>
                  <span className="year">{year}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
