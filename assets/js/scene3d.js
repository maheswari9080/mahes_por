(function () {
const THREE = window.THREE;

const DOMAIN_NODES = [
  {
    id: 'ai',
    label: 'Applied AI & GenAI',
    pos: [1.65, 0.85, 0.55],
    color: 0x059669,
    summary: 'Azure AI Foundry, RAG workflows, and NLP/Vision models across 80+ Microsoft modules.',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Web',
    pos: [-1.55, 0.65, 0.8],
    color: 0xb4832c,
    summary: 'Responsive e-commerce & travel platforms: Green Glow, Shoplane, TravelYaari.',
  },
  {
    id: 'cloud',
    label: 'Azure Cloud & Security',
    pos: [1.2, -0.95, -0.7],
    color: 0x0d9488,
    summary: 'Cloud architecture, Microsoft Entra ID, governance, and Azure Virtual Desktop.',
  },
  {
    id: 'data',
    label: 'Data Science',
    pos: [-1.25, -0.85, -0.85],
    color: 0xd97706,
    summary: 'IBM Data Science & Machine Learning with Python, plus IBM Datathon 2026.',
  },
];

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisp;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float n = noise(normal * 2.6 + vec3(uTime * 0.42));
    float disp = (n - 0.5) * (0.24 + uPulse * 0.14);
    vDisp = disp;
    vec3 displaced = position + normal * disp;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uAccent;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisp;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.3);
    vec3 emerald = vec3(0.02, 0.59, 0.41);
    vec3 gold = vec3(0.76, 0.55, 0.19);
    vec3 base = mix(emerald, gold, clamp(vDisp * 2.8 + 0.5, 0.0, 1.0));
    vec3 finalCol = mix(base, uAccent, fresnel * 0.65) + fresnel * 0.25;
    gl_FragColor = vec4(finalCol, 0.92);
  }
