'use client';

import { useSyncExternalStore } from 'react';
import { sceneController } from '@/lib/scene-controller';
import type { SceneId } from '@/lib/site';

/**
 * Subscribes to the centralized SceneController for the active scene ID.
 * Only triggers a re-render when the discrete active scene changes.
 */
export function useActiveScene(): SceneId {
  return useSyncExternalStore(
    sceneController.subscribeActiveScene,
    sceneController.getActiveSceneId,
    () => 'top'
  );
}
