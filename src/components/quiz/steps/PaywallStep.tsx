import { useState } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';
import { Shield, Star, Lock } from 'lucide-react';

const plans = [
  { id: '1week', label: '1 Week', price: '$4.99', perWeek: '$4.99/wk', popular: false },
  { id: '2weeks', label: '2 Weeks', price: '$6.99', perWeek: '$3.50/wk', popular: true },
  { id: '4weeks', label: '4 Weeks', price: '$9.99', perWeek: '$2.50/wk', popular: false },
];

const PaywallStep = () => {
  const { data, updateData } = useQuiz();
  const [selected, setSelected] = useState(data.plan || '2weeks');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center min-h-[80vh] px-6 pt-8"
    >
      <h2 className="font-serif text-2xl font-bold text-accent mb-2 text-center">
        Unlock your full report
      </h2>
      <p className="text-muted-foreground text-sm text-center mb-8 max-w-xs">
        Choose a plan that works for you
      </p>

      <div className="w-full max-w-xs space-y-3 mb-8">
        {plans.map((plan) => (
          <button
            key={plan.id}
            onClick={() => { setSelected(plan.id); updateData({ plan: plan.id }); }}
            className={`w-full relative flex items-center justify-between px-5 py-4 rounded-xl border transition-all
              ${selected === plan.id
                ? 'bg-secondary border-primary glow-teal'
                : 'bg-secondary/50 border-border hover:border-primary/40'
              }`}
          >
            {plan.popular && (
              <span className="absolute -top-2 right-4 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full font-semibold">
                Most popular
              </span>
            )}
            <div className="text-left">
              <p className="text-foreground font-semibold">{plan.label}</p>
              <p className="text-muted-foreground text-xs">{plan.perWeek}</p>
            </div>
            <p className="text-accent font-bold text-lg">{plan.price}</p>
          </button>
        ))}
      </div>

      {/* CTA */}
      <button className="w-full max-w-xs py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg
        transition-all duration-200 hover:brightness-110 active:scale-[0.98] mb-4">
        Start Now
      </button>

      {/* Trust badges */}
      <div className="flex items-center gap-6 text-muted-foreground text-xs mb-4">
        <span className="flex items-center gap-1"><Shield size={14} /> Secure payment</span>
        <span className="flex items-center gap-1"><Lock size={14} /> SSL encrypted</span>
      </div>
      <div className="flex items-center gap-1 text-muted-foreground text-xs">
        <Star size={14} className="text-accent" />
        <span>30-day money-back guarantee</span>
      </div>
    </motion.div>
  );
};

export default PaywallStep;
