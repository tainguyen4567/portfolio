import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { useReducedMotion } from 'framer-motion';
import './SmoothScroll.scss';

const smoothScrollOptions = {
  autoRaf: true,
  lerp: 0.085,
  smoothWheel: true,
  syncTouch: false,
  wheelMultiplier: 0.85,
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
  anchors: {
    offset: -82,
    lerp: 0.09,
  },
};

const SmoothScroll = ({ children }) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <>{children}</>;

  return (
    <ReactLenis root options={smoothScrollOptions}>
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
