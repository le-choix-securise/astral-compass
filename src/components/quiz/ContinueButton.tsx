import { ArrowRight } from 'lucide-react';
import { useQuiz } from '@/contexts/QuizContext';

interface ContinueButtonProps {
  disabled?: boolean;
  onClick?: () => void;
  label?: string;
}

const ContinueButton = ({ disabled = false, onClick, label = 'Continuer' }: ContinueButtonProps) => {
  const { nextStep } = useQuiz();

  return (
    <div className="sticky bottom-0 z-30 mt-auto bg-gradient-to-t from-background via-background/95 to-transparent px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-8">
      <button
        type="button"
        disabled={disabled}
        onClick={onClick || nextStep}
        className="group flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground shadow-[0_12px_35px_hsl(var(--primary)/0.18)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
      >
        <span>{label}</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>
    </div>
  );
};

export default ContinueButton;
