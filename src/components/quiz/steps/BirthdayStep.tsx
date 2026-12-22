import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { useQuiz } from '@/contexts/QuizContext';
import { clampBirthDay, getDaysInBirthMonth } from '@/lib/birth-date';
import ContinueButton from '../ContinueButton';
import StepHeading from '../StepHeading';

const months = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];
const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);

const ITEM_HEIGHT = 48;
const VISIBLE_ITEMS = 5;
const PADDING = ITEM_HEIGHT * Math.floor(VISIBLE_ITEMS / 2);

type PickerItem = string | number;

interface ScrollPickerProps {
  items: PickerItem[];
  selected: PickerItem;
  onSelect: (value: PickerItem) => void;
  label: string;
  width: string;
}

const ScrollPicker = ({ items, selected, onSelect, label, width }: ScrollPickerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(false);
  const id = useId();
  const selectedIndex = Math.max(0, items.indexOf(selected));

  useEffect(() => {
    const index = items.indexOf(selected);
    if (index < 0 || !containerRef.current) return;

    containerRef.current.scrollTo({
      top: index * ITEM_HEIGHT,
      behavior: mounted.current ? 'smooth' : 'auto',
    });
    mounted.current = true;
  }, [items, selected]);

  useEffect(() => () => {
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
  }, []);

  const handleScroll = () => {
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      if (!containerRef.current) return;
      const index = Math.max(
        0,
        Math.min(items.length - 1, Math.round(containerRef.current.scrollTop / ITEM_HEIGHT)),
      );
      if (items[index] !== undefined && items[index] !== selected) onSelect(items[index]);
    }, 70);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    let nextIndex = selectedIndex;
    if (event.key === 'ArrowDown') nextIndex = Math.min(items.length - 1, selectedIndex + 1);
    else if (event.key === 'ArrowUp') nextIndex = Math.max(0, selectedIndex - 1);
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;
    else return;

    event.preventDefault();
    onSelect(items[nextIndex]);
  };

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-border/70 bg-secondary/25 ${width}`}>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-card via-card/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-card via-card/80 to-transparent" />
      <div
        className="pointer-events-none absolute inset-x-2 top-24 z-10 h-12 rounded-xl border border-primary/30 bg-primary/10"
        aria-hidden="true"
      />
      <div
        ref={containerRef}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`${id}-${selectedIndex}`}
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        className="no-scrollbar relative h-60 snap-y snap-mandatory overflow-y-auto overscroll-contain"
        style={{ scrollSnapType: 'y mandatory' }}
      >
        <div style={{ height: PADDING }} />
        {items.map((item, index) => {
          const isSelected = item === selected;
          return (
            <div
              id={`${id}-${index}`}
              key={item}
              role="option"
              aria-selected={isSelected}
              onClick={() => onSelect(item)}
              className={`flex h-12 cursor-pointer snap-center items-center justify-center text-base transition-colors ${
                isSelected ? 'font-semibold text-foreground' : 'font-normal text-muted-foreground/65'
              }`}
            >
              {typeof item === 'number' && label === 'Jour' ? String(item).padStart(2, '0') : item}
            </div>
          );
        })}
        <div style={{ height: PADDING }} />
      </div>
    </div>
  );
};

const BirthdayStep = () => {
  const { data, updateData, nextStep } = useQuiz();
  const initialMonth = months.includes(data.birthMonth || '') ? data.birthMonth! : 'Janvier';
  const [month, setMonth] = useState(initialMonth);
  const [day, setDay] = useState(data.birthDay ?? 15);
  const [year, setYear] = useState(data.birthYear ?? 1995);
  const monthIndex = months.indexOf(month);
  const dayCount = getDaysInBirthMonth(monthIndex, year);
  const validDay = clampBirthDay(day, monthIndex, year);
  const days = useMemo(() => Array.from({ length: dayCount }, (_, i) => i + 1), [dayCount]);

  useEffect(() => {
    if (day !== validDay) setDay(validDay);
  }, [day, validDay]);

  const formattedDate = new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, monthIndex, validDay));

  const handleContinue = () => {
    updateData({ birthMonth: month, birthDay: validDay, birthYear: year });
    nextStep();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex min-h-[calc(100dvh-88px)] flex-col px-5 pb-0"
    >
      <StepHeading
        icon={CalendarDays}
        eyebrow="VOTRE ORIGINE COSMIQUE"
        title="Quelle est votre date de naissance ?"
        description="Chaque détail nous aide à dessiner un thème astral plus personnel et plus précis."
      />

      <div className="mt-8 flex justify-center gap-2.5">
        <div className="text-center">
          <span className="mb-2 block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Mois</span>
          <ScrollPicker items={months} selected={month} onSelect={(value) => setMonth(value as string)} label="Mois" width="w-36" />
        </div>
        <div className="text-center">
          <span className="mb-2 block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Jour</span>
          <ScrollPicker items={days} selected={validDay} onSelect={(value) => setDay(value as number)} label="Jour" width="w-[4.5rem]" />
        </div>
        <div className="text-center">
          <span className="mb-2 block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Année</span>
          <ScrollPicker items={years} selected={year} onSelect={(value) => setYear(value as number)} label="Année" width="w-24" />
        </div>
      </div>

      <p className="mx-auto mt-5 rounded-full border border-accent/15 bg-accent/5 px-4 py-2 text-center text-xs capitalize text-accent">
        {formattedDate}
      </p>

      <ContinueButton onClick={handleContinue} />
    </motion.div>
  );
};

export default BirthdayStep;
