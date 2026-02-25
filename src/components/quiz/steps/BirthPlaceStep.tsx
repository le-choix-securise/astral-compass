import { useState } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';
import ContinueButton from '../ContinueButton';

const suggestions = [
  'New York, NY, USA',
  'São Paulo, Brazil',
  'London, United Kingdom',
  'Cruzeiro, Federal District, Brazil',
  'Los Angeles, CA, USA',
  'Tokyo, Japan',
  'Paris, France',
];

const BirthPlaceStep = () => {
  const { data, updateData, nextStep } = useQuiz();
  const [search, setSearch] = useState(data.birthPlace || '');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = suggestions.filter(s => s.toLowerCase().includes(search.toLowerCase()));

  const selectPlace = (place: string) => {
    setSearch(place);
    setShowSuggestions(false);
    updateData({ birthPlace: place });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col min-h-[80vh]"
    >
      <div className="px-6 pt-8 text-center">
        <h2 className="font-serif text-2xl font-bold text-accent mb-2">Where were you born?</h2>
        <p className="text-muted-foreground text-sm max-w-xs mx-auto">
          The place is important to explore your core personality traits, needs, and desires
        </p>
      </div>

      <div className="px-6 mt-8">
        <input
          type="text"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setShowSuggestions(true); }}
          onFocus={() => setShowSuggestions(true)}
          placeholder="Search your birth city..."
          className="w-full px-4 py-4 rounded-xl bg-secondary border border-primary/30 text-foreground
            placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        {showSuggestions && search.length > 0 && (
          <div className="mt-2 rounded-xl bg-card border border-border overflow-hidden">
            {filtered.map((s, i) => (
              <button
                key={i}
                onClick={() => selectPlace(s)}
                className="w-full text-left px-4 py-3 text-sm text-foreground hover:bg-secondary transition-colors border-b border-border last:border-0"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1" />
      <ContinueButton disabled={!search} onClick={() => { updateData({ birthPlace: search }); nextStep(); }} />
    </motion.div>
  );
};

export default BirthPlaceStep;
