import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useLenis } from 'lenis/react';
import {
  ArrowUpRight,
  BookOpenText,
  CheckCircle2,
  ExternalLink,
  Layers3,
  Lightbulb,
  Target,
  UserRound,
  Wrench,
  X,
} from 'lucide-react';
import { GitHubIcon, GitLabIcon } from './BrandIcons';

const projects = [
  {
    title: 'MeGo',
    category: 'Capstone · Mobility platform',
    description:
      'A full vehicle-rental ecosystem with listings, bookings, contracts, violation reporting, administrative workflows, and role-based access.',
    image: '/project-mego.jpg',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'OAuth'],
    liveUrl: 'https://megofe.vercel.app',
    sources: [
      {
        label: 'Frontend source',
        href: 'https://gitlab.com/tainguyen4567/megofe',
        provider: 'gitlab',
      },
      {
        label: 'Backend source',
        href: 'https://gitlab.com/tainguyen4567/megobe',
        provider: 'gitlab',
      },
    ],
    role: 'Full-stack project contributor',
    problem:
      'Vehicle rental involves many connected steps, including discovery, booking, contracts, user roles, and issue reporting. The project brings these flows into one structured platform.',
    contributions: [
      'Implemented responsive vehicle discovery and booking interfaces.',
      'Worked with authentication, role-based access, contracts, and violation reporting.',
      'Connected frontend workflows with APIs and MongoDB data.',
    ],
    challenge:
      'Keeping multi-role booking states understandable while several workflows depend on the same rental record.',
    takeaway:
      'I learned to divide a large workflow into smaller states, reusable components, and clearer API interactions.',
  },
  {
    title: 'SmartFinance AI',
    category: 'Fintech · AI-assisted product',
    description:
      'A private financial workspace for transaction management, spending analytics, intelligent budgeting, Google OAuth, and focused decision-making.',
    image: '/project-smartfinance.jpg',
    tags: ['React', 'Node.js', 'MongoDB', 'AI', 'OAuth'],
    liveUrl: 'https://smart-finance-ai-nu.vercel.app/',
    sources: [
      {
        label: 'View source code',
        href: 'https://github.com/tainguyen4567/SmartFinanceAI',
        provider: 'github',
      },
    ],
    role: 'Full-stack project developer',
    problem:
      'Personal finance data can become difficult to understand when transactions, budgets, and spending patterns are managed separately.',
    contributions: [
      'Built transaction management, spending summaries, and budgeting interfaces.',
      'Integrated Google OAuth and protected user-specific financial data.',
      'Explored AI-assisted suggestions as part of the budgeting workflow.',
    ],
    challenge:
      'Presenting financial information clearly without making everyday actions feel complicated.',
    takeaway:
      'I gained practical experience with data visualization, private user flows, and turning raw records into useful summaries.',
  },
  {
    title: 'Co-Fitness',
    category: 'Health tech · Training platform',
    description:
      'A responsive fitness product for planning workouts, tracking exercise activity, following progress, and building sustainable training routines.',
    image: '/project-cofitness.jpg',
    tags: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    liveUrl: 'https://co-fitness-fe-sztj.vercel.app/',
    sources: [
      {
        label: 'Frontend source',
        href: 'https://gitlab.com/tainguyen4567/co-fitness_fe',
        provider: 'gitlab',
      },
      {
        label: 'Backend source',
        href: 'https://gitlab.com/tainguyen4567/co-fitness_be',
        provider: 'gitlab',
      },
    ],
    role: 'Full-stack project developer',
    problem:
      'Workout plans and exercise history need to remain easy to access during training, especially on smaller mobile screens.',
    contributions: [
      'Created responsive workout planning and activity tracking flows.',
      'Worked with exercise records, progress views, and reusable TypeScript components.',
      'Connected the interface with backend APIs and persistent user data.',
    ],
    challenge:
      'Designing tracking interactions that remain quick and readable while users are actively exercising.',
    takeaway:
      'I improved my TypeScript workflow and learned to prioritize mobile usability for task-focused interfaces.',
  },
];

