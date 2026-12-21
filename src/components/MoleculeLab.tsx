import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Beaker, RotateCcw, Info, Sparkles, Shield, CheckCircle } from 'lucide-react';

function Molecule3DModel({ modelType }: { modelType: string }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.15;
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {modelType === 'bevacizumab' && (
        <group>
          {/* Y-shaped Heavy Chains */}
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.15, 0.1, 2.2, 16]} />
            <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.2} roughness={0.3} />
          </mesh>
          {/* Left Fab Arm */}
          <mesh position={[-0.8, 1.0, 0]} rotation={[0, 0, Math.PI / 4]}>
            <cylinderGeometry args={[0.12, 0.1, 1.8, 16]} />
            <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.3} roughness={0.3} />
          </mesh>
          {/* Right Fab Arm */}
          <mesh position={[0.8, 1.0, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <cylinderGeometry args={[0.12, 0.1, 1.8, 16]} />
            <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.3} roughness={0.3} />
          </mesh>
          {/* Antigen Binding Tips (CDRs) */}
          <mesh position={[-1.4, 1.6, 0]}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[1.4, 1.6, 0]}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.8} roughness={0.2} />
          </mesh>
          {/* Fc Base Domain */}
          <mesh position={[0, -1.4, 0]}>
            <boxGeometry args={[0.6, 0.8, 0.5]} />
            <meshStandardMaterial color="#81919C" metalness={0.4} roughness={0.2} />
          </mesh>
        </group>
      )}

      {modelType === 'vegfa' && (
        <group>
          {/* VEGF-A Dimer Structure */}
          <mesh position={[-0.4, 0, 0]}>
            <sphereGeometry args={[0.8, 32, 32]} />
            <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[0.4, 0, 0]}>
            <sphereGeometry args={[0.8, 32, 32]} />
            <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.5} roughness={0.3} />
          </mesh>
          {/* Active binding receptor interface lobes */}
          <mesh position={[0, 0, 0.7]}>
            <boxGeometry args={[0.6, 0.4, 0.3]} />
            <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.7} />
          </mesh>
        </group>
      )}

      {modelType === 'receptors' && (
        <group position={[0, -1, 0]}>
          {/* Cell Membrane Base */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[4, 0.4, 2]} />
            <meshStandardMaterial color="#0b2238" roughness={0.5} />
          </mesh>
          {/* VEGFR-1 Receptor */}
          <mesh position={[-1, 1.2, 0]}>
            <cylinderGeometry args={[0.15, 0.2, 2.2, 16]} />
            <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.4} />
          </mesh>
          {/* VEGFR-2 Receptor */}
          <mesh position={[1, 1.2, 0]}>
            <cylinderGeometry args={[0.15, 0.2, 2.4, 16]} />
            <meshStandardMaterial color="#D9B76C" emissive="#D9B76C" emissiveIntensity={0.4} />
          </mesh>
        </group>
      )}

      {modelType === 'complex' && (
        <group>
          {/* Antibody capturing VEGF-A */}
          <group position={[0, 0.5, 0]}>
            <mesh position={[-1.2, 1.2, 0]}>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.8} />
            </mesh>
            <mesh position={[1.2, 1.2, 0]}>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.8} />
            </mesh>
            {/* Bound VEGF-A in center */}
            <mesh position={[0, 0.2, 0]}>
              <dodecahedronGeometry args={[0.7]} />
              <meshStandardMaterial color="#FF705F" emissive="#FF705F" emissiveIntensity={0.6} wireframe={false} />
            </mesh>
            {/* Antibody Body */}
            <mesh position={[0, -0.8, 0]}>
              <cylinderGeometry args={[0.15, 0.1, 2, 16]} />
              <meshStandardMaterial color="#47E5D1" emissive="#47E5D1" emissiveIntensity={0.3} />
            </mesh>
          </group>
        </group>
      )}
    </group>
  );
}

