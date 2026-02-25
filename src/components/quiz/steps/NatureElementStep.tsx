import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';

const elements = [
  { id: 'fire', label: 'Fire', emoji: '🔥' },
  { id: 'water', label: 'Water', emoji: '💧' },
  { id: 'earth', label: 'Earth', emoji: '🌍' },
  { id: 'air', label: 'Air', emoji: '💨' },
];

const NatureElementStep = () => {
  const { updateData, nextStep } = useQuiz();

  const select = (id: string) => {
    updateData({ favoriteColor: id }); // reusing field for simplicity
    setTimeout(nextStep, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col min-h-[80vh] px-6 pt-8"
    >
      <h2 className="font-serif text-2xl font-bold text-accent mb-2 text-center">
        Which element of nature speaks to you?
      </h2>
      <p className="text-muted-foreground text-sm text-center mb-8">
        Your element reveals deep aspects of your personality
      </p>

      <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
        {elements.map((el, i) => (
          <motion.button
            key={el.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => select(el.id)}
            className="flex flex-col items-center gap-3 py-8 rounded-xl bg-secondary/50 border border-border
              hover:border-primary/50 hover:bg-secondary transition-all"
          >
            <span className="text-4xl">{el.emoji}</span>
            <span className="text-foreground font-medium">{el.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default NatureElementStep;
