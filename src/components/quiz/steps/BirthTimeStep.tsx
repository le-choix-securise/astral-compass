import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Clock3 } from 'lucide-react';
import { useQuiz } from '@/contexts/QuizContext';
import ContinueButton from '../ContinueButton';
import StepHeading from '../StepHeading';

const hours = Array.from({ length: 12 }, (_, i) => i + 1);
const minutes = Array.from({ length: 60 }, (_, i) => i);
const periods = ['AM', 'PM'];

interface TimeSelectProps {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  children: React.ReactNode;
}

const TimeSelect = ({ label, value, onChange, children }: TimeSelectProps) => (
  <label className="flex flex-col gap-2 text-center">
    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
    <span className="relative block">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-16 w-full appearance-none rounded-2xl border border-border/80 bg-secondary/45 px-5 py-4 text-center font-serif text-2xl font-semibold text-foreground focus:border-primary/60 focus:outline-none"
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 text-muted-foreground" />
    </span>
  </label>
);

const BirthTimeStep = () => {
  const { data, updateData, nextStep } = useQuiz();
  const [hour, setHour] = useState(data.birthHour ?? 12);
  const [minute, setMinute] = useState(data.birthMinute ?? 0);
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
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex min-h-[calc(100dvh-88px)] flex-col px-5"
    >
      <StepHeading
        icon={Clock3}
        eyebrow="L’INSTANT EXACT"
        title="Connaissez-vous votre heure de naissance ?"
        description="Elle nous aide à situer les planètes dans le ciel au moment précis où vous êtes né(e)."
      />

      <div className="mt-10 grid grid-cols-3 gap-3">
        <TimeSelect label="Heure" value={hour} onChange={(value) => setHour(Number(value))}>
          {hours.map((value) => <option key={value} value={value} className="bg-card">{value}</option>)}
        </TimeSelect>
        <TimeSelect label="Minute" value={minute} onChange={(value) => setMinute(Number(value))}>
          {minutes.map((value) => (
            <option key={value} value={value} className="bg-card">{String(value).padStart(2, '0')}</option>
          ))}
        </TimeSelect>
        <TimeSelect label="Période" value={period} onChange={setPeriod}>
          {periods.map((value) => <option key={value} value={value} className="bg-card">{value}</option>)}
        </TimeSelect>
      </div>

      <p className="mt-5 text-center text-xs text-muted-foreground">Heure locale de votre lieu de naissance</p>

      <button
        type="button"
        onClick={handleDontRemember}
        className="mx-auto mt-8 rounded-full border border-border/70 bg-secondary/25 px-5 py-3 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-primary/10"
      >
        Je ne m’en souviens pas
      </button>

      <ContinueButton onClick={handleContinue} />
    </motion.div>
  );
};

export default BirthTimeStep;
