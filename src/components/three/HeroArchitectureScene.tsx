import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

interface SculptureProps {
  scrollProgress: number;
  reducedMotion: boolean;
  isMobile: boolean;
}

function ArchitecturalMonolith({ scrollProgress, reducedMotion, isMobile }: SculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();

  const pointerTarget = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const onMove = (e: PointerEvent) => {
      pointerTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 0.65;
      pointerTarget.current.y = (e.clientY / window.innerHeight - 0.5) * -0.4;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion, isMobile]);

  const slateMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#e4e6eb',
        roughness: 0.72,
        metalness: 0.06,
      }),
    []
  );

  const stoneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#d0d5df',
        roughness: 0.8,
        metalness: 0.05,
      }),
    []
  );

  const cobaltMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1e40af',
        roughness: 0.35,
        metalness: 0.65,
      }),
    []
  );

  const inkMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1e2026',
        roughness: 0.5,
        metalness: 0.25,
      }),
    []
  );

  useEffect(() => {
    return () => {
      slateMat.dispose();
      stoneMat.dispose();
      cobaltMat.dispose();
      inkMat.dispose();
    };
  }, [slateMat, stoneMat, cobaltMat, inkMat]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const targetCamX = isMobile ? 0 : 1.15 + pointerTarget.current.x;
    const targetCamY = 0.65 + pointerTarget.current.y - scrollProgress * 0.45;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
    camera.lookAt(isMobile ? 0 : 0.65, 0, 0);

    const scrollRot = scrollProgress * Math.PI * 0.65;
    if (!reducedMotion) {
      groupRef.current.rotation.y += delta * 0.14;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -scrollProgress * 0.7,
        0.08
      );
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z = state.clock.elapsedTime * 0.12 + scrollRot * 0.4;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.x = Math.PI * 0.38 + state.clock.elapsedTime * 0.18;
      }
      if (coreRef.current) {
        coreRef.current.rotation.y = -state.clock.elapsedTime * 0.22;
      }
    } else {
      groupRef.current.rotation.y = 0.5 + scrollRot;
    }
  });

  const groupX = 1.85;

  return (
    <group ref={groupRef} position={[groupX, 0.1, 0]} scale={isMobile ? 0.78 : 1}>
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.28}
      >
        {/* Central Architectural Cantilever Column */}
        <mesh castShadow receiveShadow position={[0, 0, 0]} material={slateMat}>
          <boxGeometry args={[0.92, 2.35, 0.92]} />
        </mesh>

        {/* Interlocking Horizontal Slab */}
        <mesh castShadow receiveShadow position={[0.42, 0.38, 0.24]} material={stoneMat}>
          <boxGeometry args={[1.65, 0.28, 0.72]} />
        </mesh>

        {/* Counterbalance Lower Plinth */}
        <mesh castShadow receiveShadow position={[-0.45, -0.62, -0.2]} material={inkMat}>
          <boxGeometry args={[1.15, 0.22, 1.15]} />
        </mesh>

        {/* Rotating Cobalt Geometric Core */}
        <mesh ref={coreRef} castShadow position={[0.42, 0.96, 0.24]} material={cobaltMat}>
          <octahedronGeometry args={[0.38, 0]} />
        </mesh>

        {/* Orbital Rings */}
        <mesh
          ref={outerRingRef}
          castShadow
          rotation={[Math.PI * 0.32, Math.PI * 0.14, 0]}
          material={cobaltMat}
        >
          <torusGeometry args={[1.68, 0.022, 24, 120]} />
        </mesh>

        <mesh
          ref={innerRingRef}
          rotation={[Math.PI * 0.38, -Math.PI * 0.24, 0]}
          material={inkMat}
        >
          <torusGeometry args={[1.32, 0.012, 16, 96]} />
        </mesh>
      </Float>

      <ContactShadows
        position={[0, -1.65, 0]}
        opacity={0.22}
        scale={7}
        blur={2.4}
        far={4}
        color="#141517"
      />
    </group>
  );
}

function StaticArchitecturalFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-end pr-10 opacity-30 md:pr-24"
      aria-hidden="true"
    >
      <div className="relative h-72 w-72 rounded-full border border-[#1e40af]/30">
        <div className="absolute inset-8 rotate-12 border border-[#141517]/20 bg-[#f0f0ec]/60" />
        <div className="absolute inset-16 -rotate-6 border border-[#1e40af]/40" />
      </div>
    </div>
  );
}

export default function HeroArchitectureScene({ scrollProgress }: { scrollProgress: number }) {
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');
    setReducedMotion(mqMotion.matches);
    setIsMobile(mqMobile.matches);

    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mqMotion.addEventListener('change', onMotion);
    mqMobile.addEventListener('change', onMobile);
    return () => {
      mqMotion.removeEventListener('change', onMotion);
      mqMobile.removeEventListener('change', onMobile);
    };
  }, []);

  if (isMobile) {
    return null;
  }

  if (contextLost) {
    return <StaticArchitecturalFallback />;
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden="true">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [isMobile ? 0 : 1.15, 0.65, 6.4], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={0.95} color="#ffffff" />
        <hemisphereLight args={['#ffffff', '#d0d5df', 0.75]} />
        <directionalLight
          castShadow
          position={[5, 7, 5]}
          intensity={1.55}
          color="#f8fafc"
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#1e40af" />
        <ArchitecturalMonolith
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
