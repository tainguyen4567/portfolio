import { motion } from 'framer-motion';
import {
  Award,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

const experienceData = [
  {
    title: 'Full-Stack Project Developer',
    company: 'Personal and Team Projects',
    date: 'Project experience',
    description:
      'Built and deployed projects in mobility, personal finance, and fitness, practicing responsive interfaces, APIs, authentication, database design, teamwork, and iterative improvement.',
    Icon: Code2,
  },
  {
    title: 'Software Engineering Trainee',
    company: 'FPT Software',
    date: 'Industry training',
    description:
      'Completed structured on-the-job training in a professional software environment, strengthening delivery discipline, collaboration, technical communication, and development workflow.',
    Icon: BriefcaseBusiness,
  },
  {
    title: 'Software Engineering Graduate',
    company: 'FPT University Can Tho',
    date: 'Academic background',
    description:
      'Completed coursework and projects covering programming fundamentals, algorithms, software architecture, full-stack development, testing, project management, and user experience.',
    Icon: Workflow,
  },
];

const certifications = [
  {
    title: 'Academic Excellence Recognition',
    issuer: 'FPT University',
    type: 'Academic recognition',
    link: 'https://fap.fpt.edu.vn/temp/72a2ffda-7fb2-4dfc-a0c3-917273e64dec.pdf',
  },
  {
    title: 'On-the-Job Training — FPT Software',
    issuer: 'FPT Software',
    type: 'On-the-job training',
    link: 'https://fap.fpt.edu.vn/temp/aea7a77e-2898-49ef-be6d-2e2315df89e2.pdf',
  },
  {
    title: 'English Level 6 — Summit 2',
    issuer: 'FPT University',
    type: 'Language certificate',
    link: 'https://fap.fpt.edu.vn/temp/bfdf6e7c-e8e6-45f2-bb8b-1b9be8208ccf.pdf',
  },
  {
    title: 'User Experience Research and Design',
    issuer: 'Coursera',
    type: 'Specialization',
    link: 'https://coursera.org/share/1c30f3a3cfe0df098adbe87d55cac2e1',
  },
  {
    title: 'Project Management Principles and Practices',
    issuer: 'Coursera',
    type: 'Specialization',
    link: 'https://coursera.org/share/3e5a6565e95cd3eed1c4cc9c031bae55',
  },
  {
    title: 'Certified Ethical Emerging Technologist',
    issuer: 'CertNexus · Coursera',
    type: 'Professional certificate',
    link: 'https://coursera.org/share/13e22895f2877dec3e4a90ce13fbda51',
  },
  {
    title: 'Software Development Lifecycle',
    issuer: 'Coursera',
    type: 'Specialization',
    link: 'https://coursera.org/share/fce5563a8f5c17ae3843406bdc04449a',
  },
  {
    title: 'Web Design for Everybody',
    issuer: 'Coursera',
    type: 'Specialization',
    link: 'https://coursera.org/share/e7c003535799e62be741d194417a2df0',
  },
  {
    title: 'Academic Skills for University Success',
    issuer: 'Coursera',
    type: 'Specialization',
    link: 'https://coursera.org/share/a3d5c1210de93f4e56a0c1a7cdc07b65',
  },
];

const Experience = () => (
  <section id="experience" className="journey-section relative overflow-hidden bg-[#f9fff8] px-5 py-24 sm:px-6 md:py-32">
    <motion.div
      aria-hidden="true"
      className="experience-growth-line"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    />

    <div className="relative mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-12 lg:grid-cols-12 lg:gap-20"
      >
        <div className="lg:col-span-4">
          <div className="section-kicker">
            <span>E</span>
            <span>Experience</span>
          </div>
          <h2 className="section-title mt-6">
            Learning through
            <span className="block italic text-[#568764]">projects and training.</span>
          </h2>
          <p className="mt-7 text-base leading-8 text-[#5d7464]">
            My current experience comes from software projects, structured
            on-the-job training, university coursework, and continuous self-learning.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-[#34784c]/15">
            {experienceData.map(({ title, company, date, description, Icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.62,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid gap-5 border-b border-[#34784c]/15 py-7 sm:grid-cols-[64px_1fr] sm:py-8"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#34784c]/15 bg-[#edf8ed] text-[#286642]">
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3
                        className="text-xl font-semibold text-[#173d2a]"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        {title}
                      </h3>
                      <p className="mt-1 text-sm font-bold text-[#467756]">{company}</p>
                    </div>
                    <span className="shrink-0 text-[10px] font-black uppercase tracking-[0.15em] text-[#6c8372]">
                      {date}
                    </span>
                  </div>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5e7565]">
                    {description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="mt-24 border-t border-[#34784c]/15 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#52765d]">
              <Award className="h-4 w-4" strokeWidth={1.8} />
              Verified credentials
            </div>
            <h3
              className="mt-4 text-4xl font-semibold tracking-tight text-[#173d2a] md:text-5xl"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Certifications
            </h3>
          </div>
          <div className="flex items-center gap-3 text-sm text-[#5e7565]">
            <ShieldCheck className="h-5 w-5" strokeWidth={1.7} />
            A curated set of verified academic and professional credentials
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map(({ title, issuer, type, link }, index) => (
            <motion.a
              key={title}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.58,
                delay: (index % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex min-h-[210px] flex-col rounded-[1.5rem] border border-[#34784c]/12 bg-[#eef8ee] p-5 transition hover:-translate-y-1.5 hover:border-[#34784c]/28 hover:bg-white hover:shadow-[0_20px_46px_rgba(45,111,64,0.1)]"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#34784c]/15 bg-[#f8fff6] text-[#286642] transition group-hover:bg-[#2a7649] group-hover:text-white">
                  <Award className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <ExternalLink className="h-4 w-4 text-[#708578] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#286642]" />
              </div>

              <h4 className="mt-6 text-base font-extrabold leading-6 text-[#173d2a]">
                {title}
              </h4>
              <div className="mt-auto pt-5">
                <p className="text-xs font-bold text-[#477154]">{issuer}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#74887a]">
                  {type}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
