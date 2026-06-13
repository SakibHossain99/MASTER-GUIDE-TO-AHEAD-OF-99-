import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ModuleId } from '../data/curriculum';

interface LearningState {
  cognitiveXP: number;
  unlockedModules: ModuleId[];
  completedQuizzes: string[];
  addXP: (amount: number) => void;
  unlockModule: (moduleId: ModuleId) => void;
  completeQuiz: (quizId: string) => void;
  resetProgress: () => void;
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      cognitiveXP: 0,
      unlockedModules: ['phase1'],
      completedQuizzes: [],
      addXP: (amount) =>
        set((state) => ({ cognitiveXP: state.cognitiveXP + amount })),
      unlockModule: (moduleId) =>
        set((state) => ({
          unlockedModules: state.unlockedModules.includes(moduleId)
            ? state.unlockedModules
            : [...state.unlockedModules, moduleId],
        })),
      completeQuiz: (quizId) =>
        set((state) => ({
          completedQuizzes: state.completedQuizzes.includes(quizId)
            ? state.completedQuizzes
            : [...state.completedQuizzes, quizId],
        })),
      resetProgress: () =>
        set({ cognitiveXP: 0, unlockedModules: ['phase1'], completedQuizzes: [] }),
    }),
    {
      name: 'learning-storage',
    }
  )
);
