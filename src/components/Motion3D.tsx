import React, { memo, useRef, useSyncExternalStore } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

const HOVER_MEDIA_QUERY = '(hover: hover) and (pointer: fine)';

function subscribeHoverMedia(callback: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia(HOVER_MEDIA_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getHoverMediaSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(HOVER_MEDIA_QUERY).matches;
}

export function useSupportsHoverTilt(): boolean {
  return useSyncExternalStore(
    subscribeHoverMedia,
    getHoverMediaSnapshot,
    () => false
  );
}

const DESKTOP_MEDIA_QUERY = '(min-width: 768px)';

function subscribeDesktopMedia(callback: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getDesktopMediaSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

export function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeDesktopMedia,
    getDesktopMediaSnapshot,
    () => false
  );
}

interface Reveal3DProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const Reveal3D = memo(function Reveal3D({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
}: Reveal3DProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.48,
        delay: Math.min(delay, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
});

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

const TiltCardInteractive = memo(function TiltCardInteractive({
  children,
  className = '',
  maxTilt = 4.5,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 240,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 240,
    damping: 26,
  });

  const handleMouseEnter = () => {
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = rectRef.current;
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-stage h-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -3 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={`h-full ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
});

export const TiltCard3D = memo(function TiltCard3D({
  children,
  className = '',
  maxTilt = 4.5,
}: TiltCard3DProps) {
  const prefersReduced = useReducedMotion();
  const supportsHover = useSupportsHoverTilt();

  if (prefersReduced || !supportsHover) {
    return <div className={`h-full ${className}`}>{children}</div>;
  }

  return (
    <TiltCardInteractive className={className} maxTilt={maxTilt}>
      {children}
    </TiltCardInteractive>
  );
});
