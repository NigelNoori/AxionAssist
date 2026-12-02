import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * Axion Assist signature 3D scene.
 *
 * The two logo arches are built as real 3D tubes that follow the logo's
 * centre-line. Scroll progress (0 → 1) drives a choreographed story:
 *
 *   0.00 – 0.14  Logo locked together, floating, follows the pointer
 *   0.14 – 0.42  "Build"     — arches split apart, a wireframe twin appears
 *   0.42 – 0.68  "Automate"  — arches orbit, data rings expand, particles warp
 *   0.68 – 0.90  "Grow"      — arches rise and re-lock
 *   0.90 – 1.00  Final lock-up, camera settles for the CTA
 */

export type AxionSceneTheme = "dark" | "light";

export interface AxionSceneHandle {
  setProgress: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  setTheme: (t: AxionSceneTheme) => void;
  setActive: (active: boolean) => void;
  dispose: () => void;
}

const TEAL = new THREE.Color("#00E5D1");
const TEAL_DEEP = new THREE.Color("#008A7E");
const INK = new THREE.Color("#0B1215");
const SILVER = new THREE.Color("#EEF4F5");

// Logo centre-lines (from the SVG mark, mapped to world units, y up).
const LEFT_POINTS = [
  [-2.07, -0.67],
  [-1.62, 0.08],
  [-1.3, 0.56],
  [-0.97, 0.83],
  [-0.64, 0.56],
  [-0.34, 0.08],
  [-0.06, -0.32],
] as const;
// Turquoise ribbon: right leg up to the peak, down the left leg, then it folds
// into the flat band along the bottom (the dark triangle in the logo).
const RIGHT_POINTS = [
  [1.97, -0.67],
  [1.52, 0.08],
  [1.24, 0.56],
  [0.97, 0.83],
  [0.66, 0.56],
  [0.34, 0.1],
  [0.06, -0.3],
  [0.22, -0.44],
  [0.62, -0.46],
  [1.02, -0.46],
] as const;
const TUBE_RADIUS = 0.3;

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}
/** Map p from [a, b] to [0, 1] with smoothstep easing. */
function seg(p: number, a: number, b: number) {
  const t = clamp01((p - a) / (b - a));
  return t * t * (3 - 2 * t);
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function buildArch(points: readonly (readonly [number, number])[], z: number) {
  // centripetal Catmull-Rom keeps the rounded peaks and the tight fold
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y]) => new THREE.Vector3(x, y, z)),
    false,
    "centripetal",
  );
  const tube = new THREE.TubeGeometry(curve, 160, TUBE_RADIUS, 40, false);
  const capGeo = new THREE.SphereGeometry(TUBE_RADIUS, 40, 20);
  return { curve, tube, capGeo };
}

export function detectWebGL(): { ok: boolean; software: boolean } {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return { ok: false, software: true };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return { ok: true, software: /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer) };
  } catch {
    return { ok: false, software: true };
  }
}

