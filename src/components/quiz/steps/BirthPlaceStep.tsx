import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Check, LoaderCircle, MapPin, Navigation, Search } from 'lucide-react';
import { useQuiz } from '@/contexts/QuizContext';
import ContinueButton from '../ContinueButton';
import StepHeading from '../StepHeading';

const suggestions = [
  'Paris, Île-de-France, France',
  'Lyon, Auvergne-Rhône-Alpes, France',
  'Montréal, Québec, Canada',
  'Bruxelles, Bruxelles-Capitale, Belgique',
  'Genève, Genève, Suisse',
  'São Paulo, São Paulo, Brésil',
];

interface IpLocationResponse {
  success: boolean;
  city?: string;
  region?: string;
  country?: string;
}

const getLocationByIp = async (signal: AbortSignal) => {
  const response = await fetch('https://ipwho.is/', { signal });
  if (!response.ok) throw new Error('La localisation est momentanément indisponible.');

  const location: IpLocationResponse = await response.json();
  if (!location.success || !location.city) throw new Error('Aucune ville n’a été détectée.');

  return [location.city, location.region, location.country]
    .filter((part, index, parts) => Boolean(part) && parts.indexOf(part) === index)
    .join(', ');
};

const BirthPlaceStep = () => {
  const { data, updateData, nextStep } = useQuiz();
  const [search, setSearch] = useState(data.birthPlace || '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const hasUserEdited = useRef(Boolean(data.birthPlace));
  const hasAppliedLocation = useRef(false);

  const { data: detectedPlace, isLoading, isError } = useQuery({
    queryKey: ['birth-place-by-ip'],
    queryFn: ({ signal }) => getLocationByIp(signal),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (!detectedPlace || hasUserEdited.current || hasAppliedLocation.current) return;
    hasAppliedLocation.current = true;
    setSearch(detectedPlace);
    updateData({ birthPlace: detectedPlace });
  }, [detectedPlace, updateData]);

  const filtered = suggestions.filter((suggestion) =>
    suggestion.toLocaleLowerCase('fr').includes(search.toLocaleLowerCase('fr')),
  );
  const isAutoFilled = Boolean(detectedPlace && search === detectedPlace && !hasUserEdited.current);

  const updateSearch = (value: string) => {
    hasUserEdited.current = true;
    setSearch(value);
    setShowSuggestions(true);
    updateData({ birthPlace: value });
  };

  const selectPlace = (place: string) => {
    hasUserEdited.current = true;
    setSearch(place);
    setShowSuggestions(false);
    updateData({ birthPlace: place });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex min-h-[calc(100dvh-88px)] flex-col px-5"
    >
      <StepHeading
        icon={MapPin}
        eyebrow="VOTRE POINT D’ANCRAGE"
        title="Quel est votre lieu de naissance ?"
        description="Le lieu révèle la position du ciel à votre arrivée et affine vos traits de personnalité."
      />

      <div className="relative mt-9">
        <label htmlFor="birth-place" className="mb-2 block text-xs font-medium text-foreground/80">
          Ville de naissance
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="birth-place"
            type="text"
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Recherchez votre ville…"
            autoComplete="address-level2"
            className="glass-panel min-h-14 w-full rounded-2xl py-4 pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none"
          />
          {isAutoFilled && <Check className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />}
        </div>

        <div className="mt-3 min-h-9" aria-live="polite">
          {isLoading && !search && (
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <LoaderCircle className="h-3.5 w-3.5 animate-spin text-primary" />
              Localisation approximative en cours…
            </p>
          )}
          {isAutoFilled && (
            <p className="flex items-start gap-2 text-xs leading-relaxed text-primary">
              <Navigation className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Ville détectée d’après votre adresse IP. Vous pouvez la modifier.
            </p>
          )}
          {isError && !search && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Détection indisponible. Saisissez simplement votre ville manuellement.
            </p>
          )}
        </div>

        {showSuggestions && search.length > 0 && (
          <div className="glass-panel absolute left-0 right-0 top-[5.5rem] z-30 mt-1 overflow-hidden rounded-2xl shadow-2xl">
            {filtered.length > 0 ? filtered.map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                onClick={() => selectPlace(suggestion)}
                className="flex w-full items-center gap-3 border-b border-border/70 px-4 py-3.5 text-left text-xs text-foreground transition-colors last:border-0 hover:bg-secondary"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                {suggestion}
              </button>
            )) : (
              <p className="px-4 py-4 text-xs leading-relaxed text-muted-foreground">
                Aucune suggestion. Vous pouvez continuer avec le lieu saisi.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 rounded-2xl border border-border/60 bg-secondary/25 p-4">
        <p className="text-xs leading-relaxed text-muted-foreground">
          La détection par IP donne une approximation géographique, pas une adresse exacte.
        </p>
      </div>

      <ContinueButton
        disabled={!search.trim()}
        onClick={() => {
          updateData({ birthPlace: search.trim() });
          nextStep();
        }}
      />
    </motion.div>
  );
};

export default BirthPlaceStep;
