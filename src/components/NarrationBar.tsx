import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';

interface NarrationBarProps {
  currentChapterNumber: string;
  chapterTitle: string;
}

const narrationScripts: Record<string, string> = {
  '01': "Imagine looking at a tiny world inside the human body. Every part of our body needs oxygen and nutrients to stay alive. Blood vessels act like tiny delivery roads. But what happens when a growing group of cells needs more supplies than the old roads can bring? It sends out a chemical message encouraging new blood vessels to grow. This natural process is called angiogenesis.",
  '02': "Chapter Two: The Endothelial Network. To understand how new blood vessels form, we meet the special building-block cells that form their inside walls. Think of endothelial cells like construction workers building a new road. When they receive the right signal, they move and multiply to create new pathways.",
  '03': "Chapter Three: The Messenger, VEGF-A. Meet VEGF-A. Think of it as a tiny chemical letter travelling through the body. This message is received by special letterboxes on endothelial cells called VEGF receptors, specifically VEGFR-1 and VEGFR-2. When the message reaches the right receiver, the cell starts building.",
  '04': "Chapter Four: The Interceptor, Bevacizumab. Here comes Bevacizumab: a specially designed protein that can recognise and attach itself to VEGF-A. It is a humanized monoclonal antibody weighing about 149 kilodaltons, with a Y-shaped structure designed like a tiny catcher's mitt to catch the VEGF-A message before it reaches its receiver.",
  '05': "Chapter Five: The Silent Interruption. Normally, VEGF-A binds to its receptors and encourages blood vessels to grow. But when Bevacizumab catches VEGF-A first, the message cannot deliver its instruction. The signal is interrupted, and the growth of new blood vessels is reduced. Remember, Bevacizumab catches the message, not the receiver, and it does not directly destroy tumour cells.",
  '06': "Chapter Six: Clinical Treatment. So where is Bevacizumab used? It is a medicine used alongside treatments like chemotherapy for certain cancers, including colorectal, lung, kidney, ovarian, and cervical cancers. It is given slowly into a vein through an intravenous infusion under careful medical supervision.",
  '07': "Chapter Seven: Beyond the Molecule. Bevacizumab is produced using specially engineered living mammalian cells acting as tiny biological factories. Approved by the FDA in 2004, it changed targeted cancer therapy. Because normal tissues also rely on baseline signals, doctors carefully monitor patients for important side effects like high blood pressure or healing issues. And that is the silent signal: a tiny molecular interaction influencing something much bigger."
};

export const NarrationBar: React.FC<NarrationBarProps> = ({ currentChapterNumber, chapterTitle }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSpeechSupported(false);
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  }, [currentChapterNumber]);

  const handleTogglePlay = () => {
    if (!speechSupported) return;

    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    } else {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setIsPlaying(true);
      } else {
        window.speechSynthesis.cancel();
        const script = narrationScripts[currentChapterNumber] || chapterTitle;
        const utterance = new SpeechSynthesisUtterance(script);
        utterance.rate = 0.92;
        utterance.pitch = 1.0;
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
      }
    }
  };

  const handleReplay = () => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    const script = narrationScripts[currentChapterNumber] || chapterTitle;
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.rate = 0.92;
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  const handleToggleMute = () => {
    if (!speechSupported) return;
    if (!isMuted) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  if (!speechSupported) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 bg-[#07131D]/90 backdrop-blur-md border border-[#47E5D1]/30 rounded-2xl p-3 shadow-2xl flex items-center gap-3 text-xs text-[#F3F0E8]">
      <div className="flex items-center gap-2 pl-2">
        <Sparkles className="w-4 h-4 text-[#47E5D1] animate-pulse" />
        <span className="font-mono text-[11px] text-[#81919C] hidden sm:inline">Story Narration: Ch {currentChapterNumber}</span>
      </div>

      <div className="h-4 w-px bg-[#81919C]/30 hidden sm:block" />

      <div className="flex items-center gap-1">
        <button
          onClick={handleTogglePlay}
          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
            isPlaying ? 'bg-[#47E5D1] text-[#05090D]' : 'bg-[#81919C]/20 hover:bg-[#81919C]/40 text-[#F3F0E8]'
          }`}
          title={isPlaying ? 'Pause Narration' : 'Play Narration'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <button
          onClick={handleReplay}
          className="w-9 h-9 rounded-xl bg-[#81919C]/20 hover:bg-[#81919C]/40 text-[#F3F0E8] flex items-center justify-center transition-colors cursor-pointer"
          title="Replay Narration"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={handleToggleMute}
          className="w-9 h-9 rounded-xl bg-[#81919C]/20 hover:bg-[#81919C]/40 text-[#F3F0E8] flex items-center justify-center transition-colors cursor-pointer"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-[#FF705F]" /> : <Volume2 className="w-4 h-4 text-[#47E5D1]" />}
        </button>
      </div>
    </div>
  );
};
