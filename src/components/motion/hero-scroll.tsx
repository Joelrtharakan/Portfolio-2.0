'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

const vh = () => (typeof window === 'undefined' ? 800 : window.innerHeight);

/**
 * Hero hand-over: as the page scrolls, hero content drifts down at a slower
 * rate than the page (depth) and fades out, while the 3D layer dissolves.
 */
export function HeroScroll({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useSafeReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => Math.min(v, vh()) * 0.12);
  const opacity = useTransform(scrollY, (v) => 1 - Math.min(Math.max(v / (vh() * 0.5), 0), 1));

  return (
    <motion.div className={className} style={reduce ? undefined : { y, opacity }}>
      {children}
    </motion.div>
  );
}