export function createAxionScene(
  container: HTMLElement,
  opts: { theme: AxionSceneTheme; lowPower?: boolean },
): AxionSceneHandle {
  const lowPower = !!opts.lowPower;
  const renderer = new THREE.WebGLRenderer({
    antialias: !lowPower,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(lowPower ? 1 : Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  // Image-based lighting gives the tubes believable reflections.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
  keyLight.position.set(3, 4, 6);
  scene.add(keyLight);
  const tealLight = new THREE.PointLight(TEAL, 18, 14, 1.6);
  tealLight.position.set(2.5, 1.5, 3);
  scene.add(tealLight);
  const rimLight = new THREE.PointLight(0x5cfff0, 10, 12, 1.8);
  rimLight.position.set(-3, -1.5, -2);
  scene.add(rimLight);

  /* ---------------- Logo arches ---------------- */
  const logo = new THREE.Group();
  scene.add(logo);

  const leftMat = new THREE.MeshPhysicalMaterial({
    color: opts.theme === "dark" ? SILVER : INK,
    metalness: opts.theme === "dark" ? 0.85 : 0.35,
    roughness: opts.theme === "dark" ? 0.22 : 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
  });
  const rightMat = new THREE.MeshPhysicalMaterial({
    color: TEAL,
    emissive: TEAL,
    emissiveIntensity: opts.theme === "dark" ? 0.32 : 0.12,
    metalness: 0.25,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: 0.35,
  });
  const ghostMat = new THREE.MeshBasicMaterial({
    color: TEAL,
    wireframe: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });

  function makeArchGroup(points: readonly (readonly [number, number])[], z: number, mat: THREE.Material) {
    const { tube, capGeo, curve } = buildArch(points, z);
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(tube, mat);
    g.add(mesh);
    const startCap = new THREE.Mesh(capGeo, mat);
    startCap.position.copy(curve.getPoint(0));
    const endCap = new THREE.Mesh(capGeo, mat);
    endCap.position.copy(curve.getPoint(1));
    g.add(startCap, endCap);

    // Low-poly wireframe twin for the "Build" chapter.
    const ghostTube = new THREE.TubeGeometry(curve, 48, TUBE_RADIUS * 1.35, 8, false);
    const ghost = new THREE.Mesh(ghostTube, ghostMat);
    g.add(ghost);
    return { group: g, disposables: [tube, capGeo, ghostTube] };
  }

  const left = makeArchGroup(LEFT_POINTS, -0.12, leftMat);
  const right = makeArchGroup(RIGHT_POINTS, 0.12, rightMat);
  // Pivot each arch around its own centre so it can spin independently.
  const leftPivot = new THREE.Group();
  const rightPivot = new THREE.Group();
  left.group.position.set(1.05, 0, 0);
  right.group.position.set(-1.05, 0, 0);
  leftPivot.position.set(-1.05, 0, 0);
  rightPivot.position.set(1.05, 0, 0);
  leftPivot.add(left.group);
  rightPivot.add(right.group);
  logo.add(leftPivot, rightPivot);

  /* ---------------- Data rings ---------------- */
  const rings = new THREE.Group();
  const ringGeos: THREE.BufferGeometry[] = [];
  const ringMat = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, depthWrite: false });
  for (let i = 0; i < 3; i++) {
    const geo = new THREE.TorusGeometry(2.6 + i * 0.75, 0.008 + i * 0.002, 6, 220);
    ringGeos.push(geo);
    const ring = new THREE.Mesh(geo, ringMat);
    ring.rotation.set(Math.PI / 2.4 + i * 0.35, i * 0.6, 0);
    rings.add(ring);
    // Little "agent nodes" travelling along each ring.
    for (let n = 0; n < 4; n++) {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshBasicMaterial({ color: 0x5cfff0 }));
      const a = (n / 4) * Math.PI * 2 + i;
      node.position.set(Math.cos(a) * (2.6 + i * 0.75), Math.sin(a) * (2.6 + i * 0.75), 0);
      node.userData.isNode = true;
      ring.add(node);
    }
  }
  scene.add(rings);

  /* ---------------- Particle field ---------------- */
  const PARTICLES = lowPower ? 900 : 2600;
  const positions = new Float32Array(PARTICLES * 3);
  const seeds = new Float32Array(PARTICLES);
  for (let i = 0; i < PARTICLES; i++) {
    const r = 4 + Math.random() * 14;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
    positions[i * 3 + 2] = r * Math.cos(phi) - 4;
    seeds[i] = Math.random();
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  // Soft round sprite so particles never render as squares when they fly past the camera.
  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const dctx = dot.getContext("2d")!;
  const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.4, "rgba(255,255,255,0.85)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  dctx.fillStyle = grad;
  dctx.fillRect(0, 0, 64, 64);
  const dotTex = new THREE.CanvasTexture(dot);
  const particleMat = new THREE.PointsMaterial({
    map: dotTex,
    alphaTest: 0.01,
    color: opts.theme === "dark" ? TEAL : TEAL_DEEP,
    size: lowPower ? 0.05 : 0.035,
    sizeAttenuation: true,
    transparent: true,
    opacity: opts.theme === "dark" ? 0.75 : 0.5,
    depthWrite: false,
    blending: opts.theme === "dark" ? THREE.AdditiveBlending : THREE.NormalBlending,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  /* ---------------- State ---------------- */
  let progress = 0;
  let smoothProgress = 0;
  const pointer = new THREE.Vector2();
  const smoothPointer = new THREE.Vector2();
  let active = true;
  let portrait = false;
  let raf = 0;
  const clock = new THREE.Clock();

  function resize() {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull back on narrow (portrait) screens so the whole logo fits.
    portrait = w / h < 0.9;
    camera.fov = portrait ? 58 : 36;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!active) return;
    const t = clock.getElapsedTime();

    smoothProgress += (progress - smoothProgress) * 0.085;
    smoothPointer.lerp(pointer, 0.06);
    const p = smoothProgress;

    const split = seg(p, 0.14, 0.34) * (1 - seg(p, 0.7, 0.88));
    const orbit = seg(p, 0.42, 0.68);
    const grow = seg(p, 0.68, 0.9);
    const finale = seg(p, 0.9, 1);
    const wire = seg(p, 0.16, 0.3) * (1 - seg(p, 0.42, 0.5));
    const ringsIn = seg(p, 0.4, 0.52) * (1 - seg(p, 0.72, 0.84));

    // Intro: logo sits beside the headline (desktop) or above it (mobile),
    // then glides to centre stage as the story begins.
    const intro = 1 - seg(p, 0.06, 0.2);
    const introX = portrait ? 0 : 2.05;
    const introY = portrait ? 3.05 : 0;
    // On mobile the chapter cards sit at the bottom, so keep the logo high.
    const mobileLift = portrait ? 1.75 * (1 - finale) : 0;
    // Desktop: slide the logo away from whichever side the chapter card is on
    // (Build = card left, Automate = card right, Grow = card left).
    const sideShift = portrait
      ? 0
      : 1.15 * seg(p, 0.14, 0.22) * (1 - seg(p, 0.38, 0.46)) -
        1.15 * seg(p, 0.42, 0.5) * (1 - seg(p, 0.62, 0.7)) +
        1.15 * seg(p, 0.68, 0.76) * (1 - seg(p, 0.86, 0.92));
    logo.position.x = introX * intro + sideShift;
    // Chapters: slightly smaller so the logo never fights the cards; finale: lift + shrink above the CTA.
    const chapterScale = portrait ? 0.6 : lerp(1, 0.82, seg(p, 0.14, 0.22));
    logo.scale.setScalar((portrait ? lerp(0.5, chapterScale, 1 - intro) : lerp(0.82, chapterScale, 1 - intro)) * (1 - finale * 0.18));

    // Whole-logo float + pointer parallax
    logo.position.y =
      Math.sin(t * 0.9) * 0.06 + introY * intro + mobileLift * (1 - intro) + lerp(0, 0.35, grow) + finale * (portrait ? 0.6 : 0.45);
    logo.rotation.x = smoothPointer.y * 0.18 + lerp(0, -0.25, split) + lerp(0, 0.2, orbit) * (1 - grow);
    logo.rotation.y = smoothPointer.x * 0.32 + Math.sin(t * 0.35) * 0.05 + orbit * Math.PI * 2;
    logo.rotation.z = lerp(0, -0.08, split);

    // Arches drift apart and spin on their own axes in "Build"
    const spread = portrait ? 0.3 : 0.85;
    leftPivot.position.x = -1.05 - split * spread;
    rightPivot.position.x = 1.05 + split * spread;
    leftPivot.position.z = split * 0.6;
    rightPivot.position.z = -split * 0.6;
    leftPivot.rotation.y = split * 0.9;
    rightPivot.rotation.y = -split * 0.9;
    leftPivot.rotation.x = split * 0.35;
    rightPivot.rotation.x = -split * 0.35;

    ghostMat.opacity = wire * 0.35;

    // Agent rings expand during "Automate"
    ringMat.opacity = ringsIn * 0.55;
    rings.scale.setScalar(0.6 + ringsIn * 0.5);
    rings.rotation.z = t * 0.12;
    rings.children.forEach((ring, i) => {
      ring.rotation.z = t * (0.25 + i * 0.12) * (i % 2 ? -1 : 1);
      ring.children.forEach((c) => {
        if (c.userData.isNode) (c as THREE.Mesh).visible = ringsIn > 0.05;
      });
    });

    // Particles: slow drift, then a "warp" streak toward the camera mid-story
    const warp = seg(p, 0.42, 0.55) * (1 - seg(p, 0.62, 0.74));
    particles.rotation.y = t * 0.02 + smoothPointer.x * 0.05;
    particles.rotation.x = smoothPointer.y * 0.03;
    particles.position.z = warp * 5 + p * 2;
    particleMat.size = (lowPower ? 0.05 : 0.035) * (1 + warp * 1.8);

    // Camera dolly
    camera.position.z = lerp(9, 7.2, seg(p, 0.1, 0.35)) + lerp(0, 1.8, orbit) * (1 - grow) - finale * 0.6;
    camera.position.x = smoothPointer.x * 0.35;
    camera.position.y = smoothPointer.y * 0.2 + lerp(0, 0.4, grow);
    camera.lookAt(0, lerp(0, 0.25, grow), 0);

    tealLight.position.x = Math.sin(t * 0.6) * 3.2;
    tealLight.position.y = Math.cos(t * 0.4) * 1.8;
    rightMat.emissiveIntensity = (rightMat.userData.baseEmissive ?? 0.3) + Math.sin(t * 2) * 0.05 + finale * 0.15;

    renderer.render(scene, camera);
  }
  rightMat.userData.baseEmissive = rightMat.emissiveIntensity;
  frame();

  return {
    setProgress(p) {
      progress = clamp01(p);
    },
    setPointer(x, y) {
      pointer.set(x, y);
    },
    setActive(a) {
      active = a;
      if (a) clock.getDelta();
    },
    setTheme(theme) {
      const dark = theme === "dark";
      leftMat.color.copy(dark ? SILVER : INK);
      leftMat.metalness = dark ? 0.85 : 0.35;
      leftMat.roughness = dark ? 0.22 : 0.3;
      rightMat.emissiveIntensity = dark ? 0.32 : 0.12;
      rightMat.userData.baseEmissive = rightMat.emissiveIntensity;
      particleMat.color.copy(dark ? TEAL : TEAL_DEEP);
      particleMat.opacity = dark ? 0.75 : 0.5;
      particleMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      particleMat.needsUpdate = true;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      [...left.disposables, ...right.disposables, ...ringGeos, particleGeo].forEach((g) => g.dispose());
      rings.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.userData.isNode) {
          m.geometry.dispose();
          (m.material as THREE.Material).dispose();
        }
      });
      [leftMat, rightMat, ghostMat, ringMat, particleMat].forEach((m) => m.dispose());
      envTex.dispose();
      dotTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
