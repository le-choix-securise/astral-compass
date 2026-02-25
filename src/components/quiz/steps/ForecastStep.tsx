import { useState, useEffect } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';
import ContinueButton from '../ContinueButton';

const ForecastStep = () => {
  const { nextStep } = useQuiz();
  const [percent, setPercent] = useState(0);
  const target = 34;

  useEffect(() => {
    const duration = 2000;
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      setPercent(Math.round(progress * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, []);

  const circumference = 2 * Math.PI * 80;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center min-h-[80vh] px-6 pt-8"
    >
      <h2 className="font-serif text-2xl font-bold text-accent mb-8">Forecast accuracy</h2>

      {/* Circular gauge */}
      <div className="relative w-52 h-52 mb-8">
        <div className="absolute inset-0 rounded-full glow-teal-strong" />
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="80" fill="none" stroke="hsl(192 25% 10%)" strokeWidth="12" />
          <circle
            cx="100" cy="100" r="80" fill="none"
            stroke="hsl(170 60% 45%)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-100"
          />
        </svg>
        {/* Sphere gradient fill effect */}
        <div className="absolute inset-8 rounded-full overflow-hidden bg-card">
          <div
            className="absolute bottom-0 left-0 right-0 transition-all duration-100"
            style={{
              height: `${percent}%`,
              background: 'linear-gradient(to top, hsl(170 80% 50% / 0.4), hsl(200 60% 40% / 0.2))',
            }}
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-bold text-foreground">{percent}%</span>
        </div>
      </div>

      {/* Message bubble */}
      <div className="bg-card border border-border rounded-2xl px-6 py-4 text-center max-w-xs">
        <p className="text-foreground text-sm">
          The cosmic energy is building up! Share a bit more to reveal what's driving you
        </p>
      </div>

      <div className="flex-1" />
      <ContinueButton onClick={nextStep} />
    </motion.div>
  );
};

export default ForecastStep;
