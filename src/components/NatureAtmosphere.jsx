import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const NatureAtmosphere = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.45,
  });

  const leafOneY = useTransform(progress, [0, 1], ['-12vh', '72vh']);
  const leafOneRotate = useTransform(progress, [0, 1], [-28, 155]);
  const leafTwoY = useTransform(progress, [0, 1], ['78vh', '-18vh']);
  const leafTwoRotate = useTransform(progress, [0, 1], [152, -24]);
  const orbY = useTransform(progress, [0, 0.5, 1], ['8vh', '42vh', '68vh']);
  const orbScale = useTransform(progress, [0, 0.5, 1], [0.8, 1.16, 0.88]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[4] hidden overflow-hidden md:block"
    >
      <motion.span
        className="ambient-leaf ambient-leaf-one"
        style={
          reduceMotion
            ? undefined
            : { y: leafOneY, rotate: leafOneRotate }
        }
      />
      <motion.span
        className="ambient-leaf ambient-leaf-two"
        style={
          reduceMotion
            ? undefined
            : { y: leafTwoY, rotate: leafTwoRotate }
        }
      />
      <motion.span
        className="ambient-light-orb"
        style={reduceMotion ? undefined : { y: orbY, scale: orbScale }}
      />
    </div>
  );
};

export default NatureAtmosphere;
