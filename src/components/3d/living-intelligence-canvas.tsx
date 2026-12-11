'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme, type Theme } from '@/lib/theme';
import { sceneController } from '@/lib/scene-controller';

/**
 * Living Intelligence — Silky Volumetric Aurora & Architectural Light Field.
 *
 * Full-viewport GLSL shader rendering smooth, layered fluid-light ribbons
 * and fine film grain (zero dots, zero reticles) that respond smoothly to
 * cursor drift and evolve across all seven portfolio scenes.
 */

interface ThemePalette {
  bg: string;
  deep: string;
  accent: string;
  warm: string;
  isDark: number;
}

const PALETTE: Record<Theme, ThemePalette> = {
  dark: {
    bg: '#07080B',
    deep: '#191630',
    accent: '#6352D9',
    warm: '#C9B99F',
    isDark: 1.0,
  },
  light: {
    bg: '#F4F2ED',
    deep: '#DFD9EC',
    accent: '#9D8EF2',
    warm: '#E5D8C5',
    isDark: 0.0,
  },
};

interface SceneState {
  intensity: number;
  speed: number;
  angle: number;
  focusX: number;
  focusY: number;
  warmMix: number;
}

const SCENES: SceneState[] = [
  // 01 Arrival: dramatic diagonal silk light on right
  { intensity: 1.0, speed: 0.35, angle: 0.45, focusX: 0.72, focusY: 0.48, warmMix: 0.35 },
  // 02 Mind (About): calmer horizontal folds
  { intensity: 0.65, speed: 0.24, angle: 0.12, focusX: 0.74, focusY: 0.5, warmMix: 0.2 },
  // 03 Toolbox (Stack): luminous indigo focus responding to category
  { intensity: 0.85, speed: 0.3, angle: -0.25, focusX: 0.62, focusY: 0.5, warmMix: 0.15 },
  // 04 Workshop (Work): deep, quiet obsidian silk for high contrast
  { intensity: 0.45, speed: 0.18, angle: 0.35, focusX: 0.28, focusY: 0.52, warmMix: 0.25 },
  // 05 Journey: sweeping perspective flow
  { intensity: 0.72, speed: 0.32, angle: -0.45, focusX: 0.5, focusY: 0.48, warmMix: 0.3 },
  // 06 Beyond: serene, minimal twilight wash
  { intensity: 0.42, speed: 0.14, angle: 0.05, focusX: 0.5, focusY: 0.38, warmMix: 0.45 },
  // 07 Convergence: centered warm-pearl & indigo horizon glow
  { intensity: 0.95, speed: 0.24, angle: 0.0, focusX: 0.5, focusY: 0.32, warmMix: 0.55 },
];

function sampleScene(s: number, isNarrow: boolean) {
  const clamped = Math.max(0, Math.min(SCENES.length - 1, s));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(SCENES.length - 1, i0 + 1);
  const t = clamped - i0;
  const w = t * t * (3 - 2 * t);
  const a = SCENES[i0];
  const b = SCENES[i1];
  const mix = (x: number, y: number) => x + (y - x) * w;

  return {
    intensity: mix(a.intensity, b.intensity) * (isNarrow ? 0.82 : 1.0),
    speed: mix(a.speed, b.speed),
    angle: mix(a.angle, b.angle),
    focusX: mix(a.focusX, b.focusX),
    focusY: mix(a.focusY, b.focusY),
    warmMix: mix(a.warmMix, b.warmMix),
  };
}

