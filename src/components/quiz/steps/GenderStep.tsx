import { motion } from 'framer-motion';
import { ArrowDown, ShieldCheck } from 'lucide-react';
import { useQuiz } from '@/contexts/QuizContext';
import BrandMark from '../BrandMark';

const genders = [
  { id: 'female', label: 'Femme', symbol: '♀' },
  { id: 'male', label: 'Homme', symbol: '♂' },
  { id: 'nonbinary', label: 'Non-binaire', symbol: '⚧' },
];

const GenderStep = () => {
  const { data, updateData, nextStep } = useQuiz();

  const select = (gender: string) => {
    updateData({ gender });
    setTimeout(nextStep, 250);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[100dvh] flex-col items-center justify-center px-5 py-[max(2rem,env(safe-area-inset-top))] text-center"
    >
      <BrandMark large />
      <p className="mt-5 text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-primary">
        Astrologie · Quiromancie
      </p>
      <h1 className="mt-1 font-serif text-4xl font-semibold tracking-[0.08em] text-foreground">Astroline</h1>

      <h2 className="mt-7 max-w-sm font-serif text-[2.45rem] font-semibold leading-[0.98] tracking-[-0.025em] text-accent text-balance">
        Révélez ce que les astres disent de vous
      </h2>
      <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
        Complétez un questionnaire d’1 minute pour obtenir une prédiction personnalisée. Le résultat n’est pas garanti et peut varier d’une personne à l’autre.
      </p>

      <div className="mt-7 flex items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/60">
        <span>1 minute</span><span className="h-1 w-1 rounded-full bg-accent" /><span>14 étapes</span>
      </div>

      <p className="mb-4 mt-8 flex items-center gap-2 text-sm font-medium text-foreground/90">
        Pour commencer, choisissez votre genre
        <ArrowDown className="h-3.5 w-3.5 text-primary" />
      </p>

      <div className="grid w-full max-w-sm grid-cols-3 gap-3">
        {genders.map((gender) => {
          const selected = data.gender === gender.id;
          return (
            <motion.button
              type="button"
              key={gender.id}
              aria-label={gender.label}
              aria-pressed={selected}
              data-selected={selected}
              onClick={() => select(gender.id)}
              whileTap={{ scale: 0.97 }}
              className="choice-card flex min-h-36 flex-col items-center justify-center gap-3 rounded-3xl px-2 py-5 text-center"
            >
              <span className={`flex h-14 w-14 items-center justify-center rounded-full border transition-colors ${selected ? 'border-primary/40 bg-primary/15' : 'border-accent/15 bg-accent/10'}`}>
                <span className={`text-2xl ${selected ? 'text-primary' : 'text-accent'}`} aria-hidden="true">{gender.symbol}</span>
              </span>
              <span className="text-xs font-medium text-foreground">{gender.label}</span>
            </motion.button>
          );
        })}
      </div>

      <p className="mt-7 flex items-center gap-2 text-[0.65rem] text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" />
        Vos réponses restent dans cette session.
      </p>
    </motion.div>
  );
};

export default GenderStep;
