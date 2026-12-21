import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Award, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizItem extends QuizQuestion {
  topic?: string;
  difficulty?: string;
}

export const KnowledgeCheck: React.FC = () => {
  const [questions, setQuestions] = useState<QuizItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [weakTopics, setWeakTopics] = useState<string[]>([]);

  const fetchQuestions = async (topics: string[] = []) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weakTopics: topics })
      });
      const data = await res.json();
      if (data.questions && Array.isArray(data.questions)) {
        setQuestions(data.questions);
      } else {
        throw new Error('Invalid question data');
      }
    } catch (err) {
      console.error('Quiz fetch error:', err);
      // Fallback questions
      setQuestions([
        {
          id: 1,
          question: 'What is the primary biological driver of angiogenesis in growing tumours?',
          options: [
            'Excess red blood cell production',
            'VEGF-A signalling stimulated by hypoxic conditions',
            'Direct destruction of normal tissue by white blood cells',
            'Elevated blood pH levels'
          ],
          correctIndex: 1,
          explanation: 'Hypoxic tumour cells secrete VEGF-A, driving new blood vessel formation.',
          topic: 'VEGF-A Signalling',
          difficulty: 'Medium'
        },
        {
          id: 2,
          question: 'True or False: Bevacizumab directly kills cancer cells upon contact.',
          options: ['True', 'False'],
          correctIndex: 1,
          explanation: 'False. Bevacizumab blocks VEGF-A signalling; it does not directly destroy tumour cells.',
          topic: 'Mechanism of Action',
          difficulty: 'Easy'
        },
        {
          id: 3,
          question: 'Which transmembrane receptors on endothelial cells are activated by VEGF-A?',
          options: [
            'VEGFR-1 (Flt-1) and VEGFR-2 (KDR)',
            'Insulin receptors and growth hormone receptors',
            'Epi-receptors A and B',
            'CD20 and CD19 surface markers'
          ],
          correctIndex: 0,
          explanation: 'VEGF-A binds primarily to VEGFR-1 and VEGFR-2 on endothelial cells.',
          topic: 'Receptors',
          difficulty: 'Medium'
        },
        {
          id: 4,
          question: 'What is the approximate molecular weight and structural class of Bevacizumab?',
          options: [
            '50 kDa small molecule inhibitor',
            '149 kDa humanized IgG1 monoclonal antibody',
            '300 kDa chimeric protein complex',
            '10 kDa peptide fragment'
          ],
          correctIndex: 1,
          explanation: 'Bevacizumab is a recombinant humanized monoclonal IgG1 antibody with an approximate molecular weight of 149 kDa.',
          topic: 'Antibody Structure',
          difficulty: 'Hard'
        },
        {
          id: 5,
          question: 'How is Bevacizumab administered in clinical practice?',
          options: [
            'Oral tablets taken daily with meals',
            'Topical cream applied to affected skin',
            'Intravenous (IV) infusion under medical supervision',
            'Inhaled aerosol spray'
          ],
          correctIndex: 2,
          explanation: 'Bevacizumab is administered via intravenous infusion in clinical settings.',
          topic: 'Clinical Context',
          difficulty: 'Easy'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleSelectOption = (optionIndex: number) => {
    const updated = { ...selectedAnswers, [currentQuestionIndex]: optionIndex };
    setSelectedAnswers(updated);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      const newWeakTopics: string[] = [];
      questions.forEach((q, idx) => {
        if (selectedAnswers[idx] !== q.correctIndex && q.topic) {
          if (!newWeakTopics.includes(q.topic)) {
            newWeakTopics.push(q.topic);
          }
        }
      });
      setWeakTopics(newWeakTopics);
      setShowResults(true);

      const correctCount = questions.filter((q, idx) => selectedAnswers[idx] === q.correctIndex).length;
      if (correctCount >= 3) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
    fetchQuestions();
  };

  const handlePracticeWeak = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
    fetchQuestions(weakTopics);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-full border-4 border-[#47E5D1] border-t-transparent animate-spin mx-auto" />
        <h3 className="text-xl font-bold font-serif text-[#F3F0E8]">Preparing your knowledge check...</h3>
        <p className="text-xs text-[#81919C] font-mono">Selecting questions from your learning assessment pool.</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];
  const selectedOption = selectedAnswers[currentQuestionIndex];
  const isAnswered = selectedOption !== undefined;
  const isCorrect = selectedOption === currentQ?.correctIndex;
  const correctCount = questions.filter((q, idx) => selectedAnswers[idx] === q.correctIndex).length;

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#47E5D1]/10 border border-[#47E5D1]/30 text-xs font-mono uppercase tracking-widest text-[#47E5D1]">
          <Award className="w-3.5 h-3.5" />
          <span>Knowledge Check</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#F3F0E8]">
          Test Your Understanding
        </h2>
        <p className="text-base text-[#81919C] max-w-lg mx-auto font-sans">
          Review what you have learned about VEGF signalling, angiogenesis, and Bevacizumab mechanism of action.
        </p>
      </div>

      {!showResults && currentQ ? (
        <div className="bg-[#07131D] border border-[#81919C]/25 rounded-3xl p-8 sm:p-12 space-y-8 shadow-2xl relative overflow-hidden">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-mono text-[#81919C] border-b border-[#81919C]/20 pb-4">
            <div className="flex items-center gap-3">
              <span>Question 0{currentQuestionIndex + 1} of 0{questions.length}</span>
              {currentQ.topic && <span className="px-2.5 py-0.5 rounded-full bg-[#47E5D1]/10 text-[#47E5D1]">{currentQ.topic}</span>}
            </div>
            <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% Complete</span>
          </div>

          {/* Question */}
          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold text-[#F3F0E8] font-serif leading-snug">
              {currentQ.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 rounded-2xl text-left text-sm font-medium transition-all flex items-center justify-between border cursor-pointer ${
                    isSelected
                      ? 'bg-[#47E5D1]/15 border-[#47E5D1] text-[#F3F0E8] shadow-md shadow-[#47E5D1]/10'
                      : 'bg-[#05090D]/60 border-[#81919C]/20 text-[#81919C] hover:text-[#F3F0E8] hover:border-[#81919C]/40'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono shrink-0 ${
                      isSelected ? 'bg-[#47E5D1] text-[#05090D] font-bold' : 'bg-[#81919C]/20 text-[#81919C]'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </span>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-[#47E5D1] shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation if answered */}
          {isAnswered && (
            <div className={`p-5 rounded-2xl border ${isCorrect ? 'bg-[#47E5D1]/10 border-[#47E5D1]/30 text-[#47E5D1]' : 'bg-[#FF705F]/10 border-[#FF705F]/30 text-[#FF705F]'} space-y-2`}>
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
                {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>{isCorrect ? 'Correct!' : 'Incorrect'}</span>
              </div>
              <p className="text-xs text-[#F3F0E8]/90 font-sans leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Next Button */}
          <div className="flex items-center justify-end pt-4 border-t border-[#81919C]/20">
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className={`px-8 py-3.5 rounded-2xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                isAnswered
                  ? 'bg-[#47E5D1] text-[#05090D] hover:bg-[#38bdae] shadow-lg shadow-[#47E5D1]/20'
                  : 'bg-[#81919C]/10 text-[#81919C] opacity-50 cursor-not-allowed'
              }`}
            >
              <span>{currentQuestionIndex === questions.length - 1 ? 'View Detailed Results' : 'Next Question'}</span>
            </button>
          </div>
        </div>
      ) : showResults ? (
        /* Results Card with Weakness Analysis */
        <div className="bg-[#07131D] border border-[#47E5D1]/40 rounded-3xl p-8 sm:p-12 space-y-8 shadow-2xl">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 rounded-full bg-[#47E5D1]/20 border border-[#47E5D1] flex items-center justify-center mx-auto text-[#47E5D1]">
              <Sparkles className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-bold font-serif text-[#F3F0E8]">Assessment Results</h3>
            <p className="text-lg text-[#81919C]">
              You scored <span className="text-[#47E5D1] font-bold font-mono">{correctCount}</span> out of <span className="text-[#F3F0E8] font-bold font-mono">{questions.length}</span> correct ({Math.round((correctCount / questions.length) * 100)}%).
            </p>
          </div>

          {/* Weakness Analysis */}
          {weakTopics.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#FF705F]/10 border border-[#FF705F]/30 space-y-3">
              <h4 className="text-sm font-bold text-[#FF705F] flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>Identified Weak Areas for Review</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {weakTopics.map((top, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-[#FF705F]/20 text-[#F3F0E8] text-xs font-mono">
                    {top}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Question-by-Question Review */}
          <div className="space-y-4 pt-4 border-t border-[#81919C]/20">
            <h4 className="text-sm font-bold text-[#F3F0E8] uppercase font-mono">Detailed Question Review</h4>
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
              {questions.map((q, idx) => {
                const userAns = selectedAnswers[idx];
                const isItemCorrect = userAns === q.correctIndex;
                return (
                  <div key={idx} className="p-4 rounded-xl bg-[#05090D]/60 border border-[#81919C]/20 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#F3F0E8]">Q{idx + 1}: {q.question}</span>
                      <span className={isItemCorrect ? 'text-[#47E5D1] font-mono' : 'text-[#FF705F] font-mono'}>
                        {isItemCorrect ? '✓ Correct' : '✕ Incorrect'}
                      </span>
                    </div>
                    <p className="text-[#81919C]">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#81919C]/20">
            {weakTopics.length > 0 && (
              <button
                onClick={handlePracticeWeak}
                className="px-6 py-3.5 rounded-2xl text-xs font-semibold text-[#05090D] bg-[#FF705F] hover:bg-[#e05b4a] transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-[#FF705F]/20"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Practice My Weak Areas</span>
              </button>
            )}

            <button
              onClick={handleRestart}
              className="px-6 py-3.5 rounded-2xl text-xs font-semibold text-[#05090D] bg-[#47E5D1] hover:bg-[#38bdae] transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-[#47E5D1]/20 ml-auto"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Start New Assessment</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};
