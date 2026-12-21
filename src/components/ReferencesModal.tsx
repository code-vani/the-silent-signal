import React from 'react';
import { FileText, ExternalLink, X } from 'lucide-react';

interface ReferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReferencesModal: React.FC<ReferencesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const references = [
    {
      title: 'National Cancer Institute (NCI) - Angiogenesis Inhibitors',
      desc: 'Comprehensive fact sheet on angiogenesis, vascular recruitment in tumours, and targeted anti-angiogenic therapy.',
      url: 'https://www.cancer.gov/about-cancer/treatment/types/targeted-therapy/angiogenesis-inhibitors-fact-sheet'
    },
    {
      title: 'National Cancer Institute (NCI) - Bevacizumab Drug Information',
      desc: 'Official NCI summary of Bevacizumab, approved indications, clinical usage, and mechanism of action.',
      url: 'https://www.cancer.gov/about-cancer/treatment/drugs/bevacizumab'
    },
    {
      title: 'DailyMed (NIH/NLM) - Avastin (Bevacizumab) Prescribing Information',
      desc: 'Official official FDA-approved product label, clinical pharmacology, pharmacokinetics, and safety warnings.',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=29a6744c-3571-4475-b6ff-183e8b0a94b8'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="bg-[#07131D] border border-[#47E5D1]/40 rounded-3xl max-w-2xl w-full p-8 sm:p-10 space-y-6 relative shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[#81919C]/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#47E5D1]/10 border border-[#47E5D1]/30 flex items-center justify-center text-[#47E5D1]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-serif text-[#F3F0E8]">Authoritative Scientific References</h3>
              <span className="text-xs font-mono text-[#81919C]">Verified Medical &amp; Pharmacological Sources</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#81919C]/20 hover:bg-[#81919C]/40 text-[#F3F0E8] flex items-center justify-center text-sm font-bold cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {references.map((ref, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#05090D]/60 border border-[#81919C]/20 space-y-2 hover:border-[#47E5D1]/50 transition-colors">
              <h4 className="text-sm font-bold text-[#F3F0E8] font-sans flex items-center justify-between">
                <span>{ref.title}</span>
              </h4>
              <p className="text-xs text-[#81919C] leading-relaxed">
                {ref.desc}
              </p>
              <div className="pt-1">
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#47E5D1] hover:underline"
                >
                  <span>Access Authoritative Source</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#81919C]/20 flex items-center justify-between">
          <span className="text-xs font-mono text-[#81919C]">Studio 5b Scientific Audit Verified</span>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-xs font-semibold text-[#05090D] bg-[#47E5D1] hover:bg-[#38bdae] transition-colors cursor-pointer"
          >
            Close References
          </button>
        </div>
      </div>
    </div>
  );
};
