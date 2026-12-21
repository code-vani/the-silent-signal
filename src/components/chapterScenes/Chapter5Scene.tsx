import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function BlockadeComplexModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Antibody capturing VEGF-A */}
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[0.15, 0.12, 1.8, 16]} />
        <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.7, 24, 24]} />
        <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

export const Chapter5Scene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl overflow-hidden bg-[#05090D] border border-[#81919C]/20 shadow-xl">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#47E5D1" />
        <BlockadeComplexModel />
        <OrbitControls enableZoom={true} enablePan={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
      <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-[#05090D]/80 border border-[#81919C]/30 text-[10px] font-mono text-[#47E5D1]">
        3D Exhibit: Bevacizumab-VEGF-A Neutralising Complex
      </div>
    </div>
  );
};
