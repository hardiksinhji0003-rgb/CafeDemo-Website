import { memo } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export const ScrollProgressBar = memo(function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 420,
    damping: 42,
    restDelta: 0.002,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-transparent"
    >
      <motion.div
        style={{
          scaleX: prefersReduced ? scrollYProgress : smoothProgress,
          transformOrigin: '0% 50%',
        }}
        className="h-full w-full bg-gradient-to-r from-[#9A7B4F] via-[#C9A96E] to-[#DFC592] will-change-transform"
      />
    </div>
  );
});
