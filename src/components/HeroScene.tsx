import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowRight, Sparkles, Activity, ShieldAlert } from 'lucide-react';

function TumourCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.05;
      meshRef.current.rotation.z = Math.sin(t * 0.1) * 0.05;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y = -t * 0.08;
      const scale = 1 + Math.sin(t * 1.5) * 0.03;
      glowRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group>
      {/* Outer Glow Membrane */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshStandardMaterial
          color="#FF705F"
          emissive="#FF705F"
          emissiveIntensity={0.3}
          transparent
          opacity={0.18}
          wireframe={false}
        />
      </mesh>

      {/* Main Organic Tumour Core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.3, 3]} />
        <meshStandardMaterial
          color="#0d233a"
          emissive="#47E5D1"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.2}
          displacementScale={0.15}
        />
      </mesh>

      {/* Internal nucleus sphere */}
      <mesh position={[0.2, 0.1, -0.1]}>
        <sphereGeometry args={[0.5, 24, 24]} />
        <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
    </group>
  );
}

function SignalingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 120;
  
  const [positions] = React.useState(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 8;
      pos[i + 1] = (Math.random() - 0.5) * 6;
      pos[i + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#47E5D1"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function VesselBranches() {
  return (
    <group>
      {/* Branching vessel 1 */}
      <mesh position={[-2.5, -1, -1]} rotation={[0.5, 0.5, 0]}>
        <cylinderGeometry args={[0.15, 0.12, 3, 16]} />
        <meshStandardMaterial color="#11293d" emissive="#47E5D1" emissiveIntensity={0.2} roughness={0.4} />
      </mesh>
      {/* Branching vessel 2 */}
      <mesh position={[2.2, 1.2, -0.8]} rotation={[-0.4, 0.8, 0.5]}>
        <cylinderGeometry args={[0.12, 0.1, 2.8, 16]} />
        <meshStandardMaterial color="#11293d" emissive="#47E5D1" emissiveIntensity={0.2} roughness={0.4} />
      </mesh>
      {/* Branching vessel 3 */}
      <mesh position={[0, -2.2, -1.5]} rotation={[1.2, 0, 0.3]}>
        <cylinderGeometry args={[0.1, 0.08, 3.2, 16]} />
        <meshStandardMaterial color="#11293d" emissive="#FF705F" emissiveIntensity={0.2} roughness={0.4} />
      </mesh>
    </group>
  );
}

interface HeroSceneProps {
  onEnterStory: () => void;
  onExploreLab: () => void;
  onOpenSimulator: () => void;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ onEnterStory, onExploreLab, onOpenSimulator }) => {
  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#07131D] via-[#05090D] to-[#05090D]">
      {/* Background 3D Canvas */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none lg:pointer-events-auto">
        <Canvas camera={{ position: [0, 0, 5.5], fov: 60 }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#47E5D1" />
          <pointLight position={[-10, -10, -10]} intensity={1.2} color="#FF705F" />
          <directionalLight position={[0, 5, 5]} intensity={1.0} />
          <TumourCore />
          <SignalingParticles />
          <VesselBranches />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2 + 0.2} minPolarAngle={Math.PI / 2 - 0.2} />
        </Canvas>
      </div>

      {/* Atmospheric Gradients & Vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#05090D]/95 via-[#05090D]/60 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-0 bg-radial from-transparent via-transparent to-[#05090D] pointer-events-none z-10" />

      {/* Hero Content Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-16 pb-20 w-full flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-8">
          {/* Unboxed clean metadata kicker */}
          <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#47E5D1] font-mono">
            <span>Studio 5b Exhibition</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Scientific Documentary</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#81919C]">Bevacizumab</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F3F0E8] leading-[1.08] text-balance font-serif">
            A tumour sends a signal. A molecule learns to silence it.
          </h1>

          {/* Supporting line */}
          <p className="text-lg sm:text-xl text-[#81919C] leading-relaxed max-w-2xl font-sans">
            Discover how Bevacizumab—a humanized monoclonal antibody—interrupts VEGF-A signalling and changes the formation of new blood vessels.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={onEnterStory}
              className="px-8 py-4 rounded-2xl text-sm font-semibold text-[#05090D] bg-[#47E5D1] hover:bg-[#38bdae] shadow-xl shadow-[#47E5D1]/25 transition-all flex items-center gap-3 group cursor-pointer"
            >
              <span>Enter The Story</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreLab}
              className="px-8 py-4 rounded-2xl text-sm font-semibold text-[#F3F0E8] bg-[#81919C]/15 hover:bg-[#81919C]/25 border border-[#81919C]/30 backdrop-blur-md transition-all flex items-center gap-3 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#47E5D1]" />
              <span>Explore Molecule Lab</span>
            </button>

            <button
              onClick={onOpenSimulator}
              className="px-8 py-4 rounded-2xl text-sm font-semibold text-[#F3F0E8] bg-[#FF705F]/15 hover:bg-[#FF705F]/25 border border-[#FF705F]/30 backdrop-blur-md transition-all flex items-center gap-3 cursor-pointer"
            >
              <Activity className="w-4 h-4 text-[#FF705F]" />
              <span>Mechanism Simulator</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry & Scroll Cue */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 pb-12 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-[#81919C]/15 pt-6 text-xs text-[#81919C] font-mono">
        <div className="flex items-center gap-6">
          <div>
            <span className="text-[#47E5D1] block font-bold text-sm">07</span>
            <span>Connected Chapters</span>
          </div>
          <div className="h-6 w-px bg-[#81919C]/20" />
          <div>
            <span className="text-[#FF705F] block font-bold text-sm">149 kDa</span>
            <span>Antibody Mass</span>
          </div>
          <div className="h-6 w-px bg-[#81919C]/20" />
          <div>
            <span className="text-[#F3F0E8] block font-bold text-sm">IgG1</span>
            <span>Monoclonal Structure</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[#81919C]">
          <span className="animate-bounce">↓</span>
          <span>Scroll to begin scientific exploration</span>
        </div>
      </div>
    </div>
  );
};
