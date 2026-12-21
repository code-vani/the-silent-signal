import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function AngiogenesisSceneModel() {
  const tumorRef = useRef<THREE.Mesh>(null);
  const vesselsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (tumorRef.current) {
      tumorRef.current.rotation.y = t * 0.1;
    }
    if (vesselsRef.current) {
      vesselsRef.current.rotation.y = -t * 0.05;
    }
  });

  return (
    <group>
      {/* Central Tumour Core */}
      <mesh ref={tumorRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.2, 3]} />
        <meshStandardMaterial color="#0d233a" emissive="#FF705F" emissiveIntensity={0.3} roughness={0.3} />
      </mesh>

      {/* Hypoxia core */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.7} />
      </mesh>

      {/* Branching Vessels Sprouting */}
      <group ref={vesselsRef}>
        {[-2, -1, 0, 1, 2].map((i) => (
          <mesh key={i} position={[Math.sin(i) * 2, Math.cos(i) * 1.5, 0]} rotation={[i, i * 0.5, 0]}>
            <cylinderGeometry args={[0.08, 0.06, 2.5, 12]} />
            <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export const Chapter1Scene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl overflow-hidden bg-[#05090D] border border-[#81919C]/20 shadow-xl">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#47E5D1" />
        <pointLight position={[-5, -5, -5]} intensity={1.2} color="#FF705F" />
        <AngiogenesisSceneModel />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
      <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-[#05090D]/80 border border-[#81919C]/30 text-[10px] font-mono text-[#47E5D1]">
        3D Exhibit: Hypoxia &amp; Angiogenesis Sprouting
      </div>
    </div>
  );
};
