import { motion } from 'framer-motion';
import {
  Bot,
  Code2,
  Database,
  Server,
  Smartphone,
  Wrench,
} from 'lucide-react';

const skillGroups = [
  {
    category: 'Frontend',
    Icon: Code2,
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'ReactJS',
      'Bootstrap',
      'Tailwind CSS',
      'Framer Motion',
    ],
  },
  {
    category: 'Backend',
    Icon: Server,
    items: ['NodeJS', 'Express', 'Java', 'C', 'Spring Boot'],
  },
  {
    category: 'Database',
    Icon: Database,
    items: ['MongoDB', 'MongoAtlas', 'SQL', 'NoSQL', 'pgAdmin'],
  },
  {
    category: 'Tools & DevOps',
    Icon: Wrench,
    items: ['Git', 'Docker', 'Postman', 'Swagger', 'Vercel', 'Render'],
  },
  {
    category: 'Mobile',
    Icon: Smartphone,
    items: ['Android Studio', 'Flutter', 'Dart'],
  },
  {
    category: 'AI workflow',
    Icon: Bot,
    items: ['Codex', 'Gemini', 'ChatGPT', 'Antigravity'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="journey-section relative overflow-hidden bg-[#eaf7ec] px-5 py-24 sm:px-6 md:py-32">
      <motion.div
        aria-hidden="true"
        className="skills-echo"
        initial={{ opacity: 0, scale: 0.65, rotate: 18 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <span />
        <span />
        <span />
      </motion.div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="section-kicker">
              <span>S</span>
              <span>Skills</span>
            </div>
            <h2 className="section-title mt-6">
              A practical toolkit for
              <span className="block italic text-[#568764]">full-stack projects.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm leading-7 text-[#5b7362]">
              A focused toolkit spanning interface engineering, backend systems,
              data, delivery, mobile development, and AI-assisted workflows.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ category, Icon, items }, index) => (
            <motion.article
              key={category}
              initial={{ opacity: 0, scale: 0.88, rotate: index % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.62,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex min-h-[270px] flex-col rounded-[1.6rem] border border-[#34784c]/12 bg-[#fbfff9] p-6 shadow-[0_12px_38px_rgba(47,112,65,0.04)] transition hover:-translate-y-1.5 hover:border-[#34784c]/25 hover:shadow-[0_22px_50px_rgba(47,112,65,0.11)]"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#34784c]/15 bg-[#edf8ed] text-[#27643f] transition group-hover:bg-[#2a7649] group-hover:text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#6c8272]">
                  Capability
                </span>
              </div>

              <h3
                className="mt-7 text-2xl font-semibold text-[#173d2a]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {category}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.82, y: 6 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.38,
                      delay: skillIndex * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-full border border-[#34784c]/10 bg-[#e4f3e5]/75 px-3 py-1.5 text-[11px] font-semibold text-[#476a53]"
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
