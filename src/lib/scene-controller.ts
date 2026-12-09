import { scenes, type SceneId } from '@/lib/site';

export interface SceneState {
  /** Current document scroll offset in px. */
  scrollY: number;
  /** Maximum scrollable distance in px. */
  maxScroll: number;
  /** Normalized scroll progress across the whole experience (0..1). */
  scrollProgress: number;
  /** Continuous scene coordinate (0.0 = Arrival .. 6.0 = Convergence). */
  continuousScene: number;
  /** Discrete active scene index (0..6). */
  activeSceneIndex: number;
  /** Discrete active scene ID ('top' | 'about' | ...). */
  activeSceneId: SceneId;
  /** Optional hovered/selected stack cluster index (0..6) for Scene 03. */
  activeCluster: number | null;
}

type Listener = () => void;

class SceneController {
  private state: SceneState = {
    scrollY: 0,
    maxScroll: 1,
    scrollProgress: 0,
    continuousScene: 0,
    activeSceneIndex: 0,
    activeSceneId: scenes[0].id,
    activeCluster: null,
  };

  /** Cached vertical trigger positions (px from document top) for each of the 7 scenes. */
  private anchors: number[] = scenes.map(() => 0);
  private discreteListeners = new Set<Listener>();
  private stateListeners = new Set<Listener>();

  getSnapshot = (): SceneState => this.state;

  getActiveSceneId = (): SceneId => this.state.activeSceneId;

  /** Subscribe only to discrete scene changes (avoids per-frame React re-renders). */
  subscribeActiveScene = (listener: Listener): (() => void) => {
    this.discreteListeners.add(listener);
    return () => this.discreteListeners.delete(listener);
  };

  /** Subscribe to any state change (used sparingly, e.g. non-RAF consumers). */
  subscribe = (listener: Listener): (() => void) => {
    this.stateListeners.add(listener);
    return () => this.stateListeners.delete(listener);
  };

  /** Measure DOM section positions. Safe to call on mount and resize. */
  measureAnchors = () => {
    if (typeof window === 'undefined') return;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    this.state.maxScroll = Math.max(1, docHeight - window.innerHeight);

    this.anchors = scenes.map((scene, i) => {
      if (i === 0) return 0;
      const el = document.getElementById(scene.id);
      if (!el) return (i / (scenes.length - 1)) * this.state.maxScroll;
      const rect = el.getBoundingClientRect();
      return Math.max(0, rect.top + scrollY);
    });

    this.updateScroll(scrollY);
  };

  /** Update scroll state from Lenis or native scroll event. */
  updateScroll = (scrollY: number) => {
    if (typeof window === 'undefined') return;
    const clampedY = Math.max(0, scrollY);
    const maxScroll = Math.max(1, this.state.maxScroll);
    const progress = Math.min(1, Math.max(0, clampedY / maxScroll));

    // Reference point: 40% down the viewport feels natural for editorial reading.
    const probe = clampedY + window.innerHeight * 0.4;
    const anchors = this.anchors;
    let continuous = 0;

    if (clampedY <= 4) {
      continuous = 0;
    } else if (progress >= 0.995) {
      continuous = scenes.length - 1;
    } else {
      for (let i = 0; i < anchors.length - 1; i++) {
        const start = anchors[i];
        const end = Math.max(start + 1, anchors[i + 1]);
        if (probe >= start && probe <= end) {
          continuous = i + (probe - start) / (end - start);
          break;
        }
        if (probe > end && i === anchors.length - 2) {
          continuous = scenes.length - 1;
        }
      }
    }

    const nextIndex = Math.min(
      scenes.length - 1,
      Math.max(0, Math.round(continuous))
    );
    const nextId = scenes[nextIndex].id;
    const sceneChanged = nextId !== this.state.activeSceneId;

    this.state.scrollY = clampedY;
    this.state.scrollProgress = progress;
    this.state.continuousScene = Math.min(scenes.length - 1, Math.max(0, continuous));
    this.state.activeSceneIndex = nextIndex;
    this.state.activeSceneId = nextId;

    this.stateListeners.forEach((l) => l());
    if (sceneChanged) {
      this.discreteListeners.forEach((l) => l());
    }
  };

  setActiveCluster = (cluster: number | null) => {
    if (this.state.activeCluster === cluster) return;
    this.state.activeCluster = cluster;
    this.stateListeners.forEach((l) => l());
  };
}

export const sceneController = new SceneController();
