'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme, type Theme } from '@/lib/theme';
import { sceneController } from '@/lib/scene-controller';

/**
 * Living Intelligence — Iridescent Ferrofluid Core & Curl-Field Halo.
 *
 * A closed, high-subdivision sculptural core deformed by 3D Simplex noise
 * with analytical normals, thin-film iridescence, and a cursor-tracked
 * studio key light, surrounded by a curl-noise particle halo and an
 * atmospheric backdrop.
 */

interface ThemePalette {
  coreBase: string;
  coreMid: string;
  coreRim: string;
  coreSpec: string;
  haloA: string;
  haloB: string;
  backdrop: string;
  backdropWarm: string;
  isDark: number;
}

const PALETTE: Record<Theme, ThemePalette> = {
  dark: {
    coreBase: '#0B0C14',
    coreMid: '#3B2E7A',
    coreRim: '#8A7CFF',
    coreSpec: '#F4EFE6',
    haloA: '#E5DFD3',
    haloB: '#8A7CFF',
    backdrop: '#161428',
    backdropWarm: '#241B18',
    isDark: 1.0,
  },
  light: {
    coreBase: '#272536',
    coreMid: '#563CD9',
    coreRim: '#8F7C5B',
    coreSpec: '#FFFFFF',
    haloA: '#563CD9',
    haloB: '#8F7C5B',
    backdrop: '#E4DFD4',
    backdropWarm: '#EAE1D2',
    isDark: 0.0,
  },
};

interface SceneProfile {
  camX: number;
  camY: number;
  camZ: number;
  groupX: number;
  groupY: number;
  groupZ: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  noiseFreq: number;
  noiseAmp: number;
  haloSpread: number;
  opacity: number;
  speed: number;
  lightX: number;
  lightY: number;
}

const PROFILES: SceneProfile[] = [
  // 01 Arrival: sculpted ferrofluid core on the right, dramatic ridges
  { camX: 0.0, camY: 0.0, camZ: 5.8, groupX: 1.55, groupY: 0.15, groupZ: 0.0, scaleX: 1.05, scaleY: 1.05, scaleZ: 1.05, noiseFreq: 1.45, noiseAmp: 0.34, haloSpread: 1.0, opacity: 1.0, speed: 1.0, lightX: 0.68, lightY: 0.52 },
  // 02 Mind (About): expands & softens behind portrait
  { camX: 0.7, camY: 0.15, camZ: 7.0, groupX: 1.65, groupY: -0.05, groupZ: -1.4, scaleX: 1.25, scaleY: 1.15, scaleZ: 1.0, noiseFreq: 1.05, noiseAmp: 0.24, haloSpread: 1.35, opacity: 0.42, speed: 0.75, lightX: 0.72, lightY: 0.48 },
  // 03 Toolbox (Stack): higher-frequency crystalline ridges + active cluster glow
  { camX: 0.0, camY: 0.2, camZ: 6.4, groupX: 1.1, groupY: 0.0, groupZ: -0.4, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, noiseFreq: 2.25, noiseAmp: 0.38, haloSpread: 1.2, opacity: 0.85, speed: 0.85, lightX: 0.62, lightY: 0.54 },
  // 04 Workshop (Work): deep, calm obsidian monolith backdrop
  { camX: -0.8, camY: 0.0, camZ: 8.2, groupX: -1.4, groupY: 0.1, groupZ: -2.2, scaleX: 1.35, scaleY: 1.5, scaleZ: 1.1, noiseFreq: 0.85, noiseAmp: 0.2, haloSpread: 1.5, opacity: 0.28, speed: 0.55, lightX: 0.3, lightY: 0.5 },
  // 05 Journey: elongated liquid horizon wave
  { camX: 0.0, camY: -0.45, camZ: 6.6, groupX: 0.0, groupY: -0.2, groupZ: -1.0, scaleX: 1.85, scaleY: 0.62, scaleZ: 0.9, noiseFreq: 1.6, noiseAmp: 0.28, haloSpread: 1.45, opacity: 0.48, speed: 0.9, lightX: 0.5, lightY: 0.42 },
  // 06 Beyond: calm, near-mirror pearl form
  { camX: 0.0, camY: 0.4, camZ: 8.4, groupX: 0.0, groupY: -0.25, groupZ: -1.6, scaleX: 1.1, scaleY: 1.1, scaleZ: 1.1, noiseFreq: 0.65, noiseAmp: 0.1, haloSpread: 1.1, opacity: 0.3, speed: 0.35, lightX: 0.5, lightY: 0.36 },
  // 07 Convergence: centered, luminous singularity
  { camX: 0.0, camY: 0.0, camZ: 5.6, groupX: 0.0, groupY: -0.1, groupZ: -0.3, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, noiseFreq: 1.25, noiseAmp: 0.22, haloSpread: 0.88, opacity: 0.88, speed: 0.65, lightX: 0.5, lightY: 0.5 },
];

