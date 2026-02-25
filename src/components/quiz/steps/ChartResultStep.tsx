import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';
import ContinueButton from '../ContinueButton';

const zodiacSymbols = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];

const signs = [
  { name: 'Aquarius', type: 'Moon Sign', symbol: '♒' },
  { name: 'Pisces', type: 'Sun Sign', symbol: '♓' },
  { name: 'Sagittarius', type: 'Ascendant', symbol: '♐' },
];

const ChartResultStep = () => {
  const { nextStep } = useQuiz();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center min-h-[80vh] px-6 pt-6"
    >
      {/* Speech bubble */}
      <div className="bg-card border border-border rounded-2xl px-6 py-4 mb-4 text-center max-w-xs">
        <p className="text-foreground">
          Your chart shows a <span className="text-primary font-semibold">rare spark</span> — let's discover your best match
        </p>
      </div>

      {/* Chart */}
      <div className="relative w-52 h-52 mb-8">
        <div className="absolute inset-0 rounded-full glow-teal-strong" />
        <div className="absolute inset-2 rounded-full bg-card border border-border" />
        <div className="absolute inset-0">
          {zodiacSymbols.map((s, i) => {
            const angle = (i * 30 - 90) * Math.PI / 180;
            const r = 85;
            const x = 104 + r * Math.cos(angle) - 8;
            const y = 104 + r * Math.sin(angle) - 8;
            return (
              <span key={i} className="absolute text-sm text-muted-foreground" style={{ left: x, top: y }}>
                {s}
              </span>
            );
          })}
        </div>
        <svg className="absolute inset-0" viewBox="0 0 208 208">
          <line x1="50" y1="50" x2="158" y2="158" stroke="hsl(170 60% 45%)" strokeWidth="1" opacity="0.5" />
          <line x1="158" y1="50" x2="50" y2="158" stroke="hsl(0 70% 55%)" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>

      {/* Signs */}
      <div className="flex justify-center gap-8 mb-4">
        {signs.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="text-center"
          >
            <span className="text-2xl text-primary block mb-1">{s.symbol}</span>
            <p className="text-foreground text-sm font-semibold">{s.name}</p>
            <p className="text-muted-foreground text-xs">{s.type}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex-1" />
      <ContinueButton onClick={nextStep} />
    </motion.div>
  );
};

export default ChartResultStep;
