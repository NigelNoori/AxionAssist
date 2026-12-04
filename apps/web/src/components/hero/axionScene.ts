import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * Oculon Studio signature 3D scene.
 *
 * The logo is built in real 3D from the same parts as the 2D mark: an outer
 * ring with crosshair ticks, an "eye" lens, orbit paths with four nodes, and
 * an inner iris (ring, shutter blades, mist ring, glowing centre).
 * Scroll progress (0 → 1) drives a choreographed story:
 *
 *   0.00 – 0.14  Logo locked together, floating, follows the pointer
 *   0.14 – 0.42  "Build"     — the iris lifts out of the frame, a wireframe twin appears
 *   0.42 – 0.68  "Automate"  — the logo spins, data rings expand, particles warp
 *   0.68 – 0.90  "Grow"      — the iris settles back into the frame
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

const TEAL = new THREE.Color("#2FBCD0"); // logo cyan
const TEAL_DEEP = new THREE.Color("#11788A");
const SLATE = new THREE.Color("#7690A6");
const SLATE_DEEP = new THREE.Color("#4E6579");
const MIST = new THREE.Color("#98B1C0");
const MIST_DEEP = new THREE.Color("#5F7889");

// The 2D logo is drawn on a 480 px grid; U maps its pixels to world units (outer ring r 194 px).
const U = 0.0095;
const OUTER_R = 194 * U;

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

  /* ---------------- Logo ---------------- */
  const logo = new THREE.Group();
  scene.add(logo);

  const dark0 = opts.theme === "dark";
  // Mist-grey iris ring.
  const leftMat = new THREE.MeshPhysicalMaterial({
    color: MIST_DEEP,
    metalness: 0.35,
    roughness: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });
  // Glowing cyan lines and rings.
  const rightMat = new THREE.MeshPhysicalMaterial({
    color: TEAL_DEEP,
    emissive: TEAL,
    emissiveIntensity: dark0 ? 0.45 : 0.2,
    metalness: 0.3,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  // Slate orbit paths, ticks and nodes.
  const slateMat = new THREE.MeshStandardMaterial({
    color: SLATE_DEEP,
    emissive: SLATE,
    emissiveIntensity: dark0 ? 0.2 : 0,
    metalness: 0.1,
    roughness: 0.6,
  });
  // Keep reflections subtle so the logo's own colours read (cyan vs slate).
  leftMat.envMapIntensity = 0.5;
  rightMat.envMapIntensity = 0.35;
  slateMat.envMapIntensity = 0.15;
  const ghostMat = new THREE.MeshBasicMaterial({
    color: TEAL,
    wireframe: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const coreMat = new THREE.MeshBasicMaterial({ color: TEAL });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0 });

  const geos: THREE.BufferGeometry[] = [];
  // 2D logo pixels (y down) → world (y up)
  const v = (x: number, y: number, z = 0) => new THREE.Vector3(x * U, -y * U, z);
  function tube(curve: THREE.Curve<THREE.Vector3>, radius: number, closed: boolean, segments = 160) {
    const g = new THREE.TubeGeometry(curve, segments, radius, 10, closed);
    geos.push(g);
    return g;
  }
  function loop(points: THREE.Vector3[], radius: number) {
    return tube(new THREE.CatmullRomCurve3(points, true, "centripetal"), radius, true, Math.max(160, points.length * 2));
  }
  function circlePts(r: number, n = 160, z = 0) {
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return v(Math.cos(a) * r, Math.sin(a) * r, z);
    });
  }
  function mesh(g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D) {
    const o = new THREE.Mesh(g, m);
    parent.add(o);
    return o;
  }

  /* Frame: outer ring, ticks, eye lens, orbit paths, nodes */
  const frameGroup = new THREE.Group();
  const outerRing = new THREE.TorusGeometry(OUTER_R, 0.03, 16, 220);
  geos.push(outerRing);
  mesh(outerRing, rightMat, frameGroup);
  for (const [a, b] of [[[0, -222], [0, -168]], [[0, 168], [0, 222]], [[-222, 0], [-168, 0]], [[168, 0], [222, 0]]] as const) {
    mesh(tube(new THREE.LineCurve3(v(a[0], a[1]), v(b[0], b[1])), 0.012, false, 4), slateMat, frameGroup);
  }
  // Eye lens: two circular arcs (r 235.5 px) meeting at the outer ring.
  const ER = 235.5;
  const EC = ER - 102;
  const eye: THREE.Vector3[] = [];
  const a0 = Math.atan2(EC, 194);
  for (let i = 0; i <= 60; i++) {
    const a = Math.PI - a0 - ((Math.PI - 2 * a0) * i) / 60; // left → right over the top
    eye.push(v(Math.cos(a) * ER, EC - Math.sin(a) * ER));
  }
  for (let i = 1; i < 60; i++) {
    const a = a0 + ((Math.PI - 2 * a0) * i) / 60; // right → left under the bottom
    eye.push(v(Math.cos(a) * ER, -EC + Math.sin(a) * ER));
  }
  mesh(loop(eye, 0.015), rightMat, frameGroup);
  // Vertical orbit ellipse
  mesh(loop(Array.from({ length: 160 }, (_, i) => {
    const a = (i / 160) * Math.PI * 2;
    return v(Math.cos(a) * 103, Math.sin(a) * 193, -0.04);
  }), 0.012), slateMat, frameGroup);
  // Four orbit lobes, each between two nodes
  for (let k = 0; k < 4; k++) {
    const rot = (k * Math.PI) / 2;
    const r = (x: number, y: number) => {
      const c = Math.cos(rot);
      const sn = Math.sin(rot);
      return v(x * c - y * sn, x * sn + y * c, 0.04);
    };
    mesh(tube(new THREE.CubicBezierCurve3(r(0, -112), r(-108, -206), r(-206, -108), r(-113, 0)), 0.012, false, 80), slateMat, frameGroup);
  }
  const nodeGeo = new THREE.SphereGeometry(5.5 * U * 1.3, 16, 10);
  geos.push(nodeGeo);
  for (const [x, y] of [[0, -112], [0, 112], [-113, 0], [113, 0]] as const) {
    mesh(nodeGeo, slateMat, frameGroup).position.copy(v(x, y, 0.04));
  }
  // Light travelling around the outer ring
  const glintGeo = new THREE.SphereGeometry(0.06, 16, 10);
  geos.push(glintGeo);
  const glint = mesh(glintGeo, glintMat, frameGroup);
  // Wireframe twin of the frameGroup for "Build"
  const frameGhost = new THREE.TorusGeometry(OUTER_R, 0.09, 6, 48);
  geos.push(frameGhost);
  mesh(frameGhost, ghostMat, frameGroup);

  /* Iris: inner ring, shutter blades, mist ring, centre */
  const iris = new THREE.Group();
  const innerRing = new THREE.TorusGeometry(101 * U, 0.042, 16, 160);
  geos.push(innerRing);
  mesh(innerRing, rightMat, iris);
  const blades = new THREE.Group();
  for (let k = 0; k < 6; k++) {
    const phi = ((k * 60 + 15) * Math.PI) / 180;
    const x0 = 57 * Math.cos(phi);
    const y0 = 57 * Math.sin(phi);
    const L = Math.sqrt(101 * 101 - 57 * 57);
    const x1 = x0 + Math.sin(phi) * L;
    const y1 = y0 - Math.cos(phi) * L;
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2;
    const n = Math.hypot(mx, my);
    mesh(tube(new THREE.QuadraticBezierCurve3(v(x0, y0, 0.03), v(mx + (mx / n) * 12, my + (my / n) * 12, 0.03), v(x1, y1, 0.03)), 0.011, false, 40), rightMat, blades);
  }
  iris.add(blades);
  const mistRing = new THREE.TorusGeometry(57 * U, 0.03, 16, 120);
  geos.push(mistRing);
  mesh(mistRing, leftMat, iris).position.z = 0.05;
  const coreGeo = new THREE.SphereGeometry(12.5 * U * 1.25, 24, 16);
  geos.push(coreGeo);
  mesh(coreGeo, coreMat, iris).position.z = 0.06;
  const irisGhost = new THREE.TorusGeometry(101 * U, 0.1, 6, 36);
  geos.push(irisGhost);
  mesh(irisGhost, ghostMat, iris);

  // Pivots let the iris and the frameGroup drift apart and turn independently.
  const leftPivot = new THREE.Group();
  const rightPivot = new THREE.Group();
  leftPivot.add(iris);
  rightPivot.add(frameGroup);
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

    // "Build": the iris lifts forward out of the frame and both turn — an exploded view
    const spread = portrait ? 0.3 : 0.7;
    leftPivot.position.x = -split * spread;
    rightPivot.position.x = split * spread;
    leftPivot.position.z = split * 1.2;
    rightPivot.position.z = -split * 0.6;
    leftPivot.rotation.y = split * 0.9;
    rightPivot.rotation.y = -split * 0.9;
    leftPivot.rotation.x = split * 0.35;
    rightPivot.rotation.x = -split * 0.35;

    ghostMat.opacity = wire * 0.35;

    // The shutter turns slowly; a light travels around the outer ring.
    blades.rotation.z = -t * 0.18;
    const ga = t * 0.7;
    glint.position.set(Math.cos(ga) * OUTER_R, Math.sin(ga) * OUTER_R, 0.02);
    glintMat.opacity = 0.5 + 0.5 * Math.max(orbit * (1 - grow), split);
    coreMat.color.copy(TEAL).offsetHSL(0, 0, Math.sin(t * 2) * 0.06);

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
      leftMat.color.copy(MIST_DEEP);
      rightMat.color.copy(TEAL_DEEP);
      rightMat.emissiveIntensity = dark ? 0.45 : 0.2;
      slateMat.color.copy(SLATE_DEEP);
      slateMat.emissiveIntensity = dark ? 0.2 : 0;
      rightMat.userData.baseEmissive = rightMat.emissiveIntensity;
      particleMat.color.copy(dark ? TEAL : TEAL_DEEP);
      particleMat.opacity = dark ? 0.75 : 0.5;
      particleMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      particleMat.needsUpdate = true;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      [...geos, ...ringGeos, particleGeo].forEach((g) => g.dispose());
      rings.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.userData.isNode) {
          m.geometry.dispose();
          (m.material as THREE.Material).dispose();
        }
      });
      [leftMat, rightMat, slateMat, ghostMat, ringMat, particleMat, coreMat, glintMat].forEach((m) => m.dispose());
      envTex.dispose();
      dotTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