function sampleProfile(s: number, isNarrow: boolean) {
  const clamped = Math.max(0, Math.min(PROFILES.length - 1, s));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(PROFILES.length - 1, i0 + 1);
  const t = clamped - i0;
  const w = t * t * (3 - 2 * t);
  const a = PROFILES[i0];
  const b = PROFILES[i1];
  const mix = (x: number, y: number) => x + (y - x) * w;

  const mobOpacity = isNarrow ? (clamped < 0.8 ? 0.54 : 0.58) : 1.0;
  const mobScale = isNarrow ? 0.68 : 1.0;
  const mobX = isNarrow ? 0.42 : 1.0;

  return {
    camX: mix(a.camX, b.camX) * mobX,
    camY: mix(a.camY, b.camY),
    camZ: mix(a.camZ, b.camZ) + (isNarrow ? 1.1 : 0),
    groupX: mix(a.groupX, b.groupX) * mobX,
    groupY: isNarrow && clamped < 0.8 ? mix(1.15, b.groupY) : mix(a.groupY, b.groupY),
    groupZ: mix(a.groupZ, b.groupZ),
    scaleX: mix(a.scaleX, b.scaleX) * mobScale,
    scaleY: mix(a.scaleY, b.scaleY) * mobScale,
    scaleZ: mix(a.scaleZ, b.scaleZ) * mobScale,
    noiseFreq: mix(a.noiseFreq, b.noiseFreq),
    noiseAmp: mix(a.noiseAmp, b.noiseAmp),
    haloSpread: mix(a.haloSpread, b.haloSpread),
    opacity: mix(a.opacity, b.opacity) * mobOpacity,
    speed: mix(a.speed, b.speed),
    lightX: mix(a.lightX, b.lightX),
    lightY: mix(a.lightY, b.lightY),
  };
}

/* ── Compact 3D Simplex Noise (Ashima) ── */
const SIMPLEX_GLSL = /* glsl */ `
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }
`;

/* ── 1. Ferrofluid Iridescent Core ── */
const CORE_VERT = /* glsl */ `
  ${SIMPLEX_GLSL}
  uniform float uTime;
  uniform float uNoiseFreq;
  uniform float uNoiseAmp;
  uniform float uAssemble;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisp;

  float evalField(vec3 p) {
    float n1 = snoise(p * uNoiseFreq + vec3(uTime * 0.24, uTime * 0.16, -uTime * 0.18));
    float n2 = snoise(p * (uNoiseFreq * 2.1) - vec3(uTime * 0.32, -uTime * 0.2, uTime * 0.14)) * 0.38;
    return (n1 + n2) * uNoiseAmp;
  }

  vec3 displace(vec3 dir) {
    float d = evalField(dir);
    return dir * (1.18 * mix(0.2, 1.0, uAssemble) + d * uAssemble);
  }

  void main() {
    vec3 dir = normalize(position);
    vec3 p = displace(dir);

    // Analytical tangent frame finite difference for crisp specular normals
    float eps = 0.025;
    vec3 up = abs(dir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 t1 = normalize(cross(up, dir));
    vec3 t2 = normalize(cross(dir, t1));
    vec3 p1 = displace(normalize(dir + t1 * eps));
    vec3 p2 = displace(normalize(dir + t2 * eps));
    vec3 n = normalize(cross(p1 - p, p2 - p));
    if (dot(n, dir) < 0.0) n = -n;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vViewPos = -mv.xyz;
    vNormal = normalize(normalMatrix * n);
    vDisp = evalField(dir) / max(0.01, uNoiseAmp);
    gl_Position = projectionMatrix * mv;
  }
`;

