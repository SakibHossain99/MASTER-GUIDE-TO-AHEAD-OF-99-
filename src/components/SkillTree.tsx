'use client';

import { motion } from 'framer-motion';
import { Lock, Unlock, CheckCircle } from 'lucide-react';
import { curriculum } from '../data/curriculum';
import { useLearningStore } from '../store/useLearningStore';

export default function SkillTree() {
  const { unlockedModules, completedQuizzes } = useLearningStore();

  return (
    <div className="relative flex flex-col items-center w-full max-w-3xl mx-auto py-12 gap-8">
      {curriculum.map((module, index) => {
        const isUnlocked = unlockedModules.includes(module.id);
        const allQuizzesCompleted = module.quizzes.length > 0 && module.quizzes.every(q => completedQuizzes.includes(q.id));
        const isCompleted = module.quizzes.length === 0 ? isUnlocked : allQuizzesCompleted;

        return (
          <div key={module.id} className="relative flex flex-col items-center">
            {index !== 0 && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 48 }}
                className={`w-1 mb-4 ${isUnlocked ? 'bg-electric-blue shadow-[0_0_10px_#00f5d4]' : 'bg-slate-800'}`}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
            )}

            <motion.div
              whileHover={isUnlocked ? { scale: 1.05 } : {}}
              whileTap={isUnlocked ? { scale: 0.95 } : {}}
              className={`w-full p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col md:flex-row items-center gap-6 relative overflow-hidden
                ${isUnlocked
                  ? 'border-cyber-purple bg-slate-900 shadow-[0_0_20px_rgba(157,78,221,0.2)]'
                  : 'border-slate-800 bg-slate-900/50 opacity-60 cursor-not-allowed'
                }
              `}
            >
              {isCompleted && (
                <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/10 to-transparent pointer-events-none" />
              )}

              <div className={`p-4 rounded-full flex-shrink-0 ${isUnlocked ? 'bg-cyber-purple/20 text-cyber-purple' : 'bg-slate-800 text-slate-500'}`}>
                {isCompleted ? <CheckCircle size={32} className="text-electric-blue" /> : isUnlocked ? <Unlock size={32} /> : <Lock size={32} />}
              </div>

              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl font-bold mb-2 tracking-tight">{module.title}</h3>
                <p className="text-sm text-slate-400">{module.description}</p>
              </div>

            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
