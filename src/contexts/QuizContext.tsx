import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface QuizData {
  gender: string;
  birthMonth: string;
  birthDay: number;
  birthYear: number;
  birthHour: number;
  birthMinute: number;
  birthPeriod: string;
  rememberTime: boolean;
  birthPlace: string;
  relationship: string;
  goals: string[];
  favoriteColor: string;
  email: string;
  plan: string;
}

interface QuizContextType {
  step: number;
  totalSteps: number;
  data: Partial<QuizData>;
  setStep: (s: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateData: (d: Partial<QuizData>) => void;
}

const QuizContext = createContext<QuizContextType | null>(null);

export const useQuiz = () => {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error('useQuiz must be inside QuizProvider');
  return ctx;
};

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<QuizData>>({});
  const totalSteps = 14;

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps - 1));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));
  const updateData = (d: Partial<QuizData>) => setData(prev => ({ ...prev, ...d }));

  return (
    <QuizContext.Provider value={{ step, totalSteps, data, setStep, nextStep, prevStep, updateData }}>
      {children}
    </QuizContext.Provider>
  );
};
