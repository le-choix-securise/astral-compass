import { ArrowLeft } from 'lucide-react';
import { useQuiz } from '@/contexts/QuizContext';
import BrandMark from './BrandMark';

const QuizHeader = () => {
  const { step, totalSteps, prevStep } = useQuiz();
  const progress = ((step + 1) / totalSteps) * 100;

  if (step === 0) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/85 px-5 pb-3 pt-[max(0.9rem,env(safe-area-inset-top))] backdrop-blur-xl">
      <div className="mb-3 grid grid-cols-[2.5rem_1fr_2.5rem] items-center">
        <button
          type="button"
          onClick={prevStep}
          aria-label="Retour à l’étape précédente"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-secondary/35 text-foreground/75 transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center justify-center gap-2">
          <BrandMark />
          <span className="font-serif text-xl font-semibold tracking-wide text-foreground">Astroline</span>
        </div>
        <span className="text-right text-[0.65rem] font-medium tabular-nums tracking-wider text-muted-foreground">
          {String(step + 1).padStart(2, '0')}/{totalSteps}
        </span>
      </div>
      <div
        className="h-[3px] w-full overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-label="Progression du questionnaire"
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-valuenow={step + 1}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-accent transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
};

export default QuizHeader;
