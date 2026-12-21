import React from 'react';
import { BookOpen, X, Sparkles } from 'lucide-react';

interface GlossaryModalProps {
  isOpen: boolean;
  term: string | null;
  onClose: () => void;
}

const glossaryDatabase: Record<string, { title: string; category: string; definition: string; context: string }> = {
  'angiogenesis': {
    title: 'Angiogenesis',
    category: 'Vascular Biology',
    definition: 'The natural process through which new blood vessels form from existing ones.',
    context: 'Just like a growing town builds new roads to bring in supplies, growing tissues can encourage new blood vessels to form so they get enough oxygen and nutrients.'
  },
  'vegf-a': {
    title: 'VEGF-A (Vascular Endothelial Growth Factor A)',
    category: 'Signalling Protein',
    definition: 'A tiny chemical letter travelling through the body that carries an instruction for new blood vessel growth.',
    context: 'VEGF-A is the primary message secreted by growing tissues that tells blood vessel cells to start building.'
  },
  'vegfr-1': {
    title: 'VEGFR-1 (Flt-1)',
    category: 'Receptor',
    definition: 'A specialized letterbox on endothelial cells that receives chemical signals.',
    context: 'Helps receive and modulate signals from VEGF molecules.'
  },
  'vegfr-2': {
    title: 'VEGFR-2 (KDR)',
    category: 'Receptor',
    definition: 'The primary receiver on endothelial cells that gets the message to build new blood vessels.',
    context: 'When VEGF-A binds VEGFR-2, it triggers signals inside the cell that promote blood vessel growth.'
  },
  'endothelial cells': {
    title: 'Endothelial Cells',
    category: 'Cellular Biology',
    definition: 'Specialized cells that form the inside lining of blood vessels, acting like construction workers building vessel walls.',
    context: 'These dynamic cells migrate and multiply when they receive the VEGF-A message.'
  },
  'monoclonal antibody': {
    title: 'Monoclonal Antibody',
    category: 'Pharmacology',
    definition: 'A specially designed protein engineered in a laboratory to recognise and attach to a particular target.',
    context: 'Bevacizumab is a monoclonal antibody custom-tailored to catch and neutralise VEGF-A.'
  },
  '149 kda': {
    title: '149 kDa Molecular Weight',
    category: 'Biochemistry',
    definition: 'A scientific unit describing how large a protein molecule is at the molecular scale.',
    context: 'Reflects the large macromolecular structure of the Bevacizumab antibody.'
  },
  'intravenous infusion': {
    title: 'Intravenous (IV) Infusion',
    category: 'Administration',
    definition: 'A method where medicine is slowly delivered directly into a vein through a small tube under medical supervision.',
    context: 'The standard administration route for Bevacizumab in clinical oncology settings.'
  }
};

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, term, onClose }) => {
  if (!isOpen || !term) return null;

  const key = term.toLowerCase();
  const entry = glossaryDatabase[key] || {
    title: term,
    category: 'Scientific Glossary',
    definition: `Simple definition for ${term} in the context of Bevacizumab science.`,
    context: 'An essential component of the biological story.'
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="bg-[#07131D] border border-[#47E5D1]/40 rounded-3xl max-w-lg w-full p-8 space-y-6 relative shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#47E5D1]">
            <Sparkles className="w-4 h-4" />
            <span>{entry.category}</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#81919C]/20 hover:bg-[#81919C]/40 text-[#F3F0E8] flex items-center justify-center text-sm font-bold cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div>
          <h3 className="text-2xl font-bold font-serif text-[#F3F0E8]">{entry.title}</h3>
          <p className="text-sm text-[#F3F0E8]/90 mt-3 leading-relaxed font-sans">
            {entry.definition}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#47E5D1]/10 border border-[#47E5D1]/30 text-xs text-[#F3F0E8]/80 font-mono">
          {entry.context}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl text-xs font-semibold text-[#05090D] bg-[#47E5D1] hover:bg-[#38bdae] transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
};
