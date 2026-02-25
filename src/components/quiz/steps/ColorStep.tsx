import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';

const colors = [
  { id: 'red', label: 'Red', color: 'hsl(0 70% 60%)' },
  { id: 'yellow', label: 'Yellow', color: 'hsl(45 80% 60%)' },
  { id: 'blue', label: 'Blue', color: 'hsl(210 80% 55%)' },
  { id: 'orange', label: 'Orange', color: 'hsl(25 80% 55%)' },
  { id: 'green', label: 'Green', color: 'hsl(160 70% 50%)' },
  { id: 'purple', label: 'Purple', color: 'hsl(270 60% 55%)' },
];

const ColorStep = () => {
  const { data, updateData, nextStep } = useQuiz();

  const select = (id: string) => {
    updateData({ favoriteColor: id });
    setTimeout(nextStep, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col min-h-[80vh] px-6 pt-8"
    >
      <h2 className="font-serif text-2xl font-bold text-accent mb-2 text-center">
        Which of the following colors do you prefer?
      </h2>
      <p className="text-muted-foreground text-sm text-center mb-6">
        The color is important for better personalization
      </p>

      <div className="space-y-3">
        {colors.map((c, i) => (
          <motion.button
            key={c.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => select(c.id)}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border transition-all
              ${data.favoriteColor === c.id
                ? 'bg-secondary border-primary'
                : 'bg-secondary/50 border-border hover:border-primary/40'
              }`}
          >
            <div className="w-10 h-10 rounded-full" style={{ backgroundColor: c.color }} />
            <span className="text-foreground font-medium">{c.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default ColorStep;
