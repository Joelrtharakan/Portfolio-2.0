import type { Transition, Variants } from 'framer-motion';

/**
 * Motion tokens — the JS counterpart of the CSS easing/duration variables in
 * globals.css. Every Motion animation should draw from these so the site has
 * one consistent "feel".
 */
export const ease = {
  outExpo: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;

export const duration = {
  fast: 0.15,
  base: 0.3,
  slow: 0.6,
  cinematic: 0.9,
} as const;

export const spring = {
  snappy: { type: 'spring', stiffness: 400, damping: 34 } satisfies Transition,
  soft: { type: 'spring', stiffness: 120, damping: 20 } satisfies Transition,
} as const;

/** Fade + rise; the default entrance for blocks of content. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
};

/** Parent that staggers its children's entrances. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Shared viewport settings for scroll-triggered reveals. */
export const inView = { once: true, margin: '0px 0px -12% 0px' } as const;