export const MoleculeLab: React.FC = () => {
  const [selectedMolecule, setSelectedMolecule] = useState('bevacizumab');

  const moleculeData: Record<string, { title: string; subtitle: string; desc: string; specs: { label: string; value: string }[] }> = {
    bevacizumab: {
      title: 'Bevacizumab Antibody',
      subtitle: 'Recombinant humanized monoclonal IgG1 antibody (~149 kDa)',
      desc: 'Engineered with two heavy chains and two light chains. The antigen-binding fragments (Fab) specifically recognize and neutralize all isoforms of human VEGF-A.',
      specs: [
        { label: 'Molecular Weight', value: '~149 kDa' },
        { label: 'Isotype', value: 'Human IgG1 kappa' },
        { label: 'Target Antigen', value: 'VEGF-A' },
        { label: 'Production System', value: 'Mammalian CHO Cells' }
      ]
    },
    vegfa: {
      title: 'VEGF-A Ligand',
      subtitle: 'Vascular Endothelial Growth Factor A (Dimeric Glycoprotein)',
      desc: 'The primary signaling protein that promotes angiogenesis and vascular permeability by binding to VEGFR-1 and VEGFR-2 receptors on endothelial cells.',
      specs: [
        { label: 'Structure', value: 'Homodimeric Glycoprotein' },
        { label: 'Primary Receptors', value: 'VEGFR-1 (Flt-1), VEGFR-2 (KDR)' },
        { label: 'Function', value: 'Pro-angiogenic signal' },
        { label: 'Source', value: 'Hypoxic tumour & stromal cells' }
      ]
    },
    receptors: {
      title: 'VEGF Receptors',
      subtitle: 'Endothelial Cell-Surface Tyrosine Kinase Receptors',
      desc: 'Transmembrane receptors embedded in the endothelial cell membrane. VEGFR-2 is a major mediator of VEGF-A-driven endothelial responses, while VEGFR-1 has distinct regulatory and signalling roles.',
      specs: [
        { label: 'Receptor Type', value: 'Receptor Tyrosine Kinase' },
        { label: 'VEGFR-2 (KDR)', value: 'Major mediator of VEGF-A responses' },
        { label: 'VEGFR-1 (Flt-1)', value: 'Distinct regulatory & signalling roles' },
        { label: 'Location', value: 'Vascular Endothelial Cell Surface' }
      ]
    },
    complex: {
      title: 'Antibody-Target Complex',
      subtitle: 'Interaction via VEGF-A Binding',
      desc: 'Bevacizumab binds circulating VEGF-A, forming an antibody–VEGF-A complex that prevents VEGF-A from engaging cell surface receptors and reduces VEGF-driven angiogenic signalling.',
      specs: [
        { label: 'Target Recognition', value: 'High specificity for VEGF-A' },
        { label: 'Mechanism', value: 'Prevents VEGF-A from engaging its receptors' },
        { label: 'Result', value: 'Reduced VEGF-driven angiogenic signalling' },
        { label: 'Action Mode', value: 'Targeted Interception' }
      ]
    }
  };

  const current = moleculeData[selectedMolecule];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#81919C]/20 pb-8">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#47E5D1] mb-2">
            Interactive Museum Exhibit
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#F3F0E8] tracking-tight">
            Molecule Lab
          </h2>
          <p className="text-base text-[#81919C] mt-2 max-w-xl font-sans">
            Examine 3D molecular structures, explore binding domains, and inspect pharmacological properties.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-[#07131D] p-1.5 rounded-2xl border border-[#81919C]/25">
          {[
            { id: 'bevacizumab', label: 'Bevacizumab' },
            { id: 'vegfa', label: 'VEGF-A' },
            { id: 'receptors', label: 'Receptors' },
            { id: 'complex', label: 'Binding Complex' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedMolecule(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-medium transition-all ${
                selectedMolecule === tab.id
                  ? 'bg-[#47E5D1] text-[#05090D] font-semibold shadow-md shadow-[#47E5D1]/25'
                  : 'text-[#81919C] hover:text-[#F3F0E8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Lab Viewport Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: 3D Interactive Canvas */}
        <div className="lg:col-span-7 h-[500px] rounded-3xl bg-gradient-to-b from-[#07131D] to-[#05090D] border border-[#81919C]/25 relative overflow-hidden shadow-2xl flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(#47E5D1_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
          
          <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
            <ambientLight intensity={0.7} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#47E5D1" />
            <pointLight position={[-10, -10, -10]} intensity={1.0} color="#FF705F" />
            <Molecule3DModel modelType={selectedMolecule} />
            <OrbitControls enableZoom={true} enablePan={false} maxDistance={7} minDistance={2} />
          </Canvas>

          {/* Floating UI HUD on Canvas */}
          <div className="absolute top-6 left-6 px-4 py-2 rounded-xl bg-[#05090D]/80 backdrop-blur-md border border-[#81919C]/30 text-xs font-mono text-[#47E5D1]">
            Interactive 3D Viewport • Drag to Orbit • Scroll to Zoom
          </div>
        </div>

        {/* Right: Molecular Specs & Details */}
        <div className="lg:col-span-5 bg-[#07131D] border border-[#81919C]/25 rounded-3xl p-8 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#47E5D1]">
              <Sparkles className="w-4 h-4" />
              <span>Molecular Profile</span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#F3F0E8]">
                {current.title}
              </h3>
              <p className="text-xs text-[#47E5D1] font-mono mt-1">
                {current.subtitle}
              </p>
            </div>

            <p className="text-sm text-[#81919C] leading-relaxed font-sans">
              {current.desc}
            </p>

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#81919C]/20">
              {current.specs.map((spec, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#05090D]/60 border border-[#81919C]/15">
                  <span className="text-[10px] uppercase font-mono text-[#81919C] block">{spec.label}</span>
                  <span className="text-xs font-semibold text-[#F3F0E8] mt-1 block font-mono">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#47E5D1]/10 border border-[#47E5D1]/30 flex items-center gap-3">
            <Info className="w-5 h-5 text-[#47E5D1] shrink-0" />
            <p className="text-xs text-[#F3F0E8]/80 font-mono">
              Conceptual molecular illustration. Shapes, dimensions and binding interfaces are simplified for educational purposes and do not represent experimentally determined atomic coordinates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
