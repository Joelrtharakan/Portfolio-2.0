'use client';

import dynamic from 'next/dynamic';

/** Client-only, lazily loaded hero WebGL layer (keeps three.js out of the main bundle). */
const HeroCanvas = dynamic(() => import('@/components/3d/neural-manifold'), { ssr: false });

export default HeroCanvas;
