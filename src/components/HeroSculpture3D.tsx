import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// Pre-allocated math helpers for zero GC inside render loop
const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _euler = new THREE.Euler();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createExtrudedLetterA(offsetX: number, scale = 1): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const s = scale;
  shape.moveTo(-0.56 * s + offsetX, -0.62 * s);
  shape.lineTo(-0.08 * s + offsetX, 0.68 * s);
  shape.lineTo(0.14 * s + offsetX, 0.68 * s);
  shape.lineTo(0.62 * s + offsetX, -0.62 * s);
  shape.lineTo(0.36 * s + offsetX, -0.62 * s);
  shape.lineTo(0.24 * s + offsetX, -0.26 * s);
  shape.lineTo(-0.22 * s + offsetX, -0.26 * s);
  shape.lineTo(-0.33 * s + offsetX, -0.62 * s);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.14 * s + offsetX, -0.04 * s);
  hole.lineTo(0.16 * s + offsetX, -0.04 * s);
  hole.lineTo(0.02 * s + offsetX, 0.38 * s);
  hole.closePath();
  shape.holes.push(hole);

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.032,
    bevelSegments: 3,
    curveSegments: 8,
  });
}

function createHexFrameGeometry(outerR: number, innerR: number, depth: number): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 - Math.PI / 2;
    const x = Math.cos(angle) * outerR;
    const y = Math.sin(angle) * outerR;
    if (i === 0) outer.moveTo(x, y);
    else outer.lineTo(x, y);
  }
  outer.closePath();

  const inner = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 - Math.PI / 2;
    const x = Math.cos(angle) * innerR;
    const y = Math.sin(angle) * innerR;
    if (i === 0) inner.moveTo(x, y);
    else inner.lineTo(x, y);
  }
  inner.closePath();
  outer.holes.push(inner);

  return new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
}