`;

function initNeuralScene({ canvas, onSelectNode, onContextFailure }) {
  if (!canvas || !THREE || !THREE.OrbitControls) {
    onContextFailure?.();
    return null;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    onContextFailure?.();
    return null;
  }

  if (!renderer.getContext()) {
    onContextFailure?.();
    return null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / Math.max(canvas.clientHeight, 1), 0.1, 100);
  camera.position.set(0, 0.35, 6.2);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.5;

  const atelierGroup = new THREE.Group();
  atelierGroup.position.set(1.35, 0.1, 0);
  scene.add(atelierGroup);

  const disposables = [];
  const track = (obj) => {
    disposables.push(obj);
    return obj;
  };

  const coreUniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uAccent: { value: new THREE.Color(0x059669) },
  };
  const coreGeo = track(new THREE.IcosahedronGeometry(0.95, 4));
  const coreMat = track(new THREE.ShaderMaterial({
    vertexShader: CORE_VERTEX_SHADER,
    fragmentShader: CORE_FRAGMENT_SHADER,
    uniforms: coreUniforms,
    transparent: true,
  }));
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  atelierGroup.add(coreMesh);

  // Orbital glass rings
  const ringGeo = track(new THREE.TorusGeometry(1.48, 0.015, 16, 96));
  const ringMat = track(new THREE.MeshBasicMaterial({ color: 0xb4832c, transparent: true, opacity: 0.45 }));
  const ringA = new THREE.Mesh(ringGeo, ringMat);
  ringA.rotation.x = Math.PI * 0.34;
  atelierGroup.add(ringA);

  const ringBMat = track(new THREE.MeshBasicMaterial({ color: 0x059669, transparent: true, opacity: 0.32 }));
  const ringB = new THREE.Mesh(ringGeo, ringBMat);
  ringB.rotation.y = Math.PI * 0.42;
  ringB.scale.setScalar(1.18);
  atelierGroup.add(ringB);

  // Instanced synaptic particles
  const particleCount = 60;
  const pGeo = track(new THREE.SphereGeometry(0.025, 8, 8));
  const pMat = track(new THREE.MeshBasicMaterial({ color: 0x059669, transparent: true, opacity: 0.55 }));
  const particles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
  const dummy = new THREE.Object3D();
  const seeds = Array.from({ length: particleCount }, (_, i) => ({
    angle: (i / particleCount) * Math.PI * 2,
    radius: 1.7 + (i % 5) * 0.25,
    y: ((i % 7) - 3) * 0.35,
    speed: 0.15 + (i % 4) * 0.06,
  }));
  atelierGroup.add(particles);

  // Satellite nodes
  const satGeo = track(new THREE.OctahedronGeometry(0.18, 1));
  const satMeshes = [];
  const lineMat = track(new THREE.LineBasicMaterial({ color: 0x059669, transparent: true, opacity: 0.26 }));

  DOMAIN_NODES.forEach((node) => {
    const mat = track(new THREE.MeshStandardMaterial({
      color: node.color,
      roughness: 0.25,
      metalness: 0.45,
      emissive: node.color,
      emissiveIntensity: 0.2,
    }));
    const mesh = new THREE.Mesh(satGeo, mat);
    mesh.position.set(...node.pos);
    mesh.userData = { id: node.id };
    atelierGroup.add(mesh);
    satMeshes.push(mesh);

    const lineGeo = track(new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(...node.pos),
    ]));
    atelierGroup.add(new THREE.Line(lineGeo, lineMat));
  });

  scene.add(new THREE.AmbientLight(0xffffff, 1.3));
  const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.6);
  dirLight.position.set(4, 5, 4);
  scene.add(dirLight);

  let scrollProgress = 0;
  let targetAccent = new THREE.Color(0x059669);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  const onPointerDown = (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 5) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(satMeshes, false);
    if (hits.length > 0) {
      const id = hits[0].object.userData.id;
      focusNode(id);
      onSelectNode?.(id);
    }
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  function focusNode(id) {
    const spec = DOMAIN_NODES.find((n) => n.id === id);
    if (!spec) return;
    targetAccent = new THREE.Color(spec.color);
    coreUniforms.uPulse.value = 1.0;
    satMeshes.forEach((m) => {
      const active = m.userData.id === id;
      m.scale.setScalar(active ? 1.45 : 1.0);
    });
  }

  function updateScroll(progress) {
    scrollProgress = Math.max(0, Math.min(1, progress));
  }

  const onResize = () => {
    const w = canvas.clientWidth;
    const h = Math.max(canvas.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    atelierGroup.position.x = w < 900 ? 0 : 1.35 - scrollProgress * 1.2;
  };
  window.addEventListener('resize', onResize);

  let rafId = 0;
  const clock = new THREE.Clock();
  const animate = () => {
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;
    const elapsed = clock.getElapsedTime();
    coreUniforms.uTime.value = reducedMotion ? 0 : elapsed;
    coreUniforms.uPulse.value *= 0.94;
    coreUniforms.uAccent.value.lerp(targetAccent, 0.08);

    // Scroll choreography
    const isDesktop = canvas.clientWidth >= 900;
    const targetX = isDesktop ? 1.35 - scrollProgress * 1.2 : 0;
    atelierGroup.position.x += (targetX - atelierGroup.position.x) * 0.06;
    atelierGroup.rotation.y = scrollProgress * Math.PI * 0.85;

    if (!reducedMotion) {
      ringA.rotation.z = elapsed * 0.25;
      ringB.rotation.x = elapsed * 0.18;
      seeds.forEach((s, i) => {
        const a = s.angle + elapsed * s.speed;
        dummy.position.set(Math.cos(a) * s.radius, s.y + Math.sin(elapsed + i) * 0.12, Math.sin(a) * s.radius);
        dummy.updateMatrix();
        particles.setMatrixAt(i, dummy.matrix);
      });
      particles.instanceMatrix.needsUpdate = true;
    }

    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  return {
    focusNode,
    updateScroll,
    dispose() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
    },
  };
}

window.DOMAIN_NODES = DOMAIN_NODES;
window.initNeuralScene = initNeuralScene;
})();
