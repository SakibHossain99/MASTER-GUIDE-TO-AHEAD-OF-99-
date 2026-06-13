'use client';

import { useLearningStore } from '../store/useLearningStore';
import SkillTree from '../components/SkillTree';
import Chatbot from '../components/Chatbot';
import { BrainCircuit, Zap } from 'lucide-react';
import { curriculum } from '../data/curriculum';
import Quiz from '../components/Quiz';

export default function Home() {
  const { cognitiveXP, unlockedModules, resetProgress } = useLearningStore();

  return (
    <main className="flex flex-col flex-1 relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#020617] to-black">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyber-purple/20 rounded-xl">
              <BrainCircuit className="text-cyber-purple" size={28} />
            </div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyber-purple to-electric-blue">
              মেটা-লার্নিং প্রো
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-800 shadow-[0_0_15px_rgba(0,245,212,0.1)]">
              <Zap className="text-electric-blue" size={20} />
              <span className="font-bold text-electric-blue">{cognitiveXP}</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider ml-1">XP</span>
            </div>
            {/* For testing: Add a small reset button */}
            <button onClick={resetProgress} className="text-xs text-slate-600 hover:text-slate-400">
              রিসেট (Reset)
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 flex flex-col gap-16">

        <section className="text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            শেখার <span className="text-neon-pink">বিভ্রম</span> থেকে বেরিয়ে আসুন
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            জাস্টিন সাং-এর পদ্ধতি অনুসরণ করে সত্যিকারের মেটা-লার্নার হয়ে উঠুন। মুখস্থ করা বন্ধ করুন, বুঝতে শিখুন।
          </p>
        </section>

        <section>
          <div className="mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-2xl font-bold">মাস্টারি ট্রি (Mastery Tree)</h3>
          </div>
          <SkillTree />
        </section>

        {/* Demo Active Quizzes for Phase 1 and 2 if unlocked */}
        <section className="space-y-12">
          {curriculum.filter(m => unlockedModules.includes(m.id)).map(module => (
            module.quizzes.length > 0 && (
              <div key={`quiz-${module.id}`} className="space-y-6">
                <h3 className="text-xl font-bold border-l-4 border-electric-blue pl-4">
                  অ্যাক্টিভ লার্নিং: {module.title}
                </h3>
                {module.quizzes.map(quiz => (
                   <Quiz key={quiz.id} quiz={quiz} />
                ))}
              </div>
            )
          ))}
        </section>

      </div>

      <Chatbot />
    </main>
  );
}
