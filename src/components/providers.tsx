'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { watchSystemTheme } from '@/lib/theme';

const LenisContext = createContext<Lenis | null>(null);

/** The active Lenis instance, or null when smooth scrolling is disabled. */
export const useLenis = () => useContext(LenisContext);

/**
 * App-wide client providers:
 *  - Lenis smooth scrolling (skipped for reduced-motion users and coarse
 *    pointers, where native scrolling feels better), with anchor-link support.
 *  - Motion's reduced-motion setting follows the OS preference.
 *  - Follows OS theme changes until the visitor picks a theme manually.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => watchSystemTheme(), []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduce || coarse) return;

    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: 0 },
    });
    setLenis(instance);
    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
