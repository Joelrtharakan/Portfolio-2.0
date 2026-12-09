'use client';

import dynamic from 'next/dynamic';

/**
 * Client-only, lazily loaded persistent WebGL environment.
 * Keeps three.js out of the initial server/main bundle so Hero LCP paints immediately.
 */
const AmbientCanvas = dynamic(() => import('@/components/3d/living-intelligence-canvas'), {
  ssr: false,
});

export default AmbientCanvas;
