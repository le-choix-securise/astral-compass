import { useState } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';
import ContinueButton from '../ContinueButton';

const hours = Array.from({ length: 12 }, (_, i) => i + 1);
const minutes = Array.from({ length: 60 }, (_, i) => i);
const periods = ['AM', 'PM'];

const BirthTimeStep = () => {
  const { data, updateData, nextStep } = useQuiz();
  const [hour, setHour] = useState(data.birthHour || 12);
  const [minute, setMinute] = useState(data.birthMinute || 0);
  const [period, setPeriod] = useState(data.birthPeriod || 'AM');

  const handleContinue = () => {
    updateData({ birthHour: hour, birthMinute: minute, birthPeriod: period, rememberTime: true });
    nextStep();
  };

  const handleDontRemember = () => {
    updateData({ rememberTime: false });
    nextStep();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col min-h-[80vh]"
    >
      <div className="px-6 pt-8 text-center">
        <h2 className="font-serif text-2xl font-bold text-accent mb-2">Do you know your birth time?</h2>
        <p className="text-muted-foreground text-sm max-w-xs mx-auto">
          This helps us find out where planets were placed in the sky at the moment of your birth
        </p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="flex gap-6 items-center">
          <div className="flex flex-col items-center">
            <select
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
              className="bg-transparent text-foreground text-3xl font-semibold text-center appearance-none cursor-pointer focus:outline-none"
            >
              {hours.map(h => <option key={h} value={h} className="bg-card">{h}</option>)}
            </select>
          </div>
          <div className="flex flex-col items-center">
            <select
              value={minute}
              onChange={(e) => setMinute(Number(e.target.value))}
              className="bg-transparent text-foreground text-3xl font-semibold text-center appearance-none cursor-pointer focus:outline-none"
            >
              {minutes.map(m => (
                <option key={m} value={m} className="bg-card">{String(m).padStart(2, '0')}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col items-center">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="bg-transparent text-foreground text-3xl font-semibold text-center appearance-none cursor-pointer focus:outline-none"
            >
              {periods.map(p => <option key={p} value={p} className="bg-card">{p}</option>)}
            </select>
          </div>
        </div>

        <button onClick={handleDontRemember} className="text-primary text-sm underline underline-offset-4">
          I don't remember
        </button>
      </div>

      <ContinueButton onClick={handleContinue} />
    </motion.div>
  );
};

export default BirthTimeStep;
