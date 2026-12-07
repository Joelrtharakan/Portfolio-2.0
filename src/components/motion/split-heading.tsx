'use client';

import { motion } from 'framer-motion';
import { ease, inView } from '@/lib/motion';
import { cn } from '@/lib/utils';

/** A heading as plain text, or as segments where some words are de-emphasised. */
export type HeadingText = string | { text: string; muted?: boolean }[];

export const headingToString = (t: HeadingText) => (typeof t === 'string' ? t : t.map((s) => s.text).join(' '));

const word = {
  hidden: { y: '110%', rotate: 4 },
  visible: { y: '0%', rotate: 0, transition: { duration: 0.95, ease: ease.outExpo } },
};

/**
 * Presentational word-by-word mask reveal, triggered when scrolled into view.
 * Wrap in an element carrying the accessible text (see SplitHeading).
 */
export function SplitWords({
  text,
  stagger = 0.045,
  delay = 0,
  className,
}: {
  text: HeadingText;
  stagger?: number;
  delay?: number;
  className?: string;
}) {
  const segments = typeof text === 'string' ? [{ text, muted: false }] : text;
  return (
    <motion.span
      aria-hidden
      className={cn('block', className)}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {segments.map((seg, s) =>
        seg.text.split(' ').map((w, i) => (
          <span key={`${s}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span data-reveal="" className={cn('inline-block', seg.muted && 'text-muted-foreground')} variants={word}>
              {w}
            </motion.span>
            {' '}
          </span>
        ))
      )}
    </motion.span>
  );
}

/** Display heading with a word-by-word reveal; screen readers get the full sentence. */
export function SplitHeading({
  text,
  as: Tag = 'h2',
  id,
  className,
  stagger,
  delay,
}: {
  text: HeadingText;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  id?: string;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <Tag id={id} aria-label={headingToString(text)} className={className}>
      <SplitWords text={text} stagger={stagger} delay={delay} />
    </Tag>
  );
}
