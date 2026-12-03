import { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

interface SculptureProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

function ArchitecturalStructure({ scrollProgress, reducedMotion }: SculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const { pointer, size } = useThree();

  const isMobile = size.width < 768;

  const materials = useMemo(() => {
    const travertine = new THREE.MeshStandardMaterial({
      color: '#eae2d4',
      roughness: 0.72,
      metalness: 0.06,
    });
    const sandstone = new THREE.MeshStandardMaterial({
      color: '#d9ccb8',
      roughness: 0.68,
      metalness: 0.08,
    });
    const bronze = new THREE.MeshStandardMaterial({
      color: '#9a7b4f',
      roughness: 0.34,
      metalness: 0.78,
    });
    const charcoal = new THREE.MeshStandardMaterial({
      color: '#2b2924',
      roughness: 0.5,
      metalness: 0.35,
    });
    return { travertine, sandstone, bronze, charcoal };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const targetX = isMobile ? 0 : 1.55 - scrollProgress * 0.8;
    const targetY = -0.15 - scrollProgress * 0.45;
    const targetRotY =
      (reducedMotion ? 0.35 : state.clock.elapsedTime * 0.14) +
      scrollProgress * Math.PI * 0.65 +
      pointer.x * 0.25;
    const targetRotX = pointer.y * 0.14 + scrollProgress * 0.18;

    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, Math.min(1, delta * 3));
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetRotY ? targetY : -0.15, Math.min(1, delta * 3));
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, Math.min(1, delta * 3.5));
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, Math.min(1, delta * 3.5));

    if (!reducedMotion) {
      if (ringRef.current) {
        ringRef.current.rotation.z += delta * 0.12;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.x -= delta * 0.16;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#faf6ee" />
      <directionalLight
        position={[5, 7, 5]}
        intensity={1.75}
        color="#fff9ef"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-4, -2, -3]} intensity={0.45} color="#d4c3a8" />

      <group ref={groupRef} position={[isMobile ? 0 : 1.55, -0.15, 0]} scale={isMobile ? 0.72 : 1}>
        <Float
          speed={reducedMotion ? 0 : 1.4}
          rotationIntensity={reducedMotion ? 0 : 0.12}
          floatIntensity={reducedMotion ? 0 : 0.35}
        >
          {/* Central Travertine Monolith */}
          <mesh castShadow receiveShadow material={materials.travertine} position={[0, 0.1, 0]}>
            <boxGeometry args={[1.1, 2.35, 0.68]} />
          </mesh>

          {/* Cantilevered Sandstone Beam */}
          <mesh
            castShadow
            receiveShadow
            material={materials.sandstone}
            position={[-0.65, 0.42, 0.36]}
            rotation={[0, 0.28, 0.08]}
          >
            <boxGeometry args={[1.55, 0.42, 0.56]} />
          </mesh>

          {/* Offset Charcoal Plinth */}
          <mesh
            castShadow
            receiveShadow
            material={materials.charcoal}
            position={[0.68, -0.58, -0.24]}
            rotation={[0, -0.22, 0]}
          >
            <boxGeometry args={[0.92, 0.95, 0.72]} />
          </mesh>

          {/* Muted Bronze Geometric Core */}
          <mesh castShadow material={materials.bronze} position={[0.45, 0.95, 0.42]}>
            <octahedronGeometry args={[0.32, 0]} />
          </mesh>

          {/* Architectural Bronze Rings */}
          <mesh ref={ringRef} material={materials.bronze} rotation={[Math.PI * 0.38, 0.2, 0]}>
            <torusGeometry args={[1.65, 0.022, 20, 96]} />
          </mesh>
          <mesh
            ref={innerRingRef}
            material={materials.charcoal}
            rotation={[Math.PI * 0.18, Math.PI * 0.45, 0]}
          >
            <torusGeometry args={[1.32, 0.014, 16, 84]} />
          </mesh>
        </Float>
      </group>

      <ContactShadows
        position={[isMobile ? 0 : 1.55, -1.85, 0]}
        opacity={0.32}
        scale={7}
        blur={2.4}
        far={4}
        color="#3a3328"
      />
    </>
  );
}

function HeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-end pr-12 opacity-40"
    >
      <div className="h-80 w-80 rounded-full border border-[#9a7b4f]/35 bg-gradient-to-br from-[#ede7dc] to-transparent" />
    </div>
  );
}

export function HeroSculpture({ scrollProgress }: { scrollProgress: number }) {
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (contextLost) return <HeroFallback />;

  return (
    <WebGLErrorBoundary fallback={<HeroFallback />}>
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.4, 5.6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <Suspense fallback={null}>
            <ArchitecturalStructure scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
