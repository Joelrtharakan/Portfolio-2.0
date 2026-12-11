'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme, type Theme } from '@/lib/theme';
import { sceneController } from '@/lib/scene-controller';

/**
 * Living Intelligence — Precision SDF Kinetic Matrix & Wave Interference.
 *
 * Full-viewport Retina-sharp Signed Distance Field (SDF) shader that renders
 * an architectural dot/crosshair lattice modulated by travelling wave
 * interference, cursor magnetic lensing, and 7 distinct scene states.
 */

interface ThemePalette {
  bg: string;
  dotBase: string;
  dotAccent: string;
  dotWarm: string;
  isDark: number;
}

const PALETTE: Record<Theme, ThemePalette> = {
  dark: {
    bg: '#07080B',
    dotBase: '#282A3A',
    dotAccent: '#8A7CFF',
    dotWarm: '#E8DFD1',
    isDark: 1.0,
  },
  light: {
    bg: '#F4F2ED',
    dotBase: '#CFCAC0',
    dotAccent: '#563CD9',
    dotWarm: '#8F7C5B',
    isDark: 0.0,
  },
};

interface SceneState {
  density: number;
  speed: number;
  intensity: number;
  mode: number; // 0: radial arrival, 1: organic wave, 2: cluster grid, 3: quiet, 4: pathway, 5: sparse, 6: convergence
  focusX: number;
  focusY: number;
}

const SCENES: SceneState[] = [
  // 01 Arrival: radial interference pulsing from right-hand focal point
  { density: 34.0, speed: 1.0, intensity: 1.0, mode: 0.0, focusX: 0.72, focusY: 0.52 },
  // 02 Mind (About): calmer horizontal organic wave
  { density: 30.0, speed: 0.65, intensity: 0.55, mode: 1.0, focusX: 0.75, focusY: 0.5 },
  // 03 Toolbox (Stack): crisp interactive matrix responding to category selection
  { density: 38.0, speed: 0.85, intensity: 0.9, mode: 2.0, focusX: 0.6, focusY: 0.5 },
  // 04 Workshop (Work): ultra-restrained architectural grid for screenshot clarity
  { density: 28.0, speed: 0.4, intensity: 0.36, mode: 3.0, focusX: 0.25, focusY: 0.5 },
  // 05 Journey: marching perspective bands
  { density: 32.0, speed: 0.9, intensity: 0.68, mode: 4.0, focusX: 0.5, focusY: 0.5 },
  // 06 Beyond: sparse, slow-breathing pinpoints
  { density: 22.0, speed: 0.25, intensity: 0.35, mode: 5.0, focusX: 0.5, focusY: 0.45 },
  // 07 Convergence: centered inward-focusing rings
  { density: 34.0, speed: 0.7, intensity: 0.95, mode: 6.0, focusX: 0.5, focusY: 0.42 },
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
    density: mix(a.density, b.density) * (isNarrow ? 0.62 : 1.0),
    speed: mix(a.speed, b.speed),
    intensity: mix(a.intensity, b.intensity) * (isNarrow ? 0.82 : 1.0),
    mode: mix(a.mode, b.mode),
    focusX: mix(a.focusX, b.focusX),
    focusY: mix(a.focusY, b.focusY),
  };
}

