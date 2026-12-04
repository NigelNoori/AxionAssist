import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * Oculon Studio signature 3D scene.
 *
 * The logo "O" is built in real 3D: a glossy lens ring (with an inner lens
 * element and glowing core) crossed by a tilted turquoise orbital ring.
 * Scroll progress (0 → 1) drives a choreographed story:
 *
 *   0.00 – 0.14  Logo locked together, floating, follows the pointer
 *   0.14 – 0.42  "Build"     — lens and orbit split apart, a wireframe twin appears
 *   0.42 – 0.68  "Automate"  — the logo spins, data rings expand, particles warp
 *   0.68 – 0.90  "Grow"      — the rings rise and re-lock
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
const ORBIT_DARK = new THREE.Color("#7DFFF4");
const LENS_DARK = new THREE.Color("#00BFAE");

// Logo proportions (match the 2D mark: lens r 17, orbit 27 × 8.5, tilted -28°).
const LENS_R = 1.15;
const LENS_TUBE = 0.27;
const ORBIT_R = 1.85;
const ORBIT_TUBE = 0.055;
const ORBIT_TILT_X = Math.acos(8.5 / 27); // seen edge-on enough to read as the 2D ellipse
const ORBIT_TILT_Z = (-28 * Math.PI) / 180;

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

  // Lens ring: glossy turquoise glass-metal that glows in the dark theme.
  const leftMat = new THREE.MeshPhysicalMaterial({
    color: opts.theme === "dark" ? LENS_DARK : TEAL_DEEP,
    emissive: TEAL,
    emissiveIntensity: opts.theme === "dark" ? 0.22 : 0.05,
    metalness: 0.55,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const rightMat = new THREE.MeshPhysicalMaterial({
    color: opts.theme === "dark" ? ORBIT_DARK : TEAL,
    emissive: TEAL,
    emissiveIntensity: opts.theme === "dark" ? 0.6 : 0.25,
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

  // Lens: the "O" ring + a thin inner lens element + glowing core.
  const lensGeo = new THREE.TorusGeometry(LENS_R, LENS_TUBE, 48, 180);
  const innerGeo = new THREE.TorusGeometry(LENS_R * 0.56, 0.022, 12, 140);
  const coreGeo = new THREE.SphereGeometry(0.16, 32, 16);
  const lensGhostGeo = new THREE.TorusGeometry(LENS_R, LENS_TUBE * 1.35, 8, 36);
  const innerMat = new THREE.MeshBasicMaterial({ color: 0x7dfff4, transparent: true, opacity: 0.45 });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0x7dfff4 });
  const lensGroup = new THREE.Group();
  lensGroup.add(new THREE.Mesh(lensGeo, leftMat), new THREE.Mesh(innerGeo, innerMat), new THREE.Mesh(coreGeo, coreMat));
  lensGroup.add(new THREE.Mesh(lensGhostGeo, ghostMat));
  const left = { group: lensGroup, disposables: [lensGeo, innerGeo, coreGeo, lensGhostGeo] };

  // Orbit: thin glowing ring tilted like the 2D mark, with a light travelling along it.
  const orbitGeo = new THREE.TorusGeometry(ORBIT_R, ORBIT_TUBE, 16, 240);
  const orbitGhostGeo = new THREE.TorusGeometry(ORBIT_R, ORBIT_TUBE * 3, 6, 48);
  const glintGeo = new THREE.SphereGeometry(0.085, 20, 12);
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xe6fffc, transparent: true, opacity: 0 });
  const orbitGroup = new THREE.Group();
  orbitGroup.rotation.set(ORBIT_TILT_X, 0, 0);
  const orbitTilt = new THREE.Group();
  orbitTilt.rotation.z = ORBIT_TILT_Z;
  orbitTilt.add(orbitGroup);
  const glint = new THREE.Mesh(glintGeo, glintMat);
  orbitGroup.add(new THREE.Mesh(orbitGeo, rightMat), new THREE.Mesh(orbitGhostGeo, ghostMat), glint);
  const right = { group: orbitTilt, disposables: [orbitGeo, orbitGhostGeo, glintGeo] };

  // Pivots let the lens and the orbit drift apart and spin independently.
  const leftPivot = new THREE.Group();
  const rightPivot = new THREE.Group();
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

    // Lens and orbit drift apart and turn on their own axes in "Build"
    const spread = portrait ? 0.45 : 1.15;
    leftPivot.position.x = -split * spread;
    rightPivot.position.x = split * spread;
    leftPivot.position.z = split * 0.6;
    rightPivot.position.z = -split * 0.6;
    leftPivot.rotation.y = split * 0.9;
    rightPivot.rotation.y = -split * 0.9;
    leftPivot.rotation.x = split * 0.35;
    rightPivot.rotation.x = -split * 0.35;

    ghostMat.opacity = wire * 0.35;

    // A light travels around the orbit; brightest while the story plays.
    const ga = t * 0.9;
    glint.position.set(Math.cos(ga) * ORBIT_R, Math.sin(ga) * ORBIT_R, 0);
    glintMat.opacity = 0.55 + 0.45 * Math.max(orbit * (1 - grow), split);
    coreMat.color.setHSL(0.48, 1, 0.68 + Math.sin(t * 2) * 0.06);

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
      leftMat.color.copy(dark ? LENS_DARK : TEAL_DEEP);
      leftMat.emissiveIntensity = dark ? 0.22 : 0.05;
      rightMat.color.copy(dark ? ORBIT_DARK : TEAL);
      rightMat.emissiveIntensity = dark ? 0.6 : 0.25;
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
      [leftMat, rightMat, ghostMat, ringMat, particleMat, innerMat, coreMat, glintMat].forEach((m) => m.dispose());
      envTex.dispose();
      dotTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
