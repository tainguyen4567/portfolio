import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.8, 1]);

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-2" style={{ height: '40vh' }}>
      {/* Vine track */}
      <div className="relative w-[3px] h-full rounded-full overflow-hidden" style={{ background: 'rgba(74, 222, 128, 0.1)' }}>
        <motion.div
          className="absolute top-0 left-0 w-full rounded-full origin-top"
          style={{
            scaleY,
            background: 'linear-gradient(180deg, #4ade80, #34d399, #22c55e)',
            height: '100%',
            boxShadow: '0 0 12px rgba(74, 222, 128, 0.6)',
          }}
        />
      </div>
      {/* Leaf at the tip */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="text-nature-green text-xs mt-1"
      >
        🌿
      </motion.div>
    </div>
  );
};

export default ScrollProgress;
