import React from 'react';
import { Shield, Activity, Sparkles, CheckCircle2, AlertTriangle, FileText, ExternalLink } from 'lucide-react';

interface TreatmentContextProps {
  onOpenReferences: () => void;
  onOpenQuiz: () => void;
}

export const TreatmentContext: React.FC<TreatmentContextProps> = ({ onOpenReferences, onOpenQuiz }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#81919C]/20 pb-8">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#47E5D1] mb-2">
            Chapter 06 &amp; 07 Clinical Context
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#F3F0E8] tracking-tight">
            Treatment &amp; Safety Profile
          </h2>
          <p className="text-base text-[#81919C] mt-2 max-w-xl font-sans">
            How Bevacizumab is administered in clinical practice, its indications, and important safety considerations.
          </p>
        </div>

        <button
          onClick={onOpenQuiz}
          className="px-6 py-3 rounded-xl text-xs font-semibold text-[#05090D] bg-[#47E5D1] hover:bg-[#38bdae] transition-colors shrink-0 cursor-pointer"
        >
          Take Knowledge Check ➔
        </button>
      </div>

      {/* Grid of Clinical Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1: Administration */}
        <div className="p-8 rounded-3xl bg-[#07131D] border border-[#81919C]/25 space-y-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-[#47E5D1]/10 border border-[#47E5D1]/30 flex items-center justify-center text-[#47E5D1]">
            <Activity className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-serif text-[#F3F0E8]">Intravenous Infusion</h3>
          <p className="text-sm text-[#81919C] leading-relaxed font-sans">
            Bevacizumab is administered through an intravenous (IV) infusion under qualified medical supervision in clinical settings. Treatment schedules vary according to the indication and combination regimen.
          </p>
          <div className="pt-2 text-xs font-mono text-[#47E5D1]">
            • Supervised clinical administration
          </div>
        </div>

        {/* Card 2: Indications & Combinations */}
        <div className="p-8 rounded-3xl bg-[#07131D] border border-[#81919C]/25 space-y-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-[#FF705F]/10 border border-[#FF705F]/30 flex items-center justify-center text-[#FF705F]">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-serif text-[#F3F0E8]">Targeted Regimens</h3>
          <p className="text-sm text-[#81919C] leading-relaxed font-sans">
            Bevacizumab is used in specific treatment regimens for certain cancers. Approved indications vary by product, country, cancer subtype and combination regimen. Examples include certain colorectal, non-small cell lung, kidney, ovarian, cervical cancers, and glioblastoma, frequently used in combination with conventional chemotherapy.
          </p>
          <div className="pt-2 text-xs font-mono text-[#FF705F]">
            • Varies by country, subtype &amp; regimen
          </div>
        </div>

        {/* Card 3: Clinical Safety & Risks */}
        <div className="p-8 rounded-3xl bg-[#07131D] border border-[#81919C]/25 space-y-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-[#D9B76C]/10 border border-[#D9B76C]/30 flex items-center justify-center text-[#D9B76C]">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-serif text-[#F3F0E8]">Important Medical Risks</h3>
          <p className="text-sm text-[#81919C] leading-relaxed font-sans">
            Because VEGF also supports normal physiological vascular maintenance, blocking this pathway carries important clinical risks, including hypertension, bleeding, impaired wound healing, and GI perforation.
          </p>
          <div className="pt-2 text-xs font-mono text-[#D9B76C]">
            • Requires careful patient monitoring
          </div>
        </div>
      </div>

      {/* Historical Milestones Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#07131D] via-[#0b1c2c] to-[#07131D] border border-[#47E5D1]/30 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase tracking-widest text-[#47E5D1]">Milestone in Pharmacology</div>
          <h3 className="text-2xl font-bold font-serif text-[#F3F0E8]">Landmark Approval in 2004</h3>
          <p className="text-sm text-[#81919C] max-w-2xl font-sans">
            Produced using recombinant DNA technology in mammalian cell systems, its initial US approval in 2004 marked an important milestone in the development of anti-angiogenic cancer treatment.
          </p>
        </div>
        <button
          onClick={onOpenReferences}
          className="px-6 py-3.5 rounded-2xl text-xs font-semibold text-[#F3F0E8] bg-[#81919C]/15 hover:bg-[#81919C]/25 border border-[#81919C]/30 transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <FileText className="w-4 h-4 text-[#47E5D1]" />
          <span>View Authoritative Sources</span>
        </button>
      </div>
    </div>
  );
};
