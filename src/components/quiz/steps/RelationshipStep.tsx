import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';

const options = [
  { id: 'relationship', label: 'In a relationship', emoji: '💕' },
  { id: 'broke-up', label: 'Just broke up', emoji: '💔' },
  { id: 'engaged', label: 'Engaged', emoji: '🥰' },
  { id: 'married', label: 'Married', emoji: '💍' },
  { id: 'soulmate', label: 'Looking for a soulmate', emoji: '💫' },
  { id: 'single', label: 'Single', emoji: '😌' },
];

const RelationshipStep = () => {
  const { data, updateData, nextStep } = useQuiz();

  const select = (id: string) => {
    updateData({ relationship: id });
    setTimeout(nextStep, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col min-h-[80vh] px-6 pt-8"
    >
      <h2 className="font-serif text-2xl font-bold text-accent mb-2 text-center">
        To get started, tell us about your current relationship status
      </h2>

      <div className="mt-6 space-y-3">
        {options.map((opt, i) => (
          <motion.button
            key={opt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => select(opt.id)}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border transition-all
              ${data.relationship === opt.id
                ? 'bg-secondary border-primary'
                : 'bg-secondary/50 border-border hover:border-primary/40'
              }`}
          >
            <span className="text-2xl">{opt.emoji}</span>
            <span className="text-foreground font-medium">{opt.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default RelationshipStep;
