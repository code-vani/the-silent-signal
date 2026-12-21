import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function BevacizumabModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Fc stem */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[0.2, 0.15, 1.8, 16]} />
        <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.3} />
      </mesh>
      {/* Left Fab */}
      <mesh position={[-0.9, 0.6, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.15, 0.12, 2, 16]} />
        <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.4} />
      </mesh>
      {/* Right Fab */}
      <mesh position={[0.9, 0.6, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <cylinderGeometry args={[0.15, 0.12, 2, 16]} />
        <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.4} />
      </mesh>
      {/* Antigen Binding Regions (CDRs) */}
      <mesh position={[-1.5, 1.3, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[1.5, 1.3, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

export const Chapter4Scene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl overflow-hidden bg-[#05090D] border border-[#81919C]/20 shadow-xl">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#47E5D1" />
        <BevacizumabModel />
        <OrbitControls enableZoom={true} enablePan={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
      <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-[#05090D]/80 border border-[#81919C]/30 text-[10px] font-mono text-[#47E5D1]">
        3D Exhibit: Bevacizumab 149 kDa Humanized IgG1 Monoclonal Antibody
      </div>
    </div>
  );
};
