import { MoonStar, Sparkles } from 'lucide-react';

interface BrandMarkProps {
  large?: boolean;
}

const BrandMark = ({ large = false }: BrandMarkProps) => {
  if (!large) {
    return (
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-accent/5">
        <MoonStar className="h-4 w-4 text-accent" strokeWidth={1.5} />
      </span>
    );
  }

  return (
    <div className="relative mx-auto flex h-32 w-32 items-center justify-center" aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-accent/20" />
      <div className="absolute inset-3 rounded-full border border-dashed border-primary/25 animate-spin-slow" />
      <div className="absolute inset-6 rounded-full border border-accent/15 bg-accent/5 glow-teal" />
      <MoonStar className="relative h-11 w-11 text-accent" strokeWidth={1.15} />
      <Sparkles className="absolute right-1 top-5 h-4 w-4 text-primary" strokeWidth={1.5} />
      <span className="absolute bottom-2 left-2 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_hsl(var(--accent))]" />
    </div>
  );
};

export default BrandMark;
