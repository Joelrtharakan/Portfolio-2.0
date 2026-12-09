'use client';

import { motion } from 'framer-motion';
import { duration, ease, inView } from '@/lib/motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

/**
 * Editorial curtain wipe for photography and project media.
 * Falls back to immediate visibility when reduced motion is enabled.
 */
export function ClipReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useSafeReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-reveal=""
      initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
      viewport={inView}
      transition={{ duration: duration.cinematic, ease: ease.outExpo, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
