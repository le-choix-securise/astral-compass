import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';

const genders = [
  { id: 'female', label: 'Female', symbol: '♀' },
  { id: 'male', label: 'Male', symbol: '♂' },
  { id: 'nonbinary', label: 'Non-binary', symbol: '⚧' },
];

const GenderStep = () => {
  const { data, updateData, nextStep } = useQuiz();

  const select = (g: string) => {
    updateData({ gender: g });
    setTimeout(nextStep, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center px-6 pt-8 pb-4 min-h-[80vh]"
    >
      <div className="w-16 h-16 mb-4 rounded-full border-2 border-accent/30 flex items-center justify-center">
        <span className="text-2xl text-accent">✦</span>
      </div>
      <h1 className="font-serif text-2xl font-semibold tracking-wide mb-1">Astroline</h1>

      <h2 className="font-serif text-2xl font-bold text-accent mt-6 mb-2 text-center leading-tight">
        Personalized astrology report<br />with powerful predictions
      </h2>
      <p className="text-muted-foreground text-sm text-center mb-8 max-w-xs">
        Complete a 1-minute quiz to get a personalized prediction. The result is not guaranteed and may vary from case to case.
      </p>

      <p className="text-foreground/80 text-base mb-6">Select your gender to start</p>

      <div className="flex gap-4 w-full max-w-xs justify-center">
        {genders.map(g => (
          <button
            key={g.id}
            onClick={() => select(g.id)}
            className={`flex-1 flex flex-col items-center gap-3 py-6 rounded-xl border transition-all duration-200
              ${data.gender === g.id
                ? 'bg-secondary border-primary glow-teal'
                : 'bg-secondary/50 border-border hover:border-primary/50'
              }`}
          >
            <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
              <span className="text-2xl text-accent">{g.symbol}</span>
            </div>
            <span className="text-sm font-medium text-foreground">{g.label}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default GenderStep;
