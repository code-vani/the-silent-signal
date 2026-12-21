import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function InfusionPathwayModel() {
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.5;
    }
  });

  return (
    <group ref={ringRef}>
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 1.5, Math.sin(angle) * 1.5, 0]}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.6} />
          </mesh>
        );
      })}
    </group>
  );
}

export const Chapter6Scene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl overflow-hidden bg-[#05090D] border border-[#81919C]/20 shadow-xl">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#47E5D1" />
        <InfusionPathwayModel />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
      <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-[#05090D]/80 border border-[#81919C]/30 text-[10px] font-mono text-[#47E5D1]">
        3D Exhibit: Intravenous Infusion Pathway &amp; Systemic Distribution
      </div>
    </div>
  );
};
