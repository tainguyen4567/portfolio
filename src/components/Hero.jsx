import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  FileText,
  GraduationCap,
  Layers3,
  Mail,
} from 'lucide-react';
import { GitHubIcon, GitLabIcon } from './BrandIcons';
import { resumeConfig } from '../portfolioConfig';

const roles = [
  'Fresher Full-Stack Developer',
  'Junior Web Developer',
  'Open to Frontend & Backend Roles',
];

const highlights = [
  {
    Icon: GraduationCap,
    value: 'Recent graduate',
    label: 'Software Engineering',
  },
  {
    Icon: Code2,
    value: 'Full-stack',
    label: 'Primary focus',
  },
  {
    Icon: Layers3,
    value: 'Project-based',
    label: 'Hands-on experience',
  },
  {
    Icon: BriefcaseBusiness,
    value: 'Open to work',
    label: 'Fresher / junior roles',
  },
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const cardRotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [5, -5]),
    { stiffness: 180, damping: 24, mass: 0.35 },
  );
  const cardRotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-6, 6]),
    { stiffness: 180, damping: 24, mass: 0.35 },
  );

  const handleCardMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetCard = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
    if (reduceMotion) return undefined;
    const interval = window.setInterval(
      () => setRoleIndex((current) => (current + 1) % roles.length),
      3200,
    );
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section
      id="hero"
      className="editorial-grid relative min-h-[100svh] overflow-hidden bg-[#f6fcf4] px-5 pb-28 pt-28 sm:px-6 md:pb-20 md:pt-32"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[#286b43]/10" />
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#dff3d7]/65 blur-3xl" />
      <div className="absolute -right-28 top-20 h-80 w-80 rounded-full border border-[#4c9361]/12 bg-[#e6f7df]/45 shadow-[inset_0_0_80px_rgba(111,178,112,0.12)] sm:h-[28rem] sm:w-[28rem]" />
      <div className="absolute -right-10 top-40 h-48 w-48 rounded-full border border-[#4c9361]/14 sm:h-64 sm:w-64" />

      <div className="relative mx-auto grid min-h-[calc(100svh-13rem)] max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#4b7758]">
            <span className="h-px w-10 bg-[#4b7758]" />
            Fresher Developer · Full-Stack Portfolio
          </div>

          <h1
            className="max-w-4xl text-[clamp(4rem,12vw,8.6rem)] font-semibold leading-[0.84] tracking-[-0.055em] text-[#173d2a]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Nguyễn
            <span className="block pl-[0.22em] italic text-[#4f8a5e]">Tấn Tài</span>
          </h1>

          <div className="mt-8 flex min-h-8 items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-[#315c40] sm:text-base">
            <Code2 className="h-4 w-4" strokeWidth={1.8} />
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#587060] sm:text-lg">
            I am a recent Software Engineering graduate with hands-on experience
            building full-stack projects. I enjoy learning new technologies, solving
            practical problems, and improving my work through feedback. I am open to
            full-stack, frontend, or backend-focused web roles.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-[#1f6540] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_rgba(31,101,64,0.2)] transition hover:-translate-y-0.5 hover:bg-[#28784b]"
            >
              View selected work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-[#2d7047]/20 bg-white/65 px-7 py-3.5 text-sm font-bold text-[#173d2a] transition hover:border-[#2d7047]/40 hover:bg-white"
            >
              <Mail className="h-4 w-4" />
              Discuss an opportunity
            </a>
            {resumeConfig.isAvailable ? (
              <a
                href={resumeConfig.href}
                download={resumeConfig.downloadName}
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-[#2d7047]/20 bg-[#e3f2e4]/70 px-7 py-3.5 text-sm font-bold text-[#245e3b] transition hover:-translate-y-0.5 hover:border-[#2d7047]/40 hover:bg-white"
              >
                <Download className="h-4 w-4" />
                Download resume
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="The resume is being prepared and will be available here soon."
                className="inline-flex min-h-13 cursor-default items-center justify-center gap-3 rounded-full border border-dashed border-[#2d7047]/18 bg-[#e3f2e4]/45 px-7 py-3.5 text-sm font-bold text-[#587563]"
              >
                <FileText className="h-4 w-4" />
                Resume coming soon
              </span>
            )}
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="mr-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6c8272]">
              Find me
            </span>
            {[
              {
                href: 'https://github.com/tainguyen4567',
                label: 'GitHub',
                Icon: GitHubIcon,
              },
              {
                href: 'https://gitlab.com/tainguyen4567',
                label: 'GitLab',
                Icon: GitLabIcon,
              },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-[#2d7047]/16 bg-white/45 text-[#245e3b] transition hover:border-[#2d7047]/40 hover:bg-[#1f6540] hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
          onPointerMove={handleCardMove}
          onPointerLeave={resetCard}
          style={{
            rotateX: reduceMotion ? 0 : cardRotateX,
            rotateY: reduceMotion ? 0 : cardRotateY,
            transformPerspective: 1200,
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="hero-nature-halo" aria-hidden="true" />
          <div className="hero-leaf-slot hero-leaf-slot-one" aria-hidden="true">
            <motion.span
              className="hero-nature-leaf"
              animate={reduceMotion ? undefined : { rotate: [-5, 7, -5], y: [-5, 5, -5] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div className="hero-leaf-slot hero-leaf-slot-two" aria-hidden="true">
            <motion.span
              className="hero-nature-leaf"
              animate={reduceMotion ? undefined : { rotate: [4, -8, 4], y: [4, -5, 4] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div className="hero-leaf-slot hero-leaf-slot-three" aria-hidden="true">
            <motion.span
              className="hero-nature-leaf"
              animate={reduceMotion ? undefined : { rotate: [-3, 8, -3], y: [-3, 4, -3] }}
              transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div
            className="relative mx-auto max-w-[460px]"
            style={{ transform: 'translateZ(30px)' }}
          >
            <div className="absolute -left-4 top-8 hidden h-full w-full rounded-[2rem] border border-[#43855a]/14 bg-[#e7f5e7]/25 sm:block" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#3f8055]/16 bg-[#def0df] p-2 shadow-[0_30px_90px_rgba(50,119,71,0.16)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-[#d6e9d6]">
                <img
                  src="/profile.jpg"
                  alt="Portrait of Nguyễn Tấn Tài"
                  width="683"
                  height="1024"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top grayscale-[28%] contrast-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153a27]/68 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Open to junior software development roles
                  </div>
                  <p
                    className="text-2xl font-semibold"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Ready to learn,
                    <br />
                    build, and grow with a team.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative mx-auto mt-5 grid max-w-[460px] grid-cols-2 gap-3"
            style={{ transform: 'translateZ(14px)' }}
          >
            {highlights.map(({ Icon, value, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-[#32754b]/12 bg-white/75 p-3.5 shadow-[0_10px_26px_rgba(48,112,68,0.07)] backdrop-blur-sm"
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#32754b]/14 bg-[#edf8ed] text-[#286642]">
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#173d2a]">{value}</div>
                  <div className="text-[10px] font-medium text-[#6a806f]">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] font-bold uppercase tracking-[0.3em] text-[#66816e] md:flex">
        <span>Scroll to explore</span>
        <span className="h-px w-12 bg-[#2d7047]/25" />
      </div>
    </section>
  );
};

export default Hero;
