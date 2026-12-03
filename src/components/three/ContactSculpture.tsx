import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function BronzePolyhedron({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!meshRef.current || reducedMotion) return;
    meshRef.current.rotation.y += delta * 0.22;
    meshRef.current.rotation.x += delta * 0.08;
  });

  return (
    <>
      <ambientLight intensity={1.1} color="#faf6ee" />
      <directionalLight position={[3, 4, 3]} intensity={1.4} color="#fff7e8" />
      <group ref={meshRef} position={[1.4, 0, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshStandardMaterial color="#9a7b4f" wireframe transparent opacity={0.32} />
        </mesh>
        <mesh rotation={[0.4, 0.6, 0]}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial color="#d9ccb8" roughness={0.55} metalness={0.25} />
        </mesh>
      </group>
    </>
  );
}

export function ContactSculpture() {
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (contextLost) return null;

  return (
    <WebGLErrorBoundary fallback={null}>
      <div className="pointer-events-none absolute inset-0 z-0 opacity-75" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.4], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <Suspense fallback={null}>
            <BronzePolyhedron reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
