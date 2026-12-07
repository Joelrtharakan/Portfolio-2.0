'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme, type Theme } from '@/lib/theme';

/**
 * “Signal → Structure” — the hero's original visual.
 *
 * Thousands of particles begin as scattered noise and assemble into a
 * twisting multi-strand ribbon (a three-half-twist band sampled as parallel
 * “data lanes”). A sparse neural graph lives on its surface with signal pulses
 * travelling along the edges. The cursor locally disturbs the structure and it
 * re-forms; scrolling dissolves it back into noise as the hero hands over to
 * the next section. Metaphor: engineering intelligence = turning raw signal
 * into structure.
 *
 * Performance: one draw call per layer, all motion in shaders, capped pixel
 * ratio, fewer particles on small screens, paused off-screen / in background
 * tabs, single static frame for reduced-motion users, full GPU cleanup.
 */

const PALETTE: Record<Theme, { a: string; b: string; opacity: number; lines: number }> = {
  dark: { a: '#9B7BFF', b: '#55C8FF', opacity: 1, lines: 0.32 },
  light: { a: '#7654E8', b: '#168FC7', opacity: 0.9, lines: 0.38 },
};

/* ── Shared GLSL: where a particle is at a given moment ── */
const PLACEMENT = /* glsl */ `
  uniform float uTime;
  uniform float uAssemble;
  uniform float uScatter;
  uniform vec3 uPointer;
  uniform float uPointerStrength;

  attribute vec3 aTarget;
  attribute vec3 aRandom;
  attribute float aSeed;

  vec3 placement() {
    // Staggered assembly: each particle departs at its own moment.
    float a = clamp((uAssemble - aSeed * 0.45) / 0.55, 0.0, 1.0);
    a = 1.0 - pow(1.0 - a, 3.0);
    vec3 p = mix(aRandom, aTarget, a);

    // A living surface: low-amplitude flowing displacement.
    float t = uTime;
    p += vec3(
      sin(aTarget.y * 1.7 + t * 0.6 + aSeed * 6.2831),
      sin(aTarget.z * 1.9 + t * 0.5 + aSeed * 3.1415),
      sin(aTarget.x * 1.5 + t * 0.7)
    ) * 0.035 * a;

    // Cursor disturbance.
    vec3 d = p - uPointer;
    float dist = length(d);
    float influence = (1.0 - smoothstep(0.0, 0.95, dist)) * uPointerStrength;
    p += normalize(d + 1e-4) * influence * 0.5;

    // Scroll: dissolve back into noise, drifting upward.
    p = mix(p, aRandom * 1.35 + vec3(0.0, 1.2, 0.0), uScatter * 0.85);
    return p;
  }
`;

const POINT_VERT = /* glsl */ `
  ${PLACEMENT}
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vMix;
  void main() {
    vec3 p = placement();
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.55 + aSeed * 0.9) * uPixelRatio / -mv.z;
    vMix = clamp(aTarget.z * 0.55 + 0.5, 0.0, 1.0);
    vAlpha = smoothstep(-10.0, -4.5, mv.z) * (1.0 - uScatter * 0.85);
  }
`;

const POINT_FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vMix;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.6);
    gl_FragColor = vec4(mix(uColorA, uColorB, vMix), a * vAlpha * uOpacity);
  }
`;

const LINE_VERT = /* glsl */ `
  ${PLACEMENT}
  attribute float aEnd;
  attribute float aEdge;
  varying float vT;
  varying float vEdge;
  varying float vAlpha;
  void main() {
    vec3 p = placement();
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vT = aEnd;
    vEdge = aEdge;
    vAlpha = smoothstep(-10.0, -4.5, mv.z) * (1.0 - uScatter);
  }
