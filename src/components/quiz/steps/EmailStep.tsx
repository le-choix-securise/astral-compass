import { useState } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion } from 'framer-motion';
import ContinueButton from '../ContinueButton';
import { Mail } from 'lucide-react';

const EmailStep = () => {
  const { data, updateData, nextStep } = useQuiz();
  const [email, setEmail] = useState(data.email || '');

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleContinue = () => {
    updateData({ email });
    nextStep();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col items-center min-h-[80vh] px-6 pt-8"
    >
      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6">
        <Mail size={28} className="text-primary" />
      </div>

      <h2 className="font-serif text-2xl font-bold text-accent mb-2 text-center">
        Get your full reading
      </h2>
      <p className="text-muted-foreground text-sm text-center mb-8 max-w-xs">
        Enter your email to receive your personalized astrology and palm reading report
      </p>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="w-full max-w-xs px-4 py-4 rounded-xl bg-secondary border border-border text-foreground
          placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-center"
      />

      <p className="text-muted-foreground text-xs mt-4 text-center max-w-xs">
        By continuing, you agree to our Privacy Policy. We will never share your information with third parties.
      </p>

      <div className="flex-1" />
      <ContinueButton disabled={!isValid} onClick={handleContinue} />
    </motion.div>
  );
};

export default EmailStep;
