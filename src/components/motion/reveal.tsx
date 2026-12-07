'use client';

import * as React from 'react';
import { motion, type HTMLMotionProps, type Variants } from 'framer-motion';
import { duration, ease, inView } from '@/lib/motion';

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.slow + 0.2, ease: ease.outExpo } },
};

const tags = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  p: motion.p,
  figure: motion.figure,
} as const;
type Tag = keyof typeof tags;

type RevealProps = Omit<HTMLMotionProps<'div'>, 'ref'> & {
  as?: Tag;
  delay?: number;
  /** Stagger direct <RevealItem> children instead of revealing as one block. */
  stagger?: number;
};

/**
 * Scroll-triggered entrance. Use alone for a block, or with `stagger` and
 * <RevealItem> children for a cascading list. `data-reveal` lets the
 * <noscript> style in the layout show everything when JavaScript is off.
 */
export function Reveal({ as = 'div', delay = 0, stagger, children, ...props }: RevealProps) {
  const Comp = tags[as] as typeof motion.div;
  const variants: Variants = stagger
    ? { hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }
    : { hidden: item.hidden, visible: { ...item.visible, transition: { duration: duration.slow + 0.2, ease: ease.outExpo, delay } } };

  return (
    <Comp data-reveal="" initial="hidden" whileInView="visible" viewport={inView} variants={variants} {...props}>
      {children}
    </Comp>
  );
}

/** A child of a staggered <Reveal>. */
export function RevealItem({ as = 'div', children, ...props }: Omit<HTMLMotionProps<'div'>, 'ref'> & { as?: Tag }) {
  const Comp = tags[as] as typeof motion.div;
  return (
    <Comp data-reveal="" variants={item} {...props}>
      {children}
    </Comp>
  );
}
