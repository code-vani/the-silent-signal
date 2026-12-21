import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function BiotechModel() {
  const boxRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (boxRef.current) {
      boxRef.current.rotation.x = t * 0.2;
      boxRef.current.rotation.y = t * 0.3;
    }
  });

  return (
    <group>
      <mesh ref={boxRef}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.3} wireframe={true} />
      </mesh>
    </group>
  );
}

export const Chapter7Scene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl overflow-hidden bg-[#05090D] border border-[#81919C]/20 shadow-xl">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#47E5D1" />
        <BiotechModel />
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
      <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-[#05090D]/80 border border-[#81919C]/30 text-[10px] font-mono text-[#47E5D1]">
        3D Exhibit: Mammalian Recombinant Biomanufacturing
      </div>
    </div>
  );
};