export const HeroSculpture3D: React.FC<{
  theme?: "dark" | "light";
  onInteract?: () => void;
}> = ({ theme = "dark", onInteract }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [activePreset, setActivePreset] = useState<"orbit" | "wireframe" | "pulse">("orbit");
  const presetRef = useRef<"orbit" | "wireframe" | "pulse">("orbit");
  const themeRef = useRef<"dark" | "light">(theme);

  useEffect(() => {
    presetRef.current = activePreset;
  }, [activePreset]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    const isSoftwareGl = detectSoftwareGl();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 540;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.9);

    // Mandatory studio environment reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Balanced warm/cool studio 3-point rig
    const hemiLight = new THREE.HemisphereLight(0xa5b4fc, 0x1a1412, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe6fffa, 2.2);
    keyLight.position.set(4.5, 5.5, 6.0);
    scene.add(keyLight);

    const turquoiseRimLight = new THREE.PointLight(0x00e5d1, 14, 18, 1.6);
    turquoiseRimLight.position.set(-3.2, 2.0, 2.8);
    scene.add(turquoiseRimLight);

    const backRimLight = new THREE.PointLight(0x45fff0, 9, 16, 1.7);
    backRimLight.position.set(3.4, -2.4, -2.5);
    scene.add(backRimLight);

    // Master sculpture group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Materials library (distinct metalness & roughness across adjacent parts)
    const brushedObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x16161e,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      anisotropy: 0.8,
      envMapIntensity: 1.5,
    });

    const satinTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x2c2c3a,
      metalness: 0.88,
      roughness: 0.34,
      clearcoat: 0.4,
      envMapIntensity: 1.3,
    });

    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1b24,
      metalness: 0.08,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 0.92,
      ior: 1.55,
      thickness: 1.2,
      clearcoat: 1.0,
      depthWrite: false,
    });

    const neonTurquoiseMat = new THREE.MeshStandardMaterial({
      color: 0x1affeb,
      emissive: 0x00e5d1,
      emissiveIntensity: 2.3,
      roughness: 0.25,
      metalness: 0.2,
    });

    const wireframeLineMat = new THREE.LineBasicMaterial({
      color: 0x00e5d1,
      transparent: true,
      opacity: 0.58,
    });

    const subtleGridLineMat = new THREE.LineBasicMaterial({
      color: 0x45455a,
      transparent: true,
      opacity: 0.32,
    });

    // 1. Central Interlocking "AA" Emblem Group
    const emblemGroup = new THREE.Group();
    rootGroup.add(emblemGroup);

    const leftAGeo = createExtrudedLetterA(-0.34, 0.96);
    leftAGeo.center();
    const leftAMesh = new THREE.Mesh(leftAGeo, brushedObsidianMat);
    leftAMesh.position.set(-0.32, 0, -0.06);
    emblemGroup.add(leftAMesh);

    const leftAEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(leftAGeo, 28),
      new THREE.LineBasicMaterial({ color: 0x7c7c96, transparent: true, opacity: 0.5 })
    );
    leftAMesh.add(leftAEdges);

    const rightAGeo = createExtrudedLetterA(0.34, 0.96);
    rightAGeo.center();
    const rightAMesh = new THREE.Mesh(rightAGeo, satinTitaniumMat);
    rightAMesh.position.set(0.32, -0.02, 0.08);
    emblemGroup.add(rightAMesh);

    const rightAEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(rightAGeo, 28),
      wireframeLineMat
    );
    rightAMesh.add(rightAEdges);

    // Glowing turquoise interlocking energy bar uniting both A letters
    const bridgeGeo = new THREE.BoxGeometry(1.18, 0.075, 0.34);
    const bridgeMesh = new THREE.Mesh(bridgeGeo, neonTurquoiseMat);
    bridgeMesh.position.set(0.02, -0.14, 0.02);
    emblemGroup.add(bridgeMesh);

    // 2. Faceted Hexagonal Crystalline Frame around "AA"
    const hexOuterGeo = createHexFrameGeometry(1.64, 1.38, 0.26);
    hexOuterGeo.center();
    const hexFrameMesh = new THREE.Mesh(hexOuterGeo, smokedGlassMat);
    hexFrameMesh.renderOrder = 2;
    emblemGroup.add(hexFrameMesh);

    const hexEdgeLines = new THREE.LineSegments(
      new THREE.EdgesGeometry(hexOuterGeo, 20),
      wireframeLineMat
    );
    hexFrameMesh.add(hexEdgeLines);

    // Precision metallic corner nodes on the hexagon vertices
    const nodeGeo = new THREE.OctahedronGeometry(0.09, 0);
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3 - Math.PI / 2;
      const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? neonTurquoiseMat : brushedObsidianMat);
      node.position.set(Math.cos(angle) * 1.54, Math.sin(angle) * 1.54, 0.06);
      emblemGroup.add(node);
    }

    // 3. Orbiting Holographic Neural Sphere
    const sphereGroup = new THREE.Group();
    rootGroup.add(sphereGroup);

    const icoOuterGeo = new THREE.IcosahedronGeometry(2.38, 1);
    const icoWireframe = new THREE.LineSegments(
      new THREE.EdgesGeometry(icoOuterGeo),
      subtleGridLineMat
    );
    sphereGroup.add(icoWireframe);

    const icoInnerGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const icoInnerWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(icoInnerGeo),
      new THREE.LineBasicMaterial({ color: 0x00e5d1, transparent: true, opacity: 0.24 })
    );
    sphereGroup.add(icoInnerWire);

    // 3 Tilted Luminous Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(2.42, 0.014, 12, 96);
    const ring1 = new THREE.Mesh(ringGeo1, neonTurquoiseMat);
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.16, 0);
    sphereGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.18, 0.009, 10, 88);
    const ring2 = new THREE.Mesh(ringGeo2, satinTitaniumMat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.2);
    sphereGroup.add(ring2);

    // 4 Curved Neon-Turquoise Energy Filaments (TubeGeometry)
    const filamentGeometries: THREE.TubeGeometry[] = [];
    for (let f = 0; f < 4; f++) {
      const pts: THREE.Vector3[] = [];
      const phase = (f * Math.PI) / 2;
      for (let step = 0; step <= 18; step++) {
        const t = (step / 18) * Math.PI * 1.45;
        const r = 1.92 + Math.sin(t * 2 + phase) * 0.38;
        pts.push(
          new THREE.Vector3(
            Math.cos(t + phase) * r,
            Math.sin(t * 1.5 + phase) * 1.35,
            Math.sin(t + phase) * r
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.016, 6, false);
      filamentGeometries.push(tubeGeo);
      const tubeMesh = new THREE.Mesh(tubeGeo, neonTurquoiseMat);
      sphereGroup.add(tubeMesh);
    }

    // 4. Instanced Glowing Neural Circuit Nodes (56 instances)
    const NODE_COUNT = 56;
    const instGeo = new THREE.IcosahedronGeometry(0.045, 0);
    const instMat = new THREE.MeshStandardMaterial({
      color: 0x45fff0,
      emissive: 0x00e5d1,
      emissiveIntensity: 1.9,
      roughness: 0.2,
      metalness: 0.4,
    });
    const instancedNodes = new THREE.InstancedMesh(instGeo, instMat, NODE_COUNT);
    instancedNodes.frustumCulled = false;

    const nodeMeta = Array.from({ length: NODE_COUNT }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.0 + (i % 5) * 0.14;
      const scale = 0.72 + ((i * 19) % 10) * 0.065;
      const speed = (i % 2 === 0 ? 1 : -1) * (0.12 + (i % 4) * 0.05);
      return { phi, theta, radius, scale, speed };
    });

    const colorTmp = new THREE.Color();
    nodeMeta.forEach((n, i) => {
      colorTmp.setHex(i % 3 === 0 ? 0x00e5d1 : i % 3 === 1 ? 0x5cfff0 : 0xd4e4ea);
      instancedNodes.setColorAt(i, colorTmp);
    });
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    sphereGroup.add(instancedNodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interactive cursor & scroll state
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let dragVelocityX = 0;
    let isDragging = false;
    let prevClientX = 0;
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);

      if (isDragging) {
        const dx = e.clientX - prevClientX;
        dragVelocityX += dx * 0.008;
        prevClientX = e.clientX;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevClientX = e.clientX;
      onInteract?.();
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / 900, 1.5);
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let manualSpin = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsed += dt;

      const mode = presetRef.current;
      const isLight = themeRef.current === "light";

      // Adapt wireframe & lattice colors dynamically for crisp contrast on light vs dark canvas
      wireframeLineMat.color.setHex(isLight ? 0x008a7e : 0x00e5d1);
      wireframeLineMat.opacity = isLight ? 0.72 : 0.58;
      subtleGridLineMat.color.setHex(isLight ? 0x476069 : 0x45455a);
      subtleGridLineMat.opacity = isLight ? 0.36 : 0.32;

      // Toggle wireframe highlight dynamically based on interactive preset
      brushedObsidianMat.wireframe = mode === "wireframe";
      satinTitaniumMat.wireframe = mode === "wireframe";
      neonTurquoiseMat.emissiveIntensity = mode === "pulse" ? 2.4 + Math.sin(elapsed * 4.5) * 1.1 : 2.2;

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 5.5, dt);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 5.5, dt);

      dragVelocityX = THREE.MathUtils.damp(dragVelocityX, 0, 4.5, dt);
      manualSpin += dragVelocityX;

      const speedMult = mode === "pulse" ? 1.7 : 1.0;

      // Floating vertical breathing + cursor-reactive parallax rotation
      rootGroup.position.y = Math.sin(elapsed * 1.25) * 0.12 - scrollFactor * 0.35;
      rootGroup.rotation.y =
        THREE.MathUtils.damp(
          rootGroup.rotation.y,
          pointerCurrent.x * 0.55 + manualSpin + scrollFactor * 0.9,
          4.5,
          dt
        );
      rootGroup.rotation.x = THREE.MathUtils.damp(
        rootGroup.rotation.x,
        -pointerCurrent.y * 0.35 + scrollFactor * 0.2,
        4.5,
        dt
      );

      // Independent counter-rotation for emblem & holographic neural shell
      emblemGroup.rotation.y = Math.sin(elapsed * 0.55 * speedMult) * 0.28;
      sphereGroup.rotation.y = elapsed * 0.18 * speedMult;
      sphereGroup.rotation.z = Math.sin(elapsed * 0.32) * 0.16;
      ring1.rotation.z = elapsed * 0.45 * speedMult;
      ring2.rotation.x = -Math.PI * 0.28 + Math.cos(elapsed * 0.35 * speedMult) * 0.2;

      // Animate instanced neural circuit nodes without per-frame allocations
      for (let i = 0; i < NODE_COUNT; i++) {
        const n = nodeMeta[i];
        const a = n.theta + elapsed * n.speed * speedMult;
        const r = n.radius + (mode === "pulse" ? Math.sin(elapsed * 3.5 + i) * 0.14 : 0);
        _pos.set(
          Math.sin(n.phi) * Math.cos(a) * r,
          Math.cos(n.phi) * r,
          Math.sin(n.phi) * Math.sin(a) * r
        );
        _euler.set(elapsed + i, elapsed * 0.7, 0);
        _quat.setFromEuler(_euler);
        const s = n.scale * (1 + Math.sin(elapsed * 2.2 + i) * 0.14);
        _scale.set(s, s, s);
        _mat4.compose(_pos, _quat, _scale);
        instancedNodes.setMatrixAt(i, _mat4);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);

      leftAGeo.dispose();
      rightAGeo.dispose();
      bridgeGeo.dispose();
      hexOuterGeo.dispose();
      nodeGeo.dispose();
      icoOuterGeo.dispose();
      icoInnerGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      instGeo.dispose();
      filamentGeometries.forEach((g) => g.dispose());

      brushedObsidianMat.dispose();
      satinTitaniumMat.dispose();
      smokedGlassMat.dispose();
      neonTurquoiseMat.dispose();
      wireframeLineMat.dispose();
      subtleGridLineMat.dispose();
      instMat.dispose();
      envTex.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onInteract]);

  return (
    <div className="relative w-full h-[440px] sm:h-[520px] lg:h-[600px] flex items-center justify-center select-none">
      {/* Ambient warm-amber radial glow behind the 3D centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 amber-glow-radial"
      />

      {/* Dedicated isolated WebGL canvas container (no backdrop-filter overlays over canvas) */}
      {!webglUnavailable ? (
        <div
          ref={mountRef}
          aria-label="Interactive 3D Axoin Assist neural emblem sculpture — drag or move cursor to inspect"
          className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
        />
      ) : (
        <div className="relative z-10 flex flex-col items-center justify-center w-72 h-72 rounded-full border border-[#008A7E]/30 dark:border-[#00E5D1]/30 bg-white dark:bg-[#111116]">
          <span className="font-serif text-6xl font-bold text-electric-glow">AA</span>
          <span className="mt-2 font-mono text-xs text-slate-500 dark:text-zinc-400">
            Axoin 3D Spatial Core
          </span>
        </div>
      )}

      {/* Minimal unobtrusive bottom mode dock (solid translucent bg, no backdrop-filter over WebGL) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 rounded-full bg-white/95 dark:bg-[#111116]/90 border border-[#D5E1E3] dark:border-[#22222C] shadow-sm dark:shadow-none p-1">
        {(
          [
            { id: "orbit", label: "Spatial Core" },
            { id: "wireframe", label: "Wireframe" },
            { id: "pulse", label: "Neural Pulse" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActivePreset(tab.id)}
            className={`px-3 py-1.5 rounded-full font-mono text-[11px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
              activePreset === tab.id
                ? "bg-[#00E5D1] text-[#070709] font-semibold"
                : "text-slate-600 dark:text-zinc-400 hover:text-[#0B1215] dark:hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};
