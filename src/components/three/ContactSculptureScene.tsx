import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ContactPolyhedron({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const wireMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#9a7b4f',
        roughness: 0.4,
        metalness: 0.78,
        wireframe: true,
        transparent: true,
        opacity: 0.36,
      }),
    []
  );

  const solidMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ede7dc',
        roughness: 0.75,
        metalness: 0.1,
        transparent: true,
        opacity: 0.55,
      }),
    []
  );

  useEffect(() => {
    return () => {
      wireMat.dispose();
      solidMat.dispose();
    };
  }, [wireMat, solidMat]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.rotation.x = Math.sin(t * 0.25) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.12;
    }
  });

  return (
    <group position={[1.4, 0, 0]}>
      <mesh ref={meshRef} material={solidMat}>
        <icosahedronGeometry args={[1.15, 0]} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI * 0.35, 0.3, 0]} material={wireMat}>
        <torusGeometry args={[1.65, 0.03, 12, 64]} />
      </mesh>
    </group>
  );
}

export default function ContactSculptureScene() {
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (contextLost) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-70" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.8], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={0.9} color="#fcfaf5" />
        <directionalLight position={[4, 4, 4]} intensity={1.3} color="#fff4e0" />
        <ContactPolyhedron reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
