'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { cn } from '@/lib/utils';

/**
 * Controlled image parallax: the media drifts a few percent inside its frame
 * as the frame crosses the viewport. Disabled for reduced motion.
 */
export function ParallaxMedia({
  children,
  className,
  amount = 7,
}: {
  children: React.ReactNode;
  className?: string;
  /** Maximum drift in percent of the frame height. */
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.div className="absolute inset-[-8%]" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