const MATRIX_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const MATRIX_FRAG = /* glsl */ `
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uDensity;
  uniform float uIntensity;
  uniform float uScene;
  uniform vec2 uFocus;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uCluster;
  uniform float uClusterActive;
  uniform vec3 uBg;
  uniform vec3 uDotBase;
  uniform vec3 uDotAccent;
  uniform vec3 uDotWarm;
  uniform float uIsDark;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float sdCircle(vec2 p, float r) {
    return length(p) - r;
  }

  float sdCross(vec2 p, float s, float t) {
    vec2 ap = abs(p);
    float d1 = max(ap.x - s, ap.y - t);
    float d2 = max(ap.y - s, ap.x - t);
    return min(d1, d2);
  }

  void main() {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 uv = vUv;
    vec2 pAspect = vec2(uv.x * aspect, uv.y);
    vec2 focusAspect = vec2(uFocus.x * aspect, uFocus.y);
    vec2 pointerAspect = vec2((uPointer.x * 0.5 + 0.5) * aspect, uPointer.y * 0.5 + 0.5);

    // Precision lattice coordinates
    vec2 grid = pAspect * uDensity;
    vec2 cellId = floor(grid);
    vec2 cellUv = fract(grid) - 0.5;
    vec2 cellWorld = (cellId + 0.5) / uDensity;

    float t = uTime;
    float seed = hash21(cellId);

    // 1. Radial Arrival / Convergence Wave
    float distFocus = distance(cellWorld, focusAspect);
    float radialWave = sin(distFocus * 11.0 - t * 2.2) * 0.5 + 0.5;
    float convergeWave = sin(distFocus * 11.0 + t * 2.0) * 0.5 + 0.5;

    // 2. Organic Mind / Horizontal Strata Wave
    float strataWave = sin(cellWorld.x * 5.0 - t * 1.1 + sin(cellWorld.y * 4.5 + t * 0.7) * 1.4) * 0.5 + 0.5;

    // 3. Toolbox Cluster Pulse
    float clusterTargetX = (0.25 + (uCluster / 6.0) * 0.55) * aspect;
    float distCluster = distance(cellWorld, vec2(clusterTargetX, 0.5));
    float clusterPulse = exp(-distCluster * distCluster * 10.0) * uClusterActive;

    // 4. Journey Marching Bands
    float marchWave = sin((cellWorld.y * 8.0 + cellWorld.x * 2.0) - t * 2.4) * 0.5 + 0.5;

    // Blend energy field smoothly across scenes (0..6)
    float energy = 0.0;
    if (uScene < 1.0) {
      energy = mix(radialWave, strataWave, smoothstep(0.0, 1.0, uScene));
    } else if (uScene < 2.0) {
      energy = mix(strataWave, strataWave * 0.7 + clusterPulse * 0.9, smoothstep(1.0, 2.0, uScene));
    } else if (uScene < 3.0) {
      energy = mix(strataWave * 0.7 + clusterPulse * 0.9, strataWave * 0.5, smoothstep(2.0, 3.0, uScene));
    } else if (uScene < 4.0) {
      energy = mix(strataWave * 0.5, marchWave, smoothstep(3.0, 4.0, uScene));
    } else if (uScene < 5.0) {
      energy = mix(marchWave, seed * 0.65, smoothstep(4.0, 5.0, uScene));
    } else {
      energy = mix(seed * 0.65, convergeWave, smoothstep(5.0, 6.0, uScene));
    }

    // Interactive cursor magnetic lens
    float distMouse = distance(cellWorld, pointerAspect);
    float mouseLens = exp(-distMouse * distMouse * 18.0) * uPointerActive;
    energy = clamp(energy + mouseLens * 0.95 + clusterPulse * 0.65, 0.0, 1.0);

    // Spatial mask so focal regions glow while edges stay calm
    float fieldMask = mix(0.28, 1.0, exp(-distFocus * distFocus * 1.8));
    float finalEnergy = pow(energy, 1.6) * fieldMask * uIntensity;

    // SDF shape: crisp dot that morphs into a subtle precision '+' reticle at peak energy
    float dotRadius = mix(0.06, 0.21, finalEnergy);
    float dCircle = sdCircle(cellUv, dotRadius);
    float dCross = sdCross(cellUv, 0.24, 0.032);
    float isReticle = smoothstep(0.76, 0.95, finalEnergy) * step(0.65, seed);
    float sdf = mix(dCircle, dCross, isReticle);

    // Native-resolution anti-aliased edge
    float aa = 1.4 / max(1.0, uResolution.y / uDensity);
    float shapeAlpha = 1.0 - smoothstep(-aa, aa, sdf);

    // Color progression: subtle base dot -> iris-indigo -> warm pearl-silver peak
    vec3 dotCol = mix(uDotBase, uDotAccent, smoothstep(0.12, 0.62, finalEnergy));
    dotCol = mix(dotCol, uDotWarm, smoothstep(0.58, 0.96, finalEnergy));

    float baseAlpha = uIsDark > 0.5 ? 0.28 : 0.22;
    float alpha = shapeAlpha * mix(baseAlpha, 0.92, finalEnergy) * (0.4 + 0.6 * fieldMask);

    vec3 col = mix(uBg, dotCol, alpha);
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

    const pixelRatio = Math.min(window.devicePixelRatio, small ? 1.5 : 2.0);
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
      uDensity: { value: 34.0 },
      uIntensity: { value: 1.0 },
      uScene: { value: sceneController.getSnapshot().continuousScene },
      uFocus: { value: new THREE.Vector2(0.72, 0.52) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerActive: { value: 0 },
      uCluster: { value: 0 },
      uClusterActive: { value: 0 },
      uBg: { value: new THREE.Color() },
      uDotBase: { value: new THREE.Color() },
      uDotAccent: { value: new THREE.Color() },
      uDotWarm: { value: new THREE.Color() },
      uIsDark: { value: 1.0 },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: MATRIX_VERT,
      fragmentShader: MATRIX_FRAG,
      depthWrite: false,
      depthTest: false,
    });
    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    let isNarrow = window.innerWidth < 768;

    const applyTheme = (t: Theme) => {
      const pal = PALETTE[t];
      uniforms.uBg.value.set(pal.bg);
      uniforms.uDotBase.value.set(pal.dotBase);
      uniforms.uDotAccent.value.set(pal.dotAccent);
      uniforms.uDotWarm.value.set(pal.dotWarm);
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
      uniforms.uScene.value = s;
      uniforms.uDensity.value = st.density;
      uniforms.uIntensity.value = st.intensity;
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

      smoothScene += (snap.continuousScene - smoothScene) * 0.08;
      const targetCluster = snap.activeCluster ?? 0;
      const targetActive = snap.activeCluster !== null ? Math.max(0, 1.0 - Math.abs(smoothScene - 2.0)) : 0;
      smoothCluster += (targetCluster - smoothCluster) * 0.1;
      smoothClusterActive += (targetActive - smoothClusterActive) * 0.1;

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.08;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.08;
      smoothPointer.active += (pointer.active - smoothPointer.active) * 0.06;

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
