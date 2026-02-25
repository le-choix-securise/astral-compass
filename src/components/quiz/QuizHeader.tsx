import { ArrowLeft } from 'lucide-react';
import { useQuiz } from '@/contexts/QuizContext';

const QuizHeader = () => {
  const { step, totalSteps, prevStep } = useQuiz();
  const progress = ((step + 1) / totalSteps) * 100;

  if (step === 0) return null;

  return (
    <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-md px-4 pt-4 pb-2">
      <div className="flex items-center justify-between mb-3">
        <button onClick={prevStep} className="text-foreground/70 hover:text-foreground transition-colors">
          <ArrowLeft size={22} />
        </button>
        <h1 className="font-serif text-lg font-semibold tracking-wide">Astroline</h1>
        <span className="text-sm text-muted-foreground">{step + 1}/{totalSteps}</span>
      </div>
      <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default QuizHeader;
