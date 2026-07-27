import { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const motionProfiles = {
  seed: {
    rotateX: [48, 0, -28],
    rotateY: [-10, 8, -6],
    rotateZ: [-3, 0, 2],
    scale: [0.7, 1.05, 0.86],
    y: [62, 0, -42],
  },
  ripple: {
    rotateX: [72, 58, 46],
    rotateY: [0, 0, 0],
    rotateZ: [-8, 0, 8],
    scale: [0.74, 1.08, 0.78],
    y: [48, 0, -36],
  },
  vine: {
    rotateX: [22, 0, -18],
    rotateY: [-18, 5, 16],
    rotateZ: [-5, 2, 7],
    scale: [0.76, 1.02, 0.82],
    y: [54, 0, -46],
  },
  canopy: {
    rotateX: [58, 0, -52],
    rotateY: [-12, 12, -10],
    rotateZ: [3, -2, -6],
    scale: [0.68, 1.1, 0.74],
    y: [68, 0, -58],
  },
  sunrise: {
    rotateX: [34, 0, -22],
    rotateY: [0, 0, 0],
    rotateZ: [0, 0, 0],
    scale: [0.72, 1.04, 0.9],
    y: [78, -4, -40],
  },
};

const FloatingLeaf = ({
  className,
  duration = 5,
  delay = 0,
  isActive,
  direction = 1,
}) => (
  <div className={`transition-leaf-slot ${className}`}>
    <motion.span
      className="transition-leaf"
      animate={
        isActive
          ? {
              rotate: [-4 * direction, 7 * direction, -4 * direction],
              y: [-3, 4, -3],
            }
          : undefined
      }
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  </div>
);

const NatureArtwork = ({ variant, isActive }) => {
  if (variant === 'seed') {
    return (
      <>
        <div className="transition-seed-ground" />
        <div className="transition-seed">
          <span />
        </div>
        <div className="transition-sprout-stem" />
        <FloatingLeaf className="seed-leaf-left" isActive={isActive} />
        <FloatingLeaf
          className="seed-leaf-right"
          duration={5.8}
          delay={0.4}
          direction={-1}
          isActive={isActive}
        />
        <span className="nature-pollen pollen-seed-one" />
        <span className="nature-pollen pollen-seed-two" />
      </>
    );
  }

  if (variant === 'ripple') {
    return (
      <>
        <div className="transition-ripple ripple-one" />
        <div className="transition-ripple ripple-two" />
        <div className="transition-ripple ripple-three" />
        <div className="transition-dewdrop" />
        <span className="nature-pollen pollen-ripple-one" />
        <span className="nature-pollen pollen-ripple-two" />
        <span className="nature-pollen pollen-ripple-three" />
      </>
    );
  }

  if (variant === 'vine') {
    return (
      <>
        <div className="transition-vine-line" />
        <FloatingLeaf className="vine-leaf-one" isActive={isActive} />
        <FloatingLeaf
          className="vine-leaf-two"
          duration={5.7}
          direction={-1}
          isActive={isActive}
        />
        <FloatingLeaf
          className="vine-leaf-three"
          duration={4.6}
          delay={0.5}
          isActive={isActive}
        />
        <FloatingLeaf
          className="vine-leaf-four"
          duration={6.2}
          delay={0.8}
          direction={-1}
          isActive={isActive}
        />
      </>
    );
  }

  if (variant === 'canopy') {
    return (
      <>
        <div className="canopy-depth-ring canopy-depth-back" />
        <div className="canopy-depth-ring canopy-depth-front" />
        <FloatingLeaf className="canopy-leaf-one" isActive={isActive} />
        <FloatingLeaf
          className="canopy-leaf-two"
          duration={5.6}
          direction={-1}
          isActive={isActive}
        />
        <FloatingLeaf
          className="canopy-leaf-three"
          duration={4.7}
          delay={0.6}
          isActive={isActive}
        />
        <FloatingLeaf
          className="canopy-leaf-four"
          duration={6.1}
          delay={0.3}
          direction={-1}
          isActive={isActive}
        />
        <FloatingLeaf
          className="canopy-leaf-five"
          duration={5.2}
          delay={0.9}
          isActive={isActive}
        />
      </>
    );
  }

  return (
    <>
      <div className="transition-sun">
        <span />
      </div>
      <div className="transition-sun-arc sun-arc-one" />
      <div className="transition-sun-arc sun-arc-two" />
      <div className="transition-horizon" />
      <span className="nature-ray nature-ray-one" />
      <span className="nature-ray nature-ray-two" />
      <span className="nature-ray nature-ray-three" />
    </>
  );
};

const SceneTransition = ({ from, to, cue, label, variant }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, { margin: '120px 0px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.35,
  });
  const profile = motionProfiles[variant];
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], profile.rotateX);
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], profile.rotateY);
  const rotateZ = useTransform(smoothProgress, [0, 0.5, 1], profile.rotateZ);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], profile.scale);
  const y = useTransform(smoothProgress, [0, 0.5, 1], profile.y);
  const opacity = useTransform(
    smoothProgress,
    [0, 0.15, 0.5, 0.85, 1],
    [0, 0.76, 1, 0.76, 0],
  );
  const lineScale = useTransform(smoothProgress, [0.12, 0.5, 0.88], [0, 1, 0]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`scene-transition scene-transition-${variant}`}
      style={{ background: `linear-gradient(180deg, ${from} 0%, ${to} 100%)` }}
    >
      <motion.div
        className="nature-flow-line"
        style={{ scaleX: reduceMotion ? 1 : lineScale }}
      />

      <motion.div
        className="absolute inset-0"
        style={{ opacity: reduceMotion ? 0.55 : opacity }}
      >
        <div className="absolute inset-0 grid place-items-center [perspective:1100px]">
          <motion.div
            className={`nature-stage nature-stage-${variant}`}
            style={
              reduceMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    rotateZ,
                    scale,
                    y,
                    transformStyle: 'preserve-3d',
                  }
            }
          >
            <NatureArtwork
              variant={variant}
              isActive={!reduceMotion && isInView}
            />
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="transition-caption"
          style={{ opacity: reduceMotion ? 0.86 : opacity }}
        >
          <span>{cue}</span>
          <motion.span
            className="h-px w-12 origin-center bg-[#39704b]/35"
            style={{ scaleX: reduceMotion ? 1 : lineScale }}
          />
          <span>{label}</span>
        </motion.div>
      </div>
    </div>
  );
};

export const HeroToAboutDivider = () => (
  <SceneTransition
    from="#f6fcf4"
    to="#fbfff9"
    cue="Discover"
    label="Profile"
    variant="seed"
  />
);

export const AboutToSkillsDivider = () => (
  <SceneTransition
    from="#fbfff9"
    to="#eaf7ec"
    cue="Expand"
    label="Skills"
    variant="ripple"
  />
);

export const SkillsToExperienceDivider = () => (
  <SceneTransition
    from="#eaf7ec"
    to="#f9fff8"
    cue="Grow"
    label="Experience"
    variant="vine"
  />
);

export const ExperienceToProjectsDivider = () => (
  <SceneTransition
    from="#f9fff8"
    to="#edf8ee"
    cue="Shape"
    label="Selected work"
    variant="canopy"
  />
);

export const ProjectsToContactDivider = () => (
  <SceneTransition
    from="#edf8ee"
    to="#e2f3e6"
    cue="Connect"
    label="Opportunity"
    variant="sunrise"
  />
);
