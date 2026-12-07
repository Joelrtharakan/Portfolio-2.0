'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { SplitWords } from '@/components/motion/split-heading';

/**
 * Closing headline: words reveal on entry, then the two lines drift in
 * opposite directions with scroll, and a soft horizon glow rises beneath.
 */
export function ClosingHeadline({ id, first, second }: { id: string; first: string; second: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], ['3%', '-2%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-2%', '3%']);

  return (
    <div ref={ref}>
      <h2 id={id} aria-label={`${first} ${second}`} className="text-display-xl font-medium">
        <motion.span className="block" style={reduce ? undefined : { x: x1 }}>
          <SplitWords text={first} />
        </motion.span>
        <motion.span className="block" style={reduce ? undefined : { x: x2 }}>
          <SplitWords text={[{ text: second, muted: true }]} delay={0.15} />
        </motion.span>
      </h2>
    </div>
  );
}

/** Horizon glow anchored to the bottom of the closing section. */
export function HorizonGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]">
      <motion.div
        className="absolute inset-0"
        style={{
          opacity,
          scaleX,
          background:
            'radial-gradient(60% 80% at 50% 100%, hsl(var(--primary) / 0.16), transparent 70%), radial-gradient(35% 45% at 50% 100%, hsl(var(--accent) / 0.12), transparent 70%)',
        }}
      />
      <motion.div style={{ scaleX }} className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    </div>
  );
}
