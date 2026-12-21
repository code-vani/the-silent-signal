import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function VegfSignalingModel() {
  const ligandRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ligandRef.current) {
      ligandRef.current.position.y = Math.sin(t * 1.5) * 0.2;
    }
  });

  return (
    <group>
      {/* Receptors on Membrane */}
      <mesh position={[0, -1.5, 0]}>
        <boxGeometry args={[4, 0.3, 2]} />
        <meshStandardMaterial color="#0b2238" />
      </mesh>

      <mesh position={[-0.8, -0.5, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 1.8, 16]} />
        <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.8, -0.5, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 1.8, 16]} />
        <meshStandardMaterial color="#D9B76C" emissive="#D9B76C" emissiveIntensity={0.4} />
      </mesh>

      {/* VEGF-A Dimer Approaching Receptors */}
      <group ref={ligandRef} position={[0, 1.0, 0]}>
        <mesh position={[-0.3, 0, 0]}>
          <sphereGeometry args={[0.5, 24, 24]} />
          <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0.3, 0, 0]}>
          <sphereGeometry args={[0.5, 24, 24]} />
          <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

export const Chapter3Scene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl overflow-hidden bg-[#05090D] border border-[#81919C]/20 shadow-xl">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#FF705F" />
        <VegfSignalingModel />
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
      <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-[#05090D]/80 border border-[#81919C]/30 text-[10px] font-mono text-[#FF705F]">
        3D Exhibit: VEGF-A Ligand &amp; VEGFR-1 / VEGFR-2 Receptors
      </div>
    </div>
  );
};