const CaseStudyModal = ({ project, onClose }) => {
  const lenis = useLenis();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    lenis?.stop();
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      lenis?.start();
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [lenis, onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[10000] flex items-end justify-center bg-[#102c1d]/55 p-0 backdrop-blur-md sm:items-center sm:p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        data-lenis-prevent
        initial={{ opacity: 0, y: 54, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 34, scale: 0.98 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="case-study-panel relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-[2rem] border border-white/50 bg-[#f7fcf5] shadow-[0_35px_120px_rgba(11,45,26,0.3)] sm:rounded-[2rem]"
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close case study"
          className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/45 bg-[#173d2a]/70 text-white backdrop-blur-md transition hover:rotate-6 hover:bg-[#173d2a]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-56 overflow-hidden sm:h-72">
          <img
            src={project.image}
            alt=""
            width="1440"
            height="960"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#153a27]/75 via-[#153a27]/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/70">
              {project.category}
            </p>
            <h2
              id="case-study-title"
              className="mt-2 text-4xl font-semibold sm:text-5xl"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {project.title}
            </h2>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-4">
            {[
              { Icon: UserRound, label: 'My role', value: project.role },
              { Icon: Target, label: 'Project focus', value: project.problem },
            ].map(({ Icon, label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-[#34784c]/12 bg-[#eaf6eb] p-5"
              >
                <Icon className="h-5 w-5 text-[#34784c]" strokeWidth={1.7} />
                <p className="mt-4 text-[9px] font-black uppercase tracking-[0.16em] text-[#6a806f]">
                  {label}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#365743]">{value}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#52765d]">
              <Wrench className="h-4 w-4" />
              Main contributions
            </div>
            <div className="mt-5 space-y-3">
              {project.contributions.map((contribution) => (
                <div
                  key={contribution}
                  className="flex gap-3 rounded-2xl border border-[#34784c]/10 bg-white/75 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#43885a]" />
                  <p className="text-sm leading-6 text-[#4f6857]">{contribution}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#34784c]/12 bg-[#f1f8ef] p-5">
                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#6a806f]">
                  Main challenge
                </p>
                <p className="mt-3 text-sm leading-6 text-[#465f4d]">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-2xl border border-[#34784c]/12 bg-[#f1f8ef] p-5">
                <Lightbulb className="h-4 w-4 text-[#43885a]" />
                <p className="mt-3 text-[9px] font-black uppercase tracking-[0.16em] text-[#6a806f]">
                  What I learned
                </p>
                <p className="mt-3 text-sm leading-6 text-[#465f4d]">
                  {project.takeaway}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-[#34784c]/12 pt-6 sm:flex-row sm:flex-wrap">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f6540] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#28784b]"
              >
                <ExternalLink className="h-4 w-4" />
                Open live project
              </a>
              {project.sources.map(({ label, href, provider }) => {
                const SourceIcon = provider === 'github' ? GitHubIcon : GitLabIcon;

                return (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#34784c]/16 bg-white px-6 text-sm font-bold text-[#315e40] transition hover:-translate-y-0.5"
                >
                  <SourceIcon className="h-4 w-4" />
                  {label}
                </a>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
};

const ProjectTiltCard = ({ children, index, title }) => {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [3.5, -3.5]),
    { stiffness: 190, damping: 26, mass: 0.35 },
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-4, 4]),
    { stiffness: 190, damping: 26, mass: 0.35 },
  );

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const localX = (event.clientX - bounds.left) / bounds.width;
    const localY = (event.clientY - bounds.top) / bounds.height;
    pointerX.set(localX - 0.5);
    pointerY.set(localY - 0.5);
    event.currentTarget.style.setProperty('--spot-x', `${localX * 100}%`);
    event.currentTarget.style.setProperty('--spot-y', `${localY * 100}%`);
    event.currentTarget.style.setProperty('--media-x', `${(0.5 - localX) * 9}px`);
    event.currentTarget.style.setProperty('--media-y', `${(0.5 - localY) * 7}px`);
  };

  const resetTilt = (event) => {
    pointerX.set(0);
    pointerY.set(0);
    event.currentTarget.style.setProperty('--spot-x', '50%');
    event.currentTarget.style.setProperty('--spot-y', '30%');
    event.currentTarget.style.setProperty('--media-x', '0px');
    event.currentTarget.style.setProperty('--media-y', '0px');
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.68,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -7, scale: 1.012 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      aria-label={`${title} project`}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformPerspective: 1100,
      }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-[#34784c]/12 bg-[#fbfff9] shadow-[0_14px_36px_rgba(45,111,64,0.05)] transition-[border-color,box-shadow] hover:border-[#34784c]/25 hover:shadow-[0_30px_70px_rgba(45,111,64,0.14)] sm:flex-row lg:flex-col"
    >
      <span className="project-card-spotlight" aria-hidden="true" />
      {children}
    </motion.article>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section id="projects" className="journey-section relative overflow-hidden bg-[#edf8ee] px-5 py-24 sm:px-6 md:py-32">
    <motion.div
      aria-hidden="true"
      className="projects-canopy-light"
      initial={{ opacity: 0, x: '18%', rotate: 12 }}
      whileInView={{ opacity: 1, x: '0%', rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
    />

    <div className="relative mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.28 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-8">
          <div className="section-kicker">
            <span>P</span>
            <span>Selected work</span>
          </div>
          <h2 className="section-title mt-6">
            Products shaped by
            <span className="block italic text-[#568764]">real problems.</span>
          </h2>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <p className="text-sm leading-7 text-[#5d7464]">
            Selected full-stack projects spanning mobility, personal finance, and
            fitness—each designed for practical day-to-day use.
          </p>
        </div>
      </motion.div>

      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectTiltCard
            key={project.title}
            index={index}
            title={project.title}
          >
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[3/2] w-full shrink-0 overflow-hidden bg-[#d9ebdc] sm:aspect-auto sm:w-[42%] lg:aspect-[3/2] lg:w-full"
              aria-label={`Open ${project.title} live project`}
            >
              <img
                src={project.image}
                alt={`${project.title} project cover`}
                width="1440"
                height="960"
                loading="lazy"
                decoding="async"
                className="project-cover-image h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5" />
              <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-[#194e31]/35 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-[#1d5f3b]">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </a>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#657e6b]">
                  {project.category}
                </span>
                <span className="text-[10px] font-black text-[#7e9284]">
                  Details &amp; code
                </span>
              </div>

              <h3
                className="text-2xl font-semibold tracking-tight text-[#173d2a]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#5d7464]">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#34784c]/10 bg-[#e5f3e6] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#487054]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 border-t border-[#34784c]/12 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group/case inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#e6f3e7] px-3 text-[11px] font-extrabold text-[#1f5f3b] transition hover:bg-[#d6ead9]"
                >
                  <BookOpenText className="h-4 w-4 transition group-hover/case:-rotate-3" />
                  Case study
                </button>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#34784c]/12 px-3 text-[11px] font-extrabold text-[#1f5f3b] transition hover:bg-white"
                >
                  Live demo
                  <ArrowUpRight className="h-4 w-4 transition group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </div>
          </ProjectTiltCard>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#607966]">
        <Layers3 className="h-4 w-4" strokeWidth={1.7} />
        Product strategy · Interface design · Full-stack development
      </div>
    </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;
