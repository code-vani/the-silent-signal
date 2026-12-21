import React, { useState } from 'react';
import { BookOpen, ChevronRight, ChevronLeft, Shield, Activity, Sparkles, CheckCircle2, AlertCircle, Info, ExternalLink } from 'lucide-react';
import { Chapter1Scene } from './chapterScenes/Chapter1Scene';
import { Chapter2Scene } from './chapterScenes/Chapter2Scene';
import { Chapter3Scene } from './chapterScenes/Chapter3Scene';
import { Chapter4Scene } from './chapterScenes/Chapter4Scene';
import { Chapter5Scene } from './chapterScenes/Chapter5Scene';
import { Chapter6Scene } from './chapterScenes/Chapter6Scene';
import { Chapter7Scene } from './chapterScenes/Chapter7Scene';
import { GlossaryModal } from './GlossaryModal';
import { NarrationBar } from './NarrationBar';

interface ChapterViewerProps {
  onOpenSimulator: () => void;
  onOpenLab: () => void;
  onOpenQuiz: () => void;
  onOpenReferences: () => void;
}

export const ChapterViewer: React.FC<ChapterViewerProps> = ({
  onOpenSimulator,
  onOpenLab,
  onOpenQuiz,
  onOpenReferences,
}) => {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [selectedGlossaryTerm, setSelectedGlossaryTerm] = useState<string | null>(null);

  const chapters = [
    {
      id: 'chapter-1',
      number: '01',
      title: 'The Mystery of Angiogenesis',
      subtitle: 'Have you ever wondered how a growing tumour gets the oxygen and nutrients it needs?',
      content: [
        'Imagine a small town that suddenly becomes much bigger. The old roads are no longer enough, so new roads need to be built to bring food and supplies. In a similar way, every part of our body needs oxygen and nutrients delivered by blood vessels acting like tiny delivery roads.',
        'As a group of cells or a tumour grows, it can encourage nearby blood vessels to form new branches toward it so it can get more supplies. This natural biological process is called <button class="text-[#47E5D1] underline underline-offset-4 font-semibold cursor-pointer hover:text-[#38bdae]" data-term="angiogenesis">angiogenesis</button>.',
        'Angiogenesis is normal when we grow or heal wounds. But growing tissues can also use this same process to build dedicated supply lines. But how does the tumour tell the body to build these new roads?'
      ],
      scientificNote: 'Angiogenesis is a normal biological process (such as in wound healing) that can also be co-opted by growing tissues to secure blood supplies.',
      sceneComponent: <Chapter1Scene />
    },
    {
      id: 'chapter-2',
      number: '02',
      title: 'The Endothelial Network',
      subtitle: 'Meet the workers that build the inside walls of blood vessels.',
      content: [
        'To understand how new blood vessels form, we first need to meet the cells that build their inside walls. These are called <button class="text-[#47E5D1] underline underline-offset-4 font-semibold cursor-pointer hover:text-[#38bdae]" data-term="endothelial cells">endothelial cells</button>.',
        'Think of endothelial cells like construction workers building a new road. When the body receives the right chemical signals, some workers move forward, some multiply, and together they help create a new pathway.',
        'Without these cells forming new branches, new supply lines cannot be built. But what is the specific message that tells these workers to start building?'
      ],
      scientificNote: 'Endothelial cells form a continuous monolayer inside blood vessels and migrate and proliferate in response to growth factor signals.',
      sceneComponent: <Chapter2Scene />
    },
    {
      id: 'chapter-3',
      number: '03',
      title: 'The Messenger: VEGF-A',
      subtitle: 'A tiny chemical letter travelling through the body.',
      content: [
        'Meet <button class="text-[#47E5D1] underline underline-offset-4 font-semibold cursor-pointer hover:text-[#38bdae]" data-term="vegf-a">VEGF-A</button> (Vascular Endothelial Growth Factor A). Think of VEGF-A as a tiny chemical letter carrying an instruction that new blood vessel growth may be needed.',
        'This message is received by special letterboxes on endothelial cells called <button class="text-[#47E5D1] underline underline-offset-4 font-semibold cursor-pointer hover:text-[#38bdae]" data-term="vegfr-1">VEGFR-1 (Flt-1)</button> and <button class="text-[#47E5D1] underline underline-offset-4 font-semibold cursor-pointer hover:text-[#38bdae]" data-term="vegfr-2">VEGFR-2 (KDR)</button>. VEGFR-2 is a major driver of VEGF-A-related responses in endothelial cells, including cell growth, movement and new vessel formation. VEGFR-1 has distinct regulatory and signalling roles that help shape these responses.',
        'Imagine VEGF-A as a letter, and VEGF receptors as the letterboxes that receive it. When the message reaches the right receiver, the cell starts building. But what if we could catch that letter before it reaches the letterbox?'
      ],
      scientificNote: 'VEGF-A is the ligand (message); VEGFR-1 and VEGFR-2 are receptors (letterboxes) located on endothelial cells.',
      sceneComponent: <Chapter3Scene />
    },
    {
      id: 'chapter-4',
      number: '04',
      title: 'The Interceptor: Bevacizumab',
      subtitle: 'A specially designed protein that catches the message.',
      content: [
        'Here comes Bevacizumab: a specially designed protein that can recognise and attach itself to VEGF-A. It is a humanized <button class="text-[#47E5D1] underline underline-offset-4 font-semibold cursor-pointer hover:text-[#38bdae]" data-term="monoclonal antibody">monoclonal antibody</button> of the IgG1 type with an approximate molecular weight of <button class="text-[#47E5D1] underline underline-offset-4 font-semibold cursor-pointer hover:text-[#38bdae]" data-term="149 kda">149 kDa</button>.',
        'An antibody is a protein that can recognise a particular target. Monoclonal means all the antibody molecules are designed to recognise the same target. Humanized means its backbone was engineered using human antibody features along with selected mouse-derived binding regions.',
        'Think of Bevacizumab as a tiny Y-shaped catcher’s mitt with two heavy chains, two light chains, and antigen-binding regions custom-tailored to catch VEGF-A.'
      ],
      scientificNote: 'Conceptual molecular illustration. Shapes, dimensions and binding interfaces are simplified for educational purposes and do not represent experimentally determined atomic coordinates. Bevacizumab binds circulating VEGF-A.',
      sceneComponent: <Chapter4Scene />
    },
    {
      id: 'chapter-5',
      number: '05',
      title: 'The Silent Interruption',
      subtitle: 'Catching the letter before it reaches its receiver.',
      content: [
        'Normally, VEGF-A floats through tissue and binds to its receptors on endothelial cells, sending signals that encourage new blood vessel growth.',
        'When Bevacizumab is present, it encounters and securely binds to VEGF-A first. By forming this stable complex, Bevacizumab prevents VEGF-A from interacting with VEGFR-1 and VEGFR-2.',
        'Imagine a letter carrying an instruction to build a new road. Before the letter reaches the person who would act on it, someone catches and holds the letter. The instruction cannot reach its receiver in the usual way, reducing the signals that encourage new blood vessels to grow.'
      ],
      scientificNote: 'Bevacizumab binds VEGF-A and prevents receptor interaction. It does not bind receptors directly and does not destroy tumour cells.',
      sceneComponent: <Chapter5Scene />,
      isSimulatorPrompt: true
    },
    {
      id: 'chapter-6',
      number: '06',
      title: 'Clinical Treatment & Administration',
      subtitle: 'How this molecular science translates into medical care.',
      content: [
        'So where is Bevacizumab used? It is a medicine used as part of treatment regimens for certain types of cancer, including colorectal cancer, certain non-small cell lung cancers, particularly non-squamous types, kidney cancer, ovarian cancer, cervical cancer, and glioblastoma.',
        'Approved uses depend on the specific product, cancer subtype, country and treatment regimen. Depending on the specific cancer and treatment plan, it may be used in combination with chemotherapy or other cancer treatments.',
        'Bevacizumab is administered through an <button class="text-[#47E5D1] underline underline-offset-4 font-semibold cursor-pointer hover:text-[#38bdae]" data-term="intravenous infusion">intravenous infusion</button>, meaning the medicine is slowly delivered into a vein through a small tube under medical supervision.'
      ],
      scientificNote: 'Administered via IV infusion under medical supervision; may be combined with chemotherapy or other cancer treatments, depending on the approved regimen.',
      sceneComponent: <Chapter6Scene />
    },
    {
      id: 'chapter-7',
      number: '07',
      title: 'Beyond the Molecule',
      subtitle: 'Biotechnology, historical milestones, and safety monitoring.',
      content: [
        'Bevacizumab is produced using biotechnology. Scientists use specially engineered living mammalian cells (such as Chinese hamster ovary cells) as tiny biological factories to produce the antibody protein.',
        'Its initial US approval in 2004 marked an important milestone in the development of anti-angiogenic cancer treatment. Because normal healthy tissues also rely on baseline signals, doctors carefully monitor patients for important risks like high blood pressure, bleeding, wound healing issues, and perforation.',
        'And that is the silent signal: a message that helps guide blood vessel growth, and an antibody designed to intercept that message.'
      ],
      scientificNote: 'Conceptual molecular illustration. Produced via recombinant mammalian cell culture; 2004 approval milestone; requires clinical monitoring for hypertension and healing risks.',
      sceneComponent: <Chapter7Scene />,
      hasReferencesFooter: true
    }
  ];

  const current = chapters[currentChapter];

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'BUTTON' && target.dataset.term) {
      setSelectedGlossaryTerm(target.dataset.term);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-16 relative">
      {/* Narration Floating Bar */}
      <NarrationBar
        currentChapterNumber={current.number}
        chapterTitle={current.title}
      />

      {/* Chapter Navigation Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#81919C]/20 pb-8">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#47E5D1] mb-2">
            Chapter {current.number} of 07
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#F3F0E8] tracking-tight">
            {current.title}
          </h2>
          <p className="text-base text-[#81919C] mt-2 max-w-xl font-sans">
            {current.subtitle}
          </p>
        </div>

        {/* Chapter Switcher Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {chapters.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => setCurrentChapter(idx)}
              className={`w-10 h-10 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center shrink-0 cursor-pointer ${
                currentChapter === idx
                  ? 'bg-[#47E5D1] text-[#05090D] shadow-lg shadow-[#47E5D1]/30'
                  : 'bg-[#81919C]/10 text-[#81919C] hover:text-[#F3F0E8] hover:bg-[#81919C]/20'
              }`}
            >
              {ch.number}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Text & Scientific Note */}
        <div className="lg:col-span-7 space-y-6">
          <div
            className="space-y-4 text-base sm:text-lg text-[#F3F0E8]/90 leading-relaxed font-sans"
            onClick={handleContentClick}
            dangerouslySetInnerHTML={{
              __html: current.content.join('<br/><br/>')
            }}
          />

          {/* Scientific Callout Box */}
          <div className="p-6 rounded-2xl bg-[#07131D] border border-[#47E5D1]/30 space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#47E5D1]/5 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#47E5D1]">
              <Info className="w-4 h-4" />
              <span>Scientific Note &amp; Context</span>
            </div>
            <p className="text-sm text-[#F3F0E8]/80 font-mono">
              {current.scientificNote}
            </p>
          </div>

          {/* Interactive triggers for specific chapters */}
          {current.isSimulatorPrompt && (
            <div className="p-6 rounded-2xl bg-gradient-to-r from-[#47E5D1]/15 to-transparent border border-[#47E5D1]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-bold text-[#F3F0E8]">Ready to see the mechanism in action?</h4>
                <p className="text-xs text-[#81919C] mt-1">Compare normal VEGF signalling vs. Bevacizumab blockade interactively.</p>
              </div>
              <button
                onClick={onOpenSimulator}
                className="px-6 py-3 rounded-xl text-xs font-semibold text-[#05090D] bg-[#47E5D1] hover:bg-[#38bdae] transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-lg shadow-[#47E5D1]/20"
              >
                <Activity className="w-4 h-4" />
                <span>Launch Mechanism Simulator</span>
              </button>
            </div>
          )}

          {current.hasReferencesFooter && (
            <div className="p-6 rounded-2xl bg-[#81919C]/10 border border-[#81919C]/30 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-[#F3F0E8]">Authoritative Scientific References</h4>
                <p className="text-xs text-[#81919C] mt-0.5">National Cancer Institute and FDA-approved prescribing information.</p>
              </div>
              <button
                onClick={onOpenReferences}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F3F0E8] bg-[#81919C]/20 hover:bg-[#81919C]/30 transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <span>View Sources</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#47E5D1]" />
              </button>
            </div>
          )}
        </div>

        {/* Right Column: 3D Documentary Visual Scene */}
        <div className="lg:col-span-5 space-y-6">
          <div className="h-[400px]">
            {current.sceneComponent}
          </div>

          {/* Quick Nav Buttons between Chapters */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              onClick={() => setCurrentChapter(Math.max(0, currentChapter - 1))}
              disabled={currentChapter === 0}
              className={`px-4 py-3 rounded-xl text-xs font-medium flex items-center gap-2 transition-colors ${
                currentChapter === 0
                  ? 'opacity-40 cursor-not-allowed bg-[#81919C]/10 text-[#81919C]'
                  : 'bg-[#81919C]/15 text-[#F3F0E8] hover:bg-[#81919C]/25 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Chapter</span>
            </button>

            <button
              onClick={() => setCurrentChapter(Math.min(chapters.length - 1, currentChapter + 1))}
              disabled={currentChapter === chapters.length - 1}
              className={`px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
                currentChapter === chapters.length - 1
                  ? 'opacity-40 cursor-not-allowed bg-[#81919C]/10 text-[#81919C]'
                  : 'bg-[#47E5D1] text-[#05090D] hover:bg-[#38bdae] cursor-pointer'
              }`}
            >
              <span>Next Chapter</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Glossary Modal */}
      <GlossaryModal
        isOpen={selectedGlossaryTerm !== null}
        term={selectedGlossaryTerm}
        onClose={() => setSelectedGlossaryTerm(null)}
      />
    </div>
  );
};
