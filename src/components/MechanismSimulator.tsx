import React, { useState } from 'react';
import { Activity, Shield, ArrowRight, RotateCcw, CheckCircle2, AlertCircle, Info, HelpCircle } from 'lucide-react';

export const MechanismSimulator: React.FC = () => {
  const [mode, setMode] = useState<'normal' | 'blocked'>('normal');
  const [currentStep, setCurrentStep] = useState(1);
  const [showWhyModal, setShowWhyModal] = useState(false);

  const stepsNormal = [
    { step: 1, title: 'VEGF-A Secretion', desc: 'Hypoxic tumour cells secrete VEGF-A signalling proteins into the extracellular matrix.', annotation: 'Pro-angiogenic ligand diffusion' },
    { step: 2, title: 'Receptor Recognition', desc: 'VEGF-A molecules migrate toward vascular endothelial cells and approach surface receptors.', annotation: 'Targeting VEGFR-1 & VEGFR-2' },
    { step: 3, title: 'Receptor Binding', desc: 'VEGF-A binds precisely to the extracellular domains of VEGFR-2 on the endothelial cell surface.', annotation: 'High-affinity ligand-receptor docking' },
    { step: 4, title: 'Intracellular Signalling', desc: 'Receptor dimerization and autophosphorylation trigger robust intracellular signalling cascades.', annotation: 'Tyrosine kinase activation' },
    { step: 5, title: 'Angiogenic Response', desc: 'Endothelial cells proliferate, migrate, and sprout, constructing new blood vessels to nourish the tumour.', annotation: 'Pathological angiogenesis enabled' },
  ];

  const stepsBlocked = [
    { step: 1, title: 'VEGF-A Secretion', desc: 'Hypoxic tumour cells secrete VEGF-A signalling proteins into the extracellular matrix.', annotation: 'Pro-angiogenic ligand present' },
    { step: 2, title: 'Bevacizumab Introduction', desc: 'Therapeutic Bevacizumab monoclonal antibodies are introduced into the vascular microenvironment.', annotation: '149 kDa humanized IgG1 antibody' },
    { step: 3, title: 'Antibody Recognition', desc: 'Bevacizumab encounters circulating VEGF-A and targets its receptor-binding epitopes.', annotation: 'Antigen-binding specificity (Fab)' },
    { step: 4, title: 'Stable Neutralisation', desc: 'Bevacizumab binds VEGF-A, forming a stable immune complex that neutralizes the ligand.', annotation: 'Prevention of free VEGF-A' },
    { step: 5, title: 'Signalling Interrupted', desc: 'VEGF-A is prevented from interacting with cell-surface receptors. Receptor activation is inhibited.', annotation: 'Pathological angiogenesis suppressed' },
  ];

  const steps = mode === 'normal' ? stepsNormal : stepsBlocked;
  const currentStepData = steps[Math.min(currentStep - 1, steps.length - 1)];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#81919C]/20 pb-8">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#47E5D1] mb-2">
            Chapter 05 Core Centerpiece
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#F3F0E8] tracking-tight">
            Mechanism Simulator
          </h2>
          <p className="text-base text-[#81919C] mt-2 max-w-xl font-sans">
            Compare normal VEGF signalling against Bevacizumab blockade with our interactive molecular mechanism simulator.
          </p>
        </div>

        {/* Mode Toggle Switch */}
        <div className="flex items-center gap-2 bg-[#07131D] p-1.5 rounded-2xl border border-[#81919C]/25">
          <button
            onClick={() => { setMode('normal'); setCurrentStep(1); }}
            className={`px-5 py-3 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              mode === 'normal'
                ? 'bg-[#FF705F] text-[#05090D] shadow-lg shadow-[#FF705F]/30'
                : 'text-[#81919C] hover:text-[#F3F0E8]'
            }`}
          >
            <span>Mode A: Without Bevacizumab</span>
          </button>

          <button
            onClick={() => { setMode('blocked'); setCurrentStep(1); }}
            className={`px-5 py-3 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              mode === 'blocked'
                ? 'bg-[#47E5D1] text-[#05090D] shadow-lg shadow-[#47E5D1]/30'
                : 'text-[#81919C] hover:text-[#F3F0E8]'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Mode B: With Bevacizumab</span>
          </button>
        </div>
      </div>

      {/* Simulator Visual Stage & Step Navigator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Visual Stage Animation Representation */}
        <div className="lg:col-span-7 h-[460px] rounded-3xl bg-gradient-to-br from-[#07131D] via-[#0b1c2c] to-[#05090D] border border-[#81919C]/25 p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(#47E5D1_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

          {/* Top Stage Header */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#47E5D1]">
              <Activity className="w-4 h-4" />
              <span>Simulation Stage // {mode === 'normal' ? 'Uninhibited Signalling' : 'Therapeutic Blockade'}</span>
            </div>
            <div className="px-3 py-1 rounded-full bg-[#05090D]/80 border border-[#81919C]/30 text-xs font-mono text-[#F3F0E8]">
              Step 0{currentStep} of 05
            </div>
          </div>

          {/* Central Animated Molecular Illustration */}
          <div className="flex-1 flex flex-col items-center justify-center relative my-4">
            {mode === 'normal' ? (
              <div className="space-y-6 text-center max-w-md">
                <div className="flex items-center justify-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-[#FF705F]/20 border border-[#FF705F] flex items-center animate-pulse flex-col justify-center">
                    <span className="text-[10px] font-mono text-[#FF705F]">VEGF-A</span>
                    <span className="text-xs font-bold text-[#F3F0E8]">Ligand</span>
                  </div>
                  <div className="text-[#81919C] font-mono">── binds ──&gt;</div>
                  <div className="w-20 h-20 rounded-full bg-[#47E5D1]/20 border border-[#47E5D1] flex flex-col justify-center items-center">
                    <span className="text-[10px] font-mono text-[#47E5D1]">VEGFR-2</span>
                    <span className="text-xs font-bold text-[#F3F0E8]">Receptor</span>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#FF705F]/10 border border-[#FF705F]/30 text-xs text-[#F3F0E8] font-mono">
                  Active signal transmission ➔ Endothelial proliferation &amp; new vessel sprouting.
                </div>
              </div>
            ) : (
              <div className="space-y-6 text-center max-w-md">
                <div className="flex items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#FF705F]/20 border border-[#FF705F] flex flex-col justify-center items-center">
                    <span className="text-[10px] font-mono text-[#FF705F]">VEGF-A</span>
                  </div>
                  <div className="text-[#47E5D1] font-bold text-lg">+</div>
                  <div className="w-20 h-20 rounded-full bg-[#47E5D1]/30 border-2 border-[#47E5D1] flex flex-col justify-center items-center shadow-lg shadow-[#47E5D1]/30">
                    <Shield className="w-5 h-5 text-[#47E5D1] mb-1" />
                    <span className="text-[10px] font-mono text-[#47E5D1]">Bevacizumab</span>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#47E5D1]/10 border border-[#47E5D1]/30 text-xs text-[#F3F0E8] font-mono">
                  Stable complex formed ➔ VEGF-A neutralized, receptors remain unactivated.
                </div>
              </div>
            )}
          </div>

          {/* Bottom Stage Progress Bar */}
          <div className="w-full bg-[#05090D] h-2 rounded-full overflow-hidden border border-[#81919C]/20">
            <div
              className="bg-gradient-to-r from-[#47E5D1] to-[#FF705F] h-full transition-all duration-300"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Right: Step Control Panel & Explanations */}
        <div className="lg:col-span-5 bg-[#07131D] border border-[#81919C]/25 rounded-3xl p-8 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-[#47E5D1]">
                Step-by-Step Breakdown
              </span>
              <span className="text-xs font-mono text-[#FF705F] bg-[#FF705F]/10 px-2.5 py-1 rounded-lg">
                {currentStepData.annotation}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold font-serif text-[#F3F0E8]">
                {currentStepData.title}
              </h3>
              <p className="text-sm text-[#81919C] mt-2 leading-relaxed font-sans">
                {currentStepData.desc}
              </p>
            </div>

            {/* Step Selector Buttons */}
            <div className="space-y-2 pt-2">
              <span className="text-xs uppercase font-mono text-[#81919C]">Jump to Step:</span>
              <div className="grid grid-cols-5 gap-2">
                {steps.map((st) => (
                  <button
                    key={st.step}
                    onClick={() => setCurrentStep(st.step)}
                    className={`py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                      currentStep === st.step
                        ? 'bg-[#47E5D1] text-[#05090D] shadow-md shadow-[#47E5D1]/30'
                        : 'bg-[#05090D]/60 text-[#81919C] hover:text-[#F3F0E8] border border-[#81919C]/20'
                    }`}
                  >
                    0{st.step}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Why Does This Matter Button */}
          <div className="pt-4 border-t border-[#81919C]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => setShowWhyModal(true)}
              className="w-full py-3.5 rounded-2xl text-xs font-semibold text-[#05090D] bg-[#47E5D1] hover:bg-[#38bdae] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#47E5D1]/20"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Why Does This Matter?</span>
            </button>
          </div>
        </div>
      </div>

      {/* Why Does This Matter Modal */}
      {showWhyModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-[#07131D] border border-[#47E5D1]/40 rounded-3xl max-w-xl w-full p-8 space-y-6 relative shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-[#47E5D1]">Clinical Rationale</span>
              <button
                onClick={() => setShowWhyModal(false)}
                className="w-8 h-8 rounded-full bg-[#81919C]/20 hover:bg-[#81919C]/40 text-[#F3F0E8] flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <h3 className="text-2xl font-bold font-serif text-[#F3F0E8]">Why Intercept VEGF Signalling?</h3>
            <p className="text-sm text-[#81919C] leading-relaxed font-sans">
              Tumour growth and disease progression depend in part on the formation of a dedicated blood vessel network (angiogenesis) to supply oxygen and nutrients. By interrupting VEGF-A signalling, Bevacizumab interferes with this vascular support system.
            </p>
            <div className="p-4 rounded-xl bg-[#47E5D1]/10 border border-[#47E5D1]/30 text-xs text-[#F3F0E8] font-mono">
              Crucial Distinction: Bevacizumab blocks the angiogenic message; it does not directly destroy tumour cells or completely eliminate normal blood vessels.
            </div>
            <button
              onClick={() => setShowWhyModal(false)}
              className="w-full py-3 rounded-xl text-xs font-semibold text-[#05090D] bg-[#47E5D1] hover:bg-[#38bdae] transition-colors cursor-pointer"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
