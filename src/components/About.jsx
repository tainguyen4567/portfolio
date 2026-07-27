import { motion } from 'framer-motion';
import {
  BrainCircuit,
  BookOpenCheck,
  Code2,
  ShieldCheck,
  Smartphone,
  UsersRound,
  Workflow,
} from 'lucide-react';

const professionalSignals = [
  { label: 'Mindset', value: 'Ready to learn', Icon: BookOpenCheck },
  { label: 'Technical focus', value: 'Full-stack', Icon: Code2 },
  { label: 'Collaboration', value: 'Team-oriented', Icon: UsersRound },
  { label: 'Work attitude', value: 'Responsible', Icon: ShieldCheck },
];

const strengths = [
  {
    Icon: Workflow,
    title: 'Software fundamentals',
    description: 'Requirements, implementation, testing, and basic deployment workflows.',
  },
  {
    Icon: BrainCircuit,
    title: 'Problem solving',
    description: 'Structured thinking grounded in algorithms and data structures.',
  },
  {
    Icon: Code2,
    title: 'Full-stack projects',
    description: 'Practical experience connecting interfaces, APIs, and databases.',
  },
  {
    Icon: Smartphone,
    title: 'Responsive interfaces',
    description: 'Layouts designed to remain clear and usable across common devices.',
  },
];

const About = () => (
  <section id="about" className="journey-section relative overflow-hidden bg-[#fbfff9] px-5 py-24 sm:px-6 md:py-32">
    <motion.div
      aria-hidden="true"
      className="about-orbit"
      initial={{ opacity: 0, scale: 0.72, rotate: -24 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <span />
      <span />
    </motion.div>

    <div className="relative mx-auto max-w-7xl">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="section-kicker">
            <span>A</span>
            <span>About</span>
          </div>
          <h2 className="section-title mt-6">
            A practical foundation,
            <span className="block italic text-[#568764]">ready to grow.</span>
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-[#597062]">
            I recently completed Software Engineering at FPT University Can Tho.
            Most of my experience comes from academic, team, and personal projects
            where I practiced building complete applications and working through
            real development challenges.
          </p>

          <div className="mt-8 border-l border-[#36784d]/22 pl-6">
            <p
              className="text-xl leading-8 text-[#244b34]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              “I am looking for a team where I can contribute what I know, receive
              practical feedback, and continue improving as a developer.”
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="rounded-[2rem] border border-[#377b4f]/12 bg-[#eef8ee] p-5 shadow-[0_24px_70px_rgba(53,121,72,0.07)] sm:p-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {strengths.map(({ Icon, title, description }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.58,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group rounded-2xl border border-[#377b4f]/10 bg-white/80 p-5 transition hover:-translate-y-1 hover:border-[#377b4f]/25 hover:shadow-[0_18px_42px_rgba(45,113,65,0.1)]"
                >
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-[#377b4f]/15 bg-[#f3fbf2] text-[#286642] transition group-hover:bg-[#2a7649] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <h3 className="font-bold text-[#173d2a]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#617669]">{description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {professionalSignals.map(({ Icon, value, label }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.88, y: 12 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-[#377b4f]/10 bg-[#dff1e1]/65 p-4"
                >
                  <Icon className="mb-4 h-4 w-4 text-[#3d7950]" strokeWidth={1.8} />
                  <div className="text-base font-extrabold tracking-tight text-[#173d2a]">
                    {value}
                  </div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#67806e]">
                    {label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
