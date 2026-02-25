import { useQuiz } from '@/contexts/QuizContext';

interface ContinueButtonProps {
  disabled?: boolean;
  onClick?: () => void;
  label?: string;
}

const ContinueButton = ({ disabled = false, onClick, label = 'Continue' }: ContinueButtonProps) => {
  const { nextStep } = useQuiz();

  return (
    <div className="sticky bottom-0 p-4 pb-6 bg-gradient-to-t from-background via-background to-transparent">
      <button
        disabled={disabled}
        onClick={onClick || nextStep}
        className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg
          transition-all duration-200 hover:brightness-110 active:scale-[0.98]
          disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {label}
      </button>
    </div>
  );
};

export default ContinueButton;
