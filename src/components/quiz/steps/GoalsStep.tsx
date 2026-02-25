import { useState } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';
import ContinueButton from '../ContinueButton';

const goals = [
  { id: 'family', label: 'Family harmony', emoji: '❤️' },
  { id: 'career', label: 'Career', emoji: '💼' },
  { id: 'health', label: 'Health', emoji: '🍊' },
  { id: 'marriage', label: 'Getting married', emoji: '💍' },
  { id: 'travel', label: 'Traveling the world', emoji: '🌍' },
  { id: 'education', label: 'Education', emoji: '📚' },
  { id: 'friends', label: 'Friends', emoji: '👥' },
  { id: 'children', label: 'Children', emoji: '👶' },
];

const GoalsStep = () => {
  const { data, updateData, nextStep } = useQuiz();
  const [selected, setSelected] = useState<string[]>(data.goals || []);
  const max = 3;

  const toggle = (id: string) => {
    setSelected(prev => {
      if (prev.includes(id)) return prev.filter(g => g !== id);
      if (prev.length >= max) return prev;
      return [...prev, id];
    });
  };

  const handleContinue = () => {
    updateData({ goals: selected });
    nextStep();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col min-h-[80vh] px-6 pt-8"
    >
      <h2 className="font-serif text-2xl font-bold text-accent mb-1 text-center">
        What are your goals for the future?
      </h2>
      <p className="text-muted-foreground text-center mb-6">Selected: {selected.length}/{max}</p>

      <div className="flex flex-wrap gap-3 justify-center">
        {goals.map((g) => (
          <button
            key={g.id}
            onClick={() => toggle(g.id)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all
              ${selected.includes(g.id)
                ? 'bg-secondary border-primary text-foreground'
                : 'bg-secondary/40 border-border text-foreground/70 hover:border-primary/40'
              }`}
          >
            <span>{g.emoji}</span> {g.label}
          </button>
        ))}
      </div>

      <div className="flex-1" />
      <ContinueButton disabled={selected.length === 0} onClick={handleContinue} />
    </motion.div>
  );
};

export default GoalsStep;
