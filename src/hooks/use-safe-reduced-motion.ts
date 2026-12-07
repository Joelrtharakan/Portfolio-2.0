'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Reduced-motion preference that is always `false` during server render and
 * hydration, then the real value. Prevents hydration mismatches in components
 * that render differently when motion is reduced.
 */
export function useSafeReducedMotion() {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!prefers;
}
