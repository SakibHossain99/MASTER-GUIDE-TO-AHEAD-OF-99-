'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuizScenario } from '../data/curriculum';
import { useLearningStore } from '../store/useLearningStore';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface QuizProps {
  quiz: QuizScenario;
  onComplete?: () => void;
}

export default function Quiz({ quiz, onComplete }: QuizProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const { addXP, completeQuiz, completedQuizzes } = useLearningStore();

  const isAlreadyCompleted = completedQuizzes.includes(quiz.id);

  const handleSelect = (optionId: string) => {
    if (showFeedback || isAlreadyCompleted) return;
    setSelectedOption(optionId);
    setShowFeedback(true);

    const option = quiz.options.find(o => o.id === optionId);
    if (option?.isCorrect) {
      addXP(50); // Reward for correct mapping
      completeQuiz(quiz.id);

      // Basic progression logic: Unlock phase 2 if phase 1 quiz is done, etc.
      // For this scaffold, we'll just sequentially unlock the next phase upon any quiz completion.
      const currentPhaseMatch = quiz.id.match(/^q(\d+)-/);
      if (currentPhaseMatch) {
         const currentPhase = parseInt(currentPhaseMatch[1], 10);
         const nextPhaseId = `phase${currentPhase + 1}` as any;
         useLearningStore.getState().unlockModule(nextPhaseId);
      }

      if (onComplete) {
        setTimeout(onComplete, 2000);
      }
    }
  };

  const selectedOpt = quiz.options.find(o => o.id === selectedOption);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-xl w-full max-w-2xl mx-auto">
      <div className="mb-6">
        <h4 className="text-sm text-neon-pink font-bold mb-2 uppercase tracking-wider">সিনারিও (Scenario)</h4>
        <p className="text-lg mb-4 text-slate-200">{quiz.scenario}</p>
        <h4 className="text-md font-semibold text-white">{quiz.question}</h4>
      </div>

      <div className="flex flex-col gap-3">
        {quiz.options.map((option) => {
          const isSelected = selectedOption === option.id;
          const isCorrect = option.isCorrect;

          let buttonClass = "p-4 rounded-xl border text-left transition-all relative overflow-hidden ";

          if (!showFeedback && !isAlreadyCompleted) {
            buttonClass += "border-slate-700 hover:border-cyber-purple hover:bg-slate-800 cursor-pointer";
          } else if (isSelected) {
            buttonClass += isCorrect
              ? "border-electric-blue bg-electric-blue/10 text-electric-blue"
              : "border-neon-pink bg-neon-pink/10 text-neon-pink";
          } else if (showFeedback && isCorrect) {
             buttonClass += "border-electric-blue/50 text-slate-400"; // show correct if they got it wrong
          } else {
             buttonClass += "border-slate-800 text-slate-500 opacity-50 cursor-not-allowed";
          }

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={showFeedback || isAlreadyCompleted}
              className={buttonClass}
            >
              {option.text}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {showFeedback && selectedOpt && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className={`mt-6 p-4 rounded-xl border flex gap-3 items-start
              ${selectedOpt.isCorrect ? 'bg-electric-blue/10 border-electric-blue' : 'bg-neon-pink/10 border-neon-pink'}
            `}
          >
            {selectedOpt.isCorrect ? (
              <CheckCircle className="text-electric-blue flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="text-neon-pink flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className={`font-bold mb-1 ${selectedOpt.isCorrect ? 'text-electric-blue' : 'text-neon-pink'}`}>
                {selectedOpt.isCorrect ? '+50 Cognitive XP অর্জিত!' : 'কগনিটিভ ইন্টারভেনশন (Cognitive Intervention)'}
              </p>
              <p className="text-sm text-slate-200">{selectedOpt.feedback}</p>

              {!selectedOpt.isCorrect && (
                <button
                  onClick={() => {
                    setShowFeedback(false);
                    setSelectedOption(null);
                  }}
                  className="mt-3 text-sm text-neon-pink underline hover:text-white"
                >
                  আবার চেষ্টা করুন
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
