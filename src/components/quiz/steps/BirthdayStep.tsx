import { useState, useRef, useEffect } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';
import ContinueButton from '../ContinueButton';

const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const days = Array.from({ length: 31 }, (_, i) => i + 1);
const years = Array.from({ length: 80 }, (_, i) => 2010 - i);

const ITEM_H = 44;

const ScrollPicker = ({ items, selected, onSelect, width = 'w-28' }: {
  items: (string | number)[];
  selected: string | number;
  onSelect: (v: string | number) => void;
  width?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const idx = items.indexOf(selected);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = idx * ITEM_H;
    }
  }, []);

  const handleScroll = () => {
    if (!ref.current) return;
    const i = Math.round(ref.current.scrollTop / ITEM_H);
    if (items[i] !== undefined && items[i] !== selected) {
      onSelect(items[i]);
    }
  };

  return (
    <div className={`relative h-[${ITEM_H * 3}px] overflow-hidden ${width}`}>
      <div className="absolute inset-x-0 top-0 h-[44px] bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-[44px] bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 top-[44px] h-[44px] border-t border-b border-border z-10 pointer-events-none" />
      <div
        ref={ref}
        onScroll={handleScroll}
        className="h-full overflow-y-auto no-scrollbar snap-y snap-mandatory"
        style={{ scrollSnapType: 'y mandatory' }}
      >
        <div style={{ height: ITEM_H }} />
        {items.map((item, i) => (
          <div
            key={i}
            className={`h-[44px] flex items-center justify-center snap-center text-base transition-colors cursor-pointer
              ${item === selected ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}
            onClick={() => {
              onSelect(item);
              if (ref.current) ref.current.scrollTo({ top: i * ITEM_H, behavior: 'smooth' });
            }}
          >
            {item}
          </div>
        ))}
        <div style={{ height: ITEM_H }} />
      </div>
    </div>
  );
};

const BirthdayStep = () => {
  const { data, updateData, nextStep } = useQuiz();
  const [month, setMonth] = useState(data.birthMonth || 'January');
  const [day, setDay] = useState(data.birthDay || 1);
  const [year, setYear] = useState(data.birthYear || 2001);

  const handleContinue = () => {
    updateData({ birthMonth: month as string, birthDay: day as number, birthYear: year as number });
    nextStep();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col min-h-[80vh]"
    >
      <div className="px-6 pt-8 text-center">
        <h2 className="font-serif text-2xl font-bold text-accent mb-2">When's your birthday?</h2>
        <p className="text-muted-foreground text-sm max-w-xs mx-auto">
          It's also important to know your date of birth for making complete and accurate predictions
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="flex gap-2 items-center">
          <div className="text-center">
            <span className="text-xs text-muted-foreground mb-1 block">Month</span>
            <ScrollPicker items={months} selected={month} onSelect={(v) => setMonth(v as string)} width="w-28" />
          </div>
          <div className="text-center">
            <span className="text-xs text-muted-foreground mb-1 block">Day</span>
            <ScrollPicker items={days} selected={day} onSelect={(v) => setDay(v as number)} width="w-16" />
          </div>
          <div className="text-center">
            <span className="text-xs text-muted-foreground mb-1 block">Year</span>
            <ScrollPicker items={years} selected={year} onSelect={(v) => setYear(v as number)} width="w-20" />
          </div>
        </div>
      </div>

      <ContinueButton onClick={handleContinue} />
    </motion.div>
  );
};

export default BirthdayStep;
