'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { sceneController } from '@/lib/scene-controller';

const LenisContext = createContext<Lenis | null>(null);

/** The active Lenis instance, or null when smooth scrolling is disabled. */
export const useLenis = () => useContext(LenisContext);

/**
 * App-wide client providers:
 *  - Lenis smooth scrolling (skipped for reduced-motion users and coarse
 *    pointers, where native scrolling feels better), with anchor-link support.
 *  - Centralized scroll & resize measurement wired into `sceneController`.
 *  - Motion's reduced-motion setting follows the OS preference.
 *  - Follows OS theme changes until the visitor picks a theme manually.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    const atTop = !window.location.hash || window.location.hash === '#top';
    if (atTop) {
      window.scrollTo(0, 0);
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    // Measure section anchors initially and whenever layout shifts/resizes.
    sceneController.measureAnchors();
    if (atTop) {
      sceneController.updateScroll(0);
    }
    const ro = new ResizeObserver(() => sceneController.measureAnchors());
    ro.observe(document.body);
    const onResize = () => sceneController.measureAnchors();
    window.addEventListener('resize', onResize, { passive: true });

    if (reduce || coarse) {
      const onScroll = () => sceneController.updateScroll(window.scrollY);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);
      };
    }

    const instance = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: -16 },
    });
    if (atTop) {
      instance.scrollTo(0, { immediate: true });
    }
    instance.on('scroll', ({ scroll }: { scroll: number }) => {
      sceneController.updateScroll(scroll);
    });
    setLenis(instance);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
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
