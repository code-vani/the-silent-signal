import React, { useState } from 'react';
import { ActiveTab } from './types';
import { Navbar } from './components/Navbar';
import { HeroScene } from './components/HeroScene';
import { ChapterViewer } from './components/ChapterViewer';
import { MoleculeLab } from './components/MoleculeLab';
import { MechanismSimulator } from './components/MechanismSimulator';
import { TreatmentContext } from './components/TreatmentContext';
import { KnowledgeCheck } from './components/KnowledgeCheck';
import { ReferencesModal } from './components/ReferencesModal';
import { CustomCursor } from './components/CustomCursor';
import { FileText, Shield, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('story');
  const [referencesOpen, setReferencesOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#05090D] text-[#F3F0E8] font-sans selection:bg-[#47E5D1] selection:text-[#05090D] cursor-none sm:cursor-auto">
      <CustomCursor />
      {/* Persistent Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReferences={() => setReferencesOpen(true)}
      />

      {/* Main Content Switcher */}
      <main className="relative">
        {activeTab === 'story' && (
          <>
            <HeroScene
              onEnterStory={() => {
                const el = document.getElementById('chapters-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreLab={() => setActiveTab('lab')}
              onOpenSimulator={() => setActiveTab('simulator')}
            />
            <div id="chapters-section">
              <ChapterViewer
                onOpenSimulator={() => setActiveTab('simulator')}
                onOpenLab={() => setActiveTab('lab')}
                onOpenQuiz={() => setActiveTab('quiz')}
                onOpenReferences={() => setReferencesOpen(true)}
              />
            </div>
          </>
        )}

        {activeTab === 'lab' && <MoleculeLab />}
        {activeTab === 'simulator' && <MechanismSimulator />}
        {activeTab === 'treatment' && (
          <TreatmentContext
            onOpenReferences={() => setReferencesOpen(true)}
            onOpenQuiz={() => setActiveTab('quiz')}
          />
        )}
        {activeTab === 'quiz' && <KnowledgeCheck />}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#81919C]/20 bg-[#07131D]/80 mt-24 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-xs text-[#81919C]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#47E5D1]/10 flex items-center justify-center text-[#47E5D1] font-bold">
              S
            </div>
            <div>
              <span className="font-bold text-[#F3F0E8] block">THE SILENT SIGNAL // STUDIO 5B</span>
              <span>Bevacizumab Mechanism &amp; Scientific Storytelling</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setActiveTab('story')}
              className="hover:text-[#F3F0E8] transition-colors cursor-pointer"
            >
              Story Chapters
            </button>
            <button
              onClick={() => setActiveTab('lab')}
              className="hover:text-[#F3F0E8] transition-colors cursor-pointer"
            >
              Molecule Lab
            </button>
            <button
              onClick={() => setActiveTab('simulator')}
              className="hover:text-[#F3F0E8] transition-colors cursor-pointer"
            >
              Simulator
            </button>
            <button
              onClick={() => setReferencesOpen(true)}
              className="hover:text-[#F3F0E8] transition-colors flex items-center gap-1.5 cursor-pointer text-[#47E5D1]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>References</span>
            </button>
          </div>

          <div className="text-right">
            <span>Designed for scientific communication.</span>
          </div>
        </div>
      </footer>

      {/* References Modal */}
      <ReferencesModal
        isOpen={referencesOpen}
        onClose={() => setReferencesOpen(false)}
      />
    </div>
  );
}