const CORE_FRAG = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uMid;
  uniform vec3 uRim;
  uniform vec3 uSpec;
  uniform vec2 uPointer;
  uniform float uOpacity;
  uniform float uIsDark;
  uniform float uClusterBoost;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisp;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);

    // Cursor-tracked interactive studio key light + fixed cool rim light
    vec3 LKey = normalize(vec3(0.55 + uPointer.x * 0.65, 0.65 + uPointer.y * 0.65, 0.85));
    vec3 LRim = normalize(vec3(-0.8, -0.45, 0.35));

    float diffKey = max(dot(N, LKey), 0.0);
    float diffRim = max(dot(N, LRim), 0.0);

    vec3 HKey = normalize(LKey + V);
    float specKey = pow(max(dot(N, HKey), 0.0), 42.0);
    vec3 HRim = normalize(LRim + V);
    float specRim = pow(max(dot(N, HRim), 0.0), 22.0);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.6);

    // Iridescent thin-film shift across ridges
    float ridge = clamp(vDisp * 0.5 + 0.5, 0.0, 1.0);
    vec3 irid = mix(uMid, uRim, smoothstep(0.2, 0.85, fresnel + ridge * 0.35));

    vec3 col = mix(uBase, irid, 0.35 + diffKey * 0.45);
    col += uRim * (fresnel * 1.15 + specRim * 0.45 + diffRim * 0.25);
    col += uSpec * (specKey * 1.1 + pow(fresnel, 4.0) * 0.4);
    col += uRim * uClusterBoost * 0.28;

    float alpha = mix(0.72, 1.0, fresnel + specKey * 0.5) * uOpacity * (uIsDark > 0.5 ? 1.0 : 0.88);
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ── 2. Curl-Field Aura Halo ── */
const HALO_VERT = /* glsl */ `
  ${SIMPLEX_GLSL}
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uSpread;
  uniform float uAssemble;
  uniform vec2 uPointer;
  attribute float aSeed;
  attribute float aRadius;
  varying float vAlpha;
  varying float vMix;

  void main() {
    vec3 baseDir = normalize(position);
    float orbit = uTime * (0.14 + aSeed * 0.08);
    mat2 rot = mat2(cos(orbit), -sin(orbit), sin(orbit), cos(orbit));
    baseDir.xz = rot * baseDir.xz;

    vec3 curl = vec3(
      snoise(baseDir * 1.6 + vec3(uTime * 0.18, 0.0, aSeed * 4.0)),
      snoise(baseDir * 1.6 + vec3(0.0, uTime * 0.18, aSeed * 4.0 + 11.3)),
      snoise(baseDir * 1.6 + vec3(aSeed * 4.0 + 23.7, 0.0, uTime * 0.18))
    );

    float r = aRadius * uSpread * mix(0.35, 1.0, uAssemble);
    vec3 p = baseDir * r + curl * (0.38 * uSpread);
    p.x += uPointer.x * 0.15 * aSeed;
    p.y += uPointer.y * 0.15 * aSeed;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.45 + aSeed * 0.85) * uPixelRatio / max(1.0, -mv.z);
    vMix = fract(aSeed * 5.7 + curl.x * 0.4);
    vAlpha = smoothstep(-13.0, -3.0, mv.z) * uAssemble;
  }
`;

const HALO_FRAG = /* glsl */ `
  uniform vec3 uHaloA;
  uniform vec3 uHaloB;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vMix;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.85);
    gl_FragColor = vec4(mix(uHaloA, uHaloB, vMix), a * vAlpha * uOpacity);
  }
`;

/* ── 3. Volumetric Backdrop Plane ── */
const BACKDROP_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const BACKDROP_FRAG = /* glsl */ `
  uniform vec3 uBackdropColor;
  uniform vec3 uBackdropWarm;
  uniform vec2 uLightPos;
  uniform float uLightStrength;
  uniform float uScene;
  varying vec2 vUv;

  void main() {
    float d = distance(vUv, uLightPos);
    float glow = exp(-d * d * 3.6) * uLightStrength;
    float warmth = max(1.0 - smoothstep(0.0, 1.2, uScene), smoothstep(4.8, 6.0, uScene)) * 0.42;
    gl_FragColor = vec4(mix(uBackdropColor, uBackdropWarm, warmth), glow);
  }
`;

