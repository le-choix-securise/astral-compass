import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface StepHeadingProps {
  title: ReactNode;
  description?: string;
  eyebrow?: string;
  icon?: LucideIcon;
}

const StepHeading = ({ title, description, eyebrow, icon: Icon }: StepHeadingProps) => (
  <header className="px-1 pt-5 text-center">
    {Icon && (
      <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </div>
    )}
    {eyebrow && <p className="step-kicker">{eyebrow}</p>}
    <h2 className="step-title">{title}</h2>
    {description && <p className="step-description">{description}</p>}
  </header>
);

export default StepHeading;
