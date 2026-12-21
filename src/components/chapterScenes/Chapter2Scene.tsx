import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function EndothelialVesselModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Vessel Cross Section Tube */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 3, 32, 1, true]} />
        <meshStandardMaterial color="#072238" emissive="#47E5D1" emissiveIntensity={0.2} side={THREE.DoubleSide} wireframe={false} roughness={0.3} />
      </mesh>

      {/* Endothelial Cells Lining */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * 1.4;
        const z = Math.sin(angle) * 1.4;
        return (
          <mesh key={i} position={[x, 0, z]}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.5} />
          </mesh>
        );
      })}
    </group>
  );
}

export const Chapter2Scene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl overflow-hidden bg-[#05090D] border border-[#81919C]/20 shadow-xl">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#47E5D1" />
        <EndothelialVesselModel />
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
      <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-[#05090D]/80 border border-[#81919C]/30 text-[10px] font-mono text-[#47E5D1]">
        3D Exhibit: Endothelial Cell Monolayer &amp; Vessel Lumen
      </div>
    </div>
  );
};
