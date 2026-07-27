import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const markerY = useTransform(scrollYProgress, [0, 1], ['0%', 'calc(100% - 8px)']);

  return (
    <div
      aria-hidden="true"
      className="fixed left-5 top-1/2 z-40 hidden h-[36vh] -translate-y-1/2 lg:block"
    >
      <div className="relative h-full w-px bg-[#2d7047]/12">
        <motion.div
          className="absolute inset-x-0 top-0 h-full origin-top bg-[#2d7047]"
          style={{ scaleY }}
        />
        <motion.div
          className="absolute -left-[3.5px] top-0 h-2 w-2 rounded-full border border-[#2d7047] bg-[#e8f6e9] shadow-[0_0_0_4px_rgba(79,139,91,0.1)]"
          style={{ y: markerY }}
        />
      </div>
    </div>
  );
};

export default ScrollProgress;
