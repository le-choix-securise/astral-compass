import { useState, useEffect } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion, AnimatePresence } from 'framer-motion';

const revealItems = [
  '🧠 Your intellectual side',
  '❤️ Your approach to love',
  '💪 Your strengths',
  '🚀 Your changes',
  '🌸 Your challenges',
  '🌞 Your approach to life',
  '🦋 Your transformations',
];

const zodiacSymbols = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];

const BirthChartStep = () => {
  const { nextStep } = useQuiz();
  const [visibleItems, setVisibleItems] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleItems(prev => {
        if (prev >= revealItems.length) {
          clearInterval(interval);
          setTimeout(nextStep, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center min-h-[80vh] px-6 pt-8"
    >
      <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Mapping your birth chart...</h2>

      {/* Zodiac wheel */}
      <div className="relative w-56 h-56 mb-8">
        <div className="absolute inset-0 rounded-full glow-teal-strong" />
        <div className="absolute inset-2 rounded-full bg-card border border-border" />
        <div className="absolute inset-0 animate-spin-slow">
          {zodiacSymbols.map((s, i) => {
            const angle = (i * 30) * Math.PI / 180;
            const r = 90;
            const x = 112 + r * Math.cos(angle) - 10;
            const y = 112 + r * Math.sin(angle) - 10;
            return (
              <span
                key={i}
                className="absolute text-lg text-muted-foreground"
                style={{ left: x, top: y, width: 20, height: 20, textAlign: 'center' }}
              >
                {s}
              </span>
            );
          })}
        </div>
        {/* Center lines */}
        <svg className="absolute inset-0" viewBox="0 0 224 224">
          <line x1="60" y1="60" x2="164" y2="164" stroke="hsl(170 60% 45%)" strokeWidth="1" opacity="0.5" />
          <line x1="164" y1="60" x2="60" y2="164" stroke="hsl(0 70% 55%)" strokeWidth="1" opacity="0.5" />
          <line x1="112" y1="40" x2="112" y2="184" stroke="hsl(170 60% 45%)" strokeWidth="1" opacity="0.3" />
        </svg>
      </div>

      {/* Reveal items */}
      <div className="w-full max-w-xs space-y-2">
        <AnimatePresence>
          {revealItems.slice(0, visibleItems).map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-2 px-4 rounded-full bg-secondary/50 text-foreground/80 text-sm"
            >
              {item}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default BirthChartStep;
