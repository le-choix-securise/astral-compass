import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { QuizProvider, useQuiz } from '@/contexts/QuizContext';
import QuizHeader from '@/components/quiz/QuizHeader';
import GenderStep from '@/components/quiz/steps/GenderStep';
import BirthdayStep from '@/components/quiz/steps/BirthdayStep';
import BirthTimeStep from '@/components/quiz/steps/BirthTimeStep';
import BirthPlaceStep from '@/components/quiz/steps/BirthPlaceStep';
import BirthChartStep from '@/components/quiz/steps/BirthChartStep';
import ChartResultStep from '@/components/quiz/steps/ChartResultStep';
import ForecastStep from '@/components/quiz/steps/ForecastStep';
import RelationshipStep from '@/components/quiz/steps/RelationshipStep';
import GoalsStep from '@/components/quiz/steps/GoalsStep';
import ColorStep from '@/components/quiz/steps/ColorStep';
import NatureElementStep from '@/components/quiz/steps/NatureElementStep';
import PalmReadingStep from '@/components/quiz/steps/PalmReadingStep';
import EmailStep from '@/components/quiz/steps/EmailStep';
import PaywallStep from '@/components/quiz/steps/PaywallStep';

const steps = [
  GenderStep,
  BirthdayStep,
  BirthTimeStep,
  BirthPlaceStep,
  BirthChartStep,
  ChartResultStep,
  ForecastStep,
  RelationshipStep,
  GoalsStep,
  ColorStep,
  NatureElementStep,
  PalmReadingStep,
  EmailStep,
  PaywallStep,
];

const QuizContent = () => {
  const { step } = useQuiz();
  const StepComponent = steps[step];

  return (
    <div className="quiz-shell mx-auto flex w-full max-w-md flex-col overflow-x-hidden">
      <QuizHeader />
      <main className="relative z-10 flex flex-1 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            data-testid="quiz-step"
            className="flex flex-1 flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <StepComponent />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

const Index = () => (
  <MotionConfig reducedMotion="user">
    <QuizProvider>
      <QuizContent />
    </QuizProvider>
  </MotionConfig>
);

export default Index;
