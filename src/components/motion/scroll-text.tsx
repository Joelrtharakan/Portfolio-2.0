'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const p = useTransform(progress, range, [0, 1]);
  return (
    <>
      <motion.span className="scroll-word" style={{ '--p': p } as React.CSSProperties}>
        {children}
      </motion.span>{' '}
    </>
  );
}

/**
 * Scroll-linked reading highlight: words shift from the muted text colour to
 * full foreground as the paragraph moves through the viewport. Both ends of
 * the transition meet WCAG AA contrast, so the effect never hides content.
 */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {reduce
        ? text
        : words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
    </p>
  );
}