`;

const LINE_FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uTime;
  uniform float uLineOpacity;
  uniform float uLinesIn;
  varying float vT;
  varying float vEdge;
  varying float vAlpha;
  void main() {
    // A signal pulse travelling along each edge at its own phase.
    float head = fract(uTime * 0.22 + vEdge);
    float pulse = smoothstep(0.12, 0.0, abs(vT - head));
    vec3 col = mix(uColorA, uColorB, pulse);
    float alpha = (0.35 + pulse * 1.6) * uLineOpacity * uLinesIn * vAlpha;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ── Geometry: a three-half-twist band sampled as parallel strands ── */
function surface(u: number, v: number, out: THREE.Vector3) {
  const R = 1.55;
  const w = 0.62;
  const twist = 1.5 * u;
  const r = R + v * w * Math.cos(twist);
  return out.set(r * Math.cos(u), r * Math.sin(u), v * w * Math.sin(twist) + 0.26 * Math.sin(2 * u));
}

function randomInShell(out: THREE.Vector3) {
  const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
  return out.copy(dir).multiplyScalar(3 + Math.random() * 3.5);
}

function buildParticles(count: number) {
  const target = new Float32Array(count * 3);
  const random = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const strands = 11;
  const v3 = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2;
    // 82% of particles sit on discrete strands, the rest fill the band softly.
    const onStrand = Math.random() < 0.82;
    const v = onStrand
      ? -1 + (2 * Math.floor(Math.random() * strands)) / (strands - 1) + (Math.random() - 0.5) * 0.025
      : Math.random() * 2 - 1;
    surface(u, v, v3);
    target.set([v3.x, v3.y, v3.z], i * 3);
    randomInShell(v3);
    random.set([v3.x, v3.y, v3.z], i * 3);
    seed[i] = Math.random();
  }
  return { target, random, seed };
}

function buildGraph(nodeCount: number) {
  const nodes: { t: THREE.Vector3; r: THREE.Vector3; s: number }[] = [];
  for (let i = 0; i < nodeCount; i++) {
    const t = surface(Math.random() * Math.PI * 2, Math.random() * 2 - 1, new THREE.Vector3());
    nodes.push({ t, r: randomInShell(new THREE.Vector3()), s: Math.random() });
  }

  // Connect each node to its two nearest neighbours (deduplicated).
  const edges = new Set<string>();
  nodes.forEach((n, i) => {
    nodes
      .map((m, j) => ({ j, d: n.t.distanceToSquared(m.t) }))
      .filter((x) => x.j !== i && x.d < 0.42)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => edges.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });

  const pairs = [...edges].map((e) => e.split('-').map(Number));
  const n = pairs.length * 2;
  const target = new Float32Array(n * 3);
  const random = new Float32Array(n * 3);
  const seed = new Float32Array(n);
  const end = new Float32Array(n);
  const edge = new Float32Array(n);
  pairs.forEach(([a, b], k) => {
    const phase = Math.random();
    [a, b].forEach((idx, side) => {
      const o = k * 2 + side;
      const node = nodes[idx];
      target.set([node.t.x, node.t.y, node.t.z], o * 3);
      random.set([node.r.x, node.r.y, node.r.z], o * 3);
      seed[o] = node.s;
      end[o] = side;
      edge[o] = phase;
    });
  });

  const nodeTarget = new Float32Array(nodeCount * 3);
  const nodeRandom = new Float32Array(nodeCount * 3);
  const nodeSeed = new Float32Array(nodeCount);
  nodes.forEach((node, i) => {
    nodeTarget.set([node.t.x, node.t.y, node.t.z], i * 3);
    nodeRandom.set([node.r.x, node.r.y, node.r.z], i * 3);
    nodeSeed[i] = node.s;
  });

  return { lines: { target, random, seed, end, edge }, nodes: { target: nodeTarget, random: nodeRandom, seed: nodeSeed } };
}

function pointsGeometry(target: Float32Array, random: Float32Array, seed: Float32Array) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(target, 3));
  g.setAttribute('aTarget', new THREE.BufferAttribute(target, 3));
  g.setAttribute('aRandom', new THREE.BufferAttribute(random, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  return g;
}

export default function NeuralManifold() {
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
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return; // No WebGL: the hero remains fully functional without the visual.
    }
    const pixelRatio = Math.min(window.devicePixelRatio, small ? 1.5 : 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.domElement.style.opacity = '0';
    renderer.domElement.style.transition = 'opacity 1.2s ease';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, mount.clientWidth / mount.clientHeight, 0.1, 50);
    camera.position.set(0, 0, 7.5);

    const group = new THREE.Group();
    scene.add(group);

    /* Shared uniforms — every layer moves as one system. */
    const uniforms = {
      uTime: { value: 0 },
      uAssemble: { value: reduce ? 1 : 0 },
      uScatter: { value: 0 },
      uPointer: { value: new THREE.Vector3(99, 99, 99) },
      uPointerStrength: { value: 0 },
      uColorA: { value: new THREE.Color() },
      uColorB: { value: new THREE.Color() },
      uOpacity: { value: 1 },
      uPixelRatio: { value: pixelRatio },
      uLineOpacity: { value: 0.3 },
      uLinesIn: { value: reduce ? 1 : 0 },
    };

    const p = buildParticles(small ? 6500 : 14000);
    const pointsMat = new THREE.ShaderMaterial({
      uniforms: { ...uniforms, uSize: { value: small ? 34 : 30 } },
      vertexShader: POINT_VERT,
      fragmentShader: POINT_FRAG,
      transparent: true,
      depthWrite: false,
    });
    const points = new THREE.Points(pointsGeometry(p.target, p.random, p.seed), pointsMat);

    const graph = buildGraph(small ? 140 : 260);
    const nodeMat = new THREE.ShaderMaterial({
      uniforms: { ...uniforms, uSize: { value: 78 } },
      vertexShader: POINT_VERT,
      fragmentShader: POINT_FRAG,
      transparent: true,
      depthWrite: false,
    });
    const nodes = new THREE.Points(pointsGeometry(graph.nodes.target, graph.nodes.random, graph.nodes.seed), nodeMat);

    const lineGeo = pointsGeometry(graph.lines.target, graph.lines.random, graph.lines.seed);
    lineGeo.setAttribute('aEnd', new THREE.BufferAttribute(graph.lines.end, 1));
    lineGeo.setAttribute('aEdge', new THREE.BufferAttribute(graph.lines.edge, 1));
    const lineMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: LINE_VERT,
      fragmentShader: LINE_FRAG,
      transparent: true,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);

    [points, nodes, lines].forEach((o) => {
      o.frustumCulled = false;
      group.add(o);
    });

    let dim = 1;
    let current: Theme | null = null;

    /* Layout: object sits right of the headline on wide screens, above it on phones. */
    const layout = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const narrow = w < 768;
      // Desktop: beside the headline, clear of the intro paragraph.
      // Phone: tucked into the upper corner and dimmed so text stays legible.
      group.position.set(narrow ? 1.05 : Math.min(2.2, camera.aspect * 1.3), narrow ? 1.75 : 0.45, 0);
      group.scale.setScalar(narrow ? 0.62 : 0.85);
      dim = narrow ? 0.55 : 1;
      if (current) applyTheme(current);
    };
    layout();

    /* Theme: additive glow on dark, normal blending on light (additive washes out). */
    const applyTheme = (t: Theme) => {
      const pal = PALETTE[t];
      uniforms.uColorA.value.set(pal.a);
      uniforms.uColorB.value.set(pal.b);
      current = t;
      uniforms.uOpacity.value = pal.opacity * dim;
      uniforms.uLineOpacity.value = pal.lines * dim;
      const blending = t === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending;
      [pointsMat, nodeMat, lineMat].forEach((m) => {
        m.blending = blending;
        m.needsUpdate = true;
      });
    };
    applyTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');

    /* Pointer → object-space position on the plane through the object's centre. */
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();
    const pointerLocal = new THREE.Vector3(99, 99, 99);
    const tilt = { x: 0, y: 0 };
    let pointerActive = false;

    const onPointerMove = (e: PointerEvent) => {
      ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      tilt.x = ndc.x;
      tilt.y = ndc.y;
      pointerActive = true;
    };
    const onPointerLeave = () => (pointerActive = false);

    const render = () => renderer.render(scene, camera);

    /* Animation loop. */
    let frame = 0;
    let running = false;
    let shown = false;
    const clock = new THREE.Clock(false);
    const introDelay = document.documentElement.classList.contains('intro') ? 0.85 : 0.15;
    let assembleClock = -introDelay;
    const smoothTilt = { x: 0, y: 0 };

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      uniforms.uTime.value = t;

      assembleClock += dt;
      const ap = THREE.MathUtils.clamp(assembleClock / 2.6, 0, 1);
      uniforms.uAssemble.value = ap;
      uniforms.uLinesIn.value = THREE.MathUtils.clamp((assembleClock - 1.6) / 1.2, 0, 1);

      // Scroll hand-over: dissolve as the hero leaves the viewport.
      const sp = THREE.MathUtils.clamp(window.scrollY / (mount.clientHeight * 0.9), 0, 1);
      uniforms.uScatter.value = sp * sp;

      // Cursor: gentle rotation parallax + local disturbance.
      smoothTilt.x += (tilt.x - smoothTilt.x) * 0.05;
      smoothTilt.y += (tilt.y - smoothTilt.y) * 0.05;
      group.rotation.set(1.02 - smoothTilt.y * 0.16, t * 0.07 + smoothTilt.x * 0.3, 0.35);
      camera.position.x = smoothTilt.x * 0.25;
      camera.position.y = smoothTilt.y * 0.18;
      camera.lookAt(group.position.x * 0.35, group.position.y * 0.35, 0);

      if (pointerActive) {
        raycaster.setFromCamera(ndc, camera);
        plane.constant = -group.position.z;
        if (raycaster.ray.intersectPlane(plane, hit)) {
          group.updateMatrixWorld();
          pointerLocal.lerp(group.worldToLocal(hit.clone()), 0.18);
        }
      }
      const targetStrength = pointerActive && ap > 0.9 ? 1 : 0;
      uniforms.uPointerStrength.value += (targetStrength - uniforms.uPointerStrength.value) * 0.06;
      uniforms.uPointer.value.copy(pointerLocal);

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

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(mount);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);
    if (fine && !reduce) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
    }
    const onResize = () => {
      layout();
      if (!running) render();
    };
    window.addEventListener('resize', onResize);

    applyThemeRef.current = (t) => {
      applyTheme(t);
      if (!running) render();
    };

    if (reduce) {
      group.rotation.set(1.02, 0.6, 0.35);
      camera.lookAt(group.position.x * 0.35, group.position.y * 0.35, 0);
      render();
      renderer.domElement.style.opacity = '1';
    }

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      [points, nodes, lines].forEach((o) => o.geometry.dispose());
      [pointsMat, nodeMat, lineMat].forEach((m) => m.dispose());
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      applyThemeRef.current = null;
    };
  }, []);

  useEffect(() => {
    applyThemeRef.current?.(theme);
  }, [theme]);

  return <div ref={mountRef} aria-hidden className="pointer-events-none absolute inset-0" />;
}