const AURORA_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const AURORA_FRAG = /* glsl */ `
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uAngle;
  uniform float uWarmMix;
  uniform vec2 uFocus;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uCluster;
  uniform float uClusterActive;
  uniform vec3 uBg;
  uniform vec3 uDeep;
  uniform vec3 uAccent;
  uniform vec3 uWarm;
  uniform float uIsDark;

  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float silkBand(vec2 p, float freq, float phase, float width) {
    float wave = sin(p.x * freq + phase + sin(p.y * 1.8 - phase * 0.6) * 0.85);
    float d = abs(p.y - wave * 0.28);
    return exp(-d * d * width);
  }

  void main() {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 uv = vUv;

    // Gentle cursor-driven focal drift (fluid, never a harsh hotspot)
    vec2 mouseShift = uPointer * 0.08 * uPointerActive;
    vec2 centered = uv - (uFocus + mouseShift * 0.5);
    centered.x *= aspect;

    // Rotate field smoothly per scene + subtle mouse tilt
    float ang = uAngle + uPointer.x * 0.08 * uPointerActive + uCluster * 0.07 * uClusterActive;
    mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    vec2 p = rot * centered;

    float t = uTime;

    // Three overlapping silky fluid-light ribbons
    float b1 = silkBand(p + vec2(0.0, 0.08), 2.1, t * 0.9, 6.5);
    float b2 = silkBand(p - vec2(0.2, 0.12), 1.6, -t * 0.7 + 1.4, 4.2);
    float b3 = silkBand(p + vec2(0.15, -0.05), 2.8, t * 1.1 + 2.7, 9.0);

    // Broad atmospheric glow around scene focal point
    float halo = exp(-dot(centered, centered) * 1.35);

    vec3 col = uBg;
    col = mix(col, uDeep, clamp((halo * 0.75 + b2 * 0.55) * uIntensity, 0.0, 1.0));
    col = mix(col, uAccent, clamp((b1 * 0.48 + b3 * 0.35) * halo * uIntensity * (uIsDark > 0.5 ? 0.85 : 0.48), 0.0, 1.0));

    // Warm pearl-silver / champagne highlight along the sharpest silk crest
    float warmFactor = clamp(b3 * halo * (uWarmMix + uClusterActive * 0.25) * uIntensity, 0.0, 1.0);
    col = mix(col, uWarm, warmFactor * (uIsDark > 0.5 ? 0.38 : 0.32));

    // Subtle photographic micro-grain to eliminate gradient banding
    float grain = (hash12(uv * uResolution + fract(t) * 100.0) - 0.5) * 0.018;
    col = clamp(col + grain, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function LivingIntelligenceCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const applyThemeRef = useRef<((t: Theme) => void) | null>(null);
  const theme = useTheme();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const small = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio, small ? 1.25 : 1.6);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.domElement.style.opacity = '0';
    renderer.domElement.style.transition = 'opacity 0.9s ease';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uResolution: { value: new THREE.Vector2(mount.clientWidth * pixelRatio, mount.clientHeight * pixelRatio) },
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
      uAngle: { value: 0.45 },
      uWarmMix: { value: 0.35 },
      uFocus: { value: new THREE.Vector2(0.72, 0.48) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerActive: { value: 0 },
      uCluster: { value: 0 },
      uClusterActive: { value: 0 },
      uBg: { value: new THREE.Color() },
      uDeep: { value: new THREE.Color() },
      uAccent: { value: new THREE.Color() },
      uWarm: { value: new THREE.Color() },
      uIsDark: { value: 1.0 },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: AURORA_VERT,
      fragmentShader: AURORA_FRAG,
      depthWrite: false,
      depthTest: false,
    });
    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    let isNarrow = window.innerWidth < 768;

    const applyTheme = (t: Theme) => {
      const pal = PALETTE[t];
      uniforms.uBg.value.set(pal.bg);
      uniforms.uDeep.value.set(pal.deep);
      uniforms.uAccent.value.set(pal.accent);
      uniforms.uWarm.value.set(pal.warm);
      uniforms.uIsDark.value = pal.isDark;
      renderer.setClearColor(pal.bg, 1);
    };
    applyTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      isNarrow = w < 768;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w * pixelRatio, h * pixelRatio);
    };
    handleResize();

    const pointer = { x: 0, y: 0, active: 0 };
    const smoothPointer = { x: 0, y: 0, active: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.active = 1;
    };
    const onPointerLeave = () => {
      pointer.active = 0;
    };

    const render = () => renderer.render(scene, camera);

    let frame = 0;
    let running = false;
    let shown = false;
    const clock = new THREE.Clock(false);
    let simTime = 0;
    let smoothScene = sceneController.getSnapshot().continuousScene;
    let smoothCluster = 0;
    let smoothClusterActive = 0;

    const applyState = (s: number, px: number, py: number, pActive: number, cluster: number, clusterActive: number) => {
      const st = sampleScene(s, isNarrow);
      uniforms.uIntensity.value = st.intensity;
      uniforms.uAngle.value = st.angle;
      uniforms.uWarmMix.value = st.warmMix;
      uniforms.uFocus.value.set(st.focusX, st.focusY);
      uniforms.uPointer.value.set(px, py);
      uniforms.uPointerActive.value = pActive;
      uniforms.uCluster.value = cluster;
      uniforms.uClusterActive.value = clusterActive;
      return st.speed;
    };

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const snap = sceneController.getSnapshot();

      smoothScene += (snap.continuousScene - smoothScene) * 0.07;
      const targetCluster = snap.activeCluster ?? 0;
      const targetActive = snap.activeCluster !== null ? Math.max(0, 1.0 - Math.abs(smoothScene - 2.0)) : 0;
      smoothCluster += (targetCluster - smoothCluster) * 0.08;
      smoothClusterActive += (targetActive - smoothClusterActive) * 0.08;

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.04;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.04;
      smoothPointer.active += (pointer.active - smoothPointer.active) * 0.04;

      const speed = applyState(
        smoothScene,
        smoothPointer.x,
        smoothPointer.y,
        smoothPointer.active,
        smoothCluster,
        smoothClusterActive
      );
      simTime += dt * speed;
      uniforms.uTime.value = simTime;

      render();
      if (!shown) {
        shown = true;
        renderer.domElement.style.opacity = '1';
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduce || document.hidden) return;
      running = true;
      clock.start();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      clock.stop();
      cancelAnimationFrame(frame);
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);
    if (fine && !reduce) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
    }

    const onResize = () => {
      handleResize();
      if (reduce) {
        applyState(sceneController.getSnapshot().continuousScene, 0, 0, 0, 0, 0);
        render();
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    applyThemeRef.current = (t) => {
      applyTheme(t);
      if (reduce) {
        applyState(sceneController.getSnapshot().continuousScene, 0, 0, 0, 0, 0);
        render();
      }
    };

    let unsubReduce: (() => void) | undefined;
    if (reduce) {
      const drawStatic = () => {
        const snap = sceneController.getSnapshot();
        applyState(snap.continuousScene, 0, 0, 0, snap.activeCluster ?? 0, snap.activeCluster !== null ? 1 : 0);
        render();
      };
      drawStatic();
      renderer.domElement.style.opacity = '1';
      unsubReduce = sceneController.subscribe(drawStatic);
    } else {
      start();
    }

    return () => {
      stop();
      unsubReduce?.();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      applyThemeRef.current = null;
    };
  }, []);

  useEffect(() => {
    applyThemeRef.current?.(theme);
  }, [theme]);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
