import { motion, useScroll, useTransform } from 'framer-motion';
import './ScrollProgress.scss';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const markerY = useTransform(scrollYProgress, [0, 1], ['0%', 'calc(100% - 8px)']);

  return (
    <div
      aria-hidden="true"
      className="scroll-progress-indicator"
    >
      <div className="track">
        <motion.div
          className="fill"
          style={{ scaleY }}
        />
        <motion.div
          className="marker"
          style={{ y: markerY }}
        />
      </div>
    </div>
  );
};

export default ScrollProgress;