function buildHaloGeometry(count: number) {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const radius = new Float32Array(count);
  const v3 = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    v3.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
    pos.set([v3.x, v3.y, v3.z], i * 3);
    seed[i] = Math.random();
    radius[i] = 1.55 + Math.random() * 1.15;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('aRadius', new THREE.BufferAttribute(radius, 1));
  return geo;
}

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
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio, small ? 1.35 : 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.domElement.style.opacity = '0';
    renderer.domElement.style.transition = 'opacity 1.1s ease';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 60);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    /* 1. Volumetric Backdrop */
    const backdropUniforms = {
      uBackdropColor: { value: new THREE.Color() },
      uBackdropWarm: { value: new THREE.Color() },
      uLightPos: { value: new THREE.Vector2(0.68, 0.52) },
      uLightStrength: { value: 0.62 },
      uScene: { value: sceneController.getSnapshot().continuousScene },
    };
    const backdropGeo = new THREE.PlaneGeometry(2, 2);
    const backdropMat = new THREE.ShaderMaterial({
      uniforms: backdropUniforms,
      vertexShader: BACKDROP_VERT,
      fragmentShader: BACKDROP_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const backdrop = new THREE.Mesh(backdropGeo, backdropMat);
    backdrop.frustumCulled = false;
    backdrop.renderOrder = -1;
    scene.add(backdrop);

    /* 2. Ferrofluid Iridescent Core */
    const coreUniforms = {
      uTime: { value: 0 },
      uNoiseFreq: { value: 1.45 },
      uNoiseAmp: { value: 0.34 },
      uAssemble: { value: reduce ? 1 : 0 },
      uBase: { value: new THREE.Color() },
      uMid: { value: new THREE.Color() },
      uRim: { value: new THREE.Color() },
      uSpec: { value: new THREE.Color() },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uOpacity: { value: 1.0 },
      uIsDark: { value: 1.0 },
      uClusterBoost: { value: 0.0 },
    };
    const coreGeo = new THREE.IcosahedronGeometry(1.0, small ? 3 : 4);
    const coreMat = new THREE.ShaderMaterial({
      uniforms: coreUniforms,
      vertexShader: CORE_VERT,
      fragmentShader: CORE_FRAG,
      transparent: true,
      depthWrite: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.frustumCulled = false;
    rootGroup.add(coreMesh);

    /* 3. Curl-Field Aura Halo */
    const haloUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uSize: { value: small ? 18 : 22 },
      uSpread: { value: 1.0 },
      uAssemble: { value: reduce ? 1 : 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uHaloA: { value: new THREE.Color() },
      uHaloB: { value: new THREE.Color() },
      uOpacity: { value: 0.65 },
    };
    const haloGeo = buildHaloGeometry(small ? 1600 : 4200);
    const haloMat = new THREE.ShaderMaterial({
      uniforms: haloUniforms,
      vertexShader: HALO_VERT,
      fragmentShader: HALO_FRAG,
      transparent: true,
      depthWrite: false,
    });
    const haloPoints = new THREE.Points(haloGeo, haloMat);
    haloPoints.frustumCulled = false;
    rootGroup.add(haloPoints);

    let currentTheme: Theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    let isNarrow = window.innerWidth < 768;

    const applyTheme = (t: Theme) => {
      currentTheme = t;
      const pal = PALETTE[t];
      coreUniforms.uBase.value.set(pal.coreBase);
      coreUniforms.uMid.value.set(pal.coreMid);
      coreUniforms.uRim.value.set(pal.coreRim);
      coreUniforms.uSpec.value.set(pal.coreSpec);
      coreUniforms.uIsDark.value = pal.isDark;

      haloUniforms.uHaloA.value.set(pal.haloA);
      haloUniforms.uHaloB.value.set(pal.haloB);
      haloMat.blending = t === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending;
      haloMat.needsUpdate = true;

      backdropUniforms.uBackdropColor.value.set(pal.backdrop);
      backdropUniforms.uBackdropWarm.value.set(pal.backdropWarm);
      backdropUniforms.uLightStrength.value = t === 'dark' ? 0.62 : 0.36;
    };
    applyTheme(currentTheme);

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      isNarrow = w < 768;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();

    const tilt = { x: 0, y: 0 };
    const smoothTilt = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      tilt.x = (e.clientX / window.innerWidth) * 2 - 1;
      tilt.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const render = () => renderer.render(scene, camera);

    let frame = 0;
    let running = false;
    let shown = false;
    const clock = new THREE.Clock(false);
    const introDelay = document.documentElement.classList.contains('intro') ? 0.6 : 0.1;
    let assembleClock = -introDelay;
    let simTime = 0;
    let smoothScene = sceneController.getSnapshot().continuousScene;
    let smoothClusterBoost = 0;

    const applyProfile = (s: number, t: number, px: number, py: number, activeCluster: number | null) => {
      const prof = sampleProfile(s, isNarrow);

      backdropUniforms.uScene.value = s;
      backdropUniforms.uLightPos.value.set(prof.lightX, prof.lightY);

      const aspectScale = Math.min(1.15, Math.max(0.75, camera.aspect * 0.68));
      rootGroup.position.set(prof.groupX * aspectScale, prof.groupY, prof.groupZ);
      rootGroup.scale.set(prof.scaleX, prof.scaleY, prof.scaleZ);

      const clusterRot = activeCluster !== null ? (activeCluster / 7) * Math.PI * 0.5 : 0;
      rootGroup.rotation.set(py * -0.14 + s * 0.12, t * 0.08 + px * 0.24 + clusterRot, 0);

      coreUniforms.uNoiseFreq.value = prof.noiseFreq;
      coreUniforms.uNoiseAmp.value = prof.noiseAmp;
      coreUniforms.uOpacity.value = prof.opacity;
      coreUniforms.uPointer.value.set(px, py);

      haloUniforms.uSpread.value = prof.haloSpread;
      haloUniforms.uOpacity.value = prof.opacity * (currentTheme === 'dark' ? 0.65 : 0.45);
      haloUniforms.uPointer.value.set(px, py);

      camera.position.set(prof.camX + px * 0.2, prof.camY + py * 0.15, prof.camZ);
      camera.lookAt(prof.groupX * aspectScale * 0.28, prof.groupY * 0.25, 0);

      return prof.speed;
    };

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const snap = sceneController.getSnapshot();

      smoothScene += (snap.continuousScene - smoothScene) * 0.07;

      const targetBoost =
        snap.activeCluster !== null ? Math.max(0, 1.0 - Math.abs(smoothScene - 2.0)) : 0;
      smoothClusterBoost += (targetBoost - smoothClusterBoost) * 0.08;
      coreUniforms.uClusterBoost.value = smoothClusterBoost;

      assembleClock += dt;
      const ap = THREE.MathUtils.clamp(assembleClock / 1.6, 0, 1);
      const easedAp = 1 - Math.pow(1 - ap, 3);
      coreUniforms.uAssemble.value = easedAp;
      haloUniforms.uAssemble.value = easedAp;

      smoothTilt.x += (tilt.x - smoothTilt.x) * 0.055;
      smoothTilt.y += (tilt.y - smoothTilt.y) * 0.055;

      const speed = applyProfile(smoothScene, simTime, smoothTilt.x, smoothTilt.y, snap.activeCluster);
      simTime += dt * speed;
      coreUniforms.uTime.value = simTime;
      haloUniforms.uTime.value = simTime;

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
    }

    const onResize = () => {
      handleResize();
      if (reduce) {
        applyProfile(sceneController.getSnapshot().continuousScene, 0, 0, 0, sceneController.getSnapshot().activeCluster);
        render();
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    applyThemeRef.current = (t) => {
      applyTheme(t);
      if (reduce) {
        applyProfile(sceneController.getSnapshot().continuousScene, 0, 0, 0, sceneController.getSnapshot().activeCluster);
        render();
      }
    };

    let unsubReduce: (() => void) | undefined;
    if (reduce) {
      const drawStatic = () => {
        const snap = sceneController.getSnapshot();
        applyProfile(snap.continuousScene, 0, 0, 0, snap.activeCluster);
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
      window.removeEventListener('resize', onResize);
      [backdropGeo, coreGeo, haloGeo].forEach((g) => g.dispose());
      [backdropMat, coreMat, haloMat].forEach((m) => m.dispose());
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
