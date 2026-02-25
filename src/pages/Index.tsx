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
  GenderStep,       // 0 - Landing/Gender
  BirthdayStep,     // 1
  BirthTimeStep,    // 2
  BirthPlaceStep,   // 3
  BirthChartStep,   // 4 - Loading animation
  ChartResultStep,  // 5 - Chart result with signs
  ForecastStep,     // 6 - Forecast accuracy
  RelationshipStep, // 7
  GoalsStep,        // 8
  ColorStep,        // 9
  NatureElementStep,// 10
  PalmReadingStep,  // 11
  EmailStep,        // 12
  PaywallStep,      // 13
];

const QuizContent = () => {
  const { step } = useQuiz();
  const StepComponent = steps[step];

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative">
      <QuizHeader />
      <div className="flex-1">
        <StepComponent />
      </div>
    </div>
  );
};

const Index = () => (
  <QuizProvider>
    <QuizContent />
  </QuizProvider>
);

export default Index;
