import { useState, useEffect } from 'react';
import { useQuiz } from '@/contexts/QuizContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Hand } from 'lucide-react';
import ContinueButton from '../ContinueButton';

const analysisSteps = [
  'Requesting camera access...',
  'Analyzing hand lines...',
  'Identifying heart line...',
  'Reading life line...',
  'Mapping fate line...',
  'Identifying mounts...',
  'Analysis complete!',
];

const PalmReadingStep = () => {
  const { nextStep } = useQuiz();
  const [scanning, setScanning] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(0);
  const [done, setDone] = useState(false);

  const startScan = () => {
    setScanning(true);
  };

  useEffect(() => {
    if (!scanning) return;
    if (currentAnalysis >= analysisSteps.length - 1) {
      setDone(true);
      return;
    }
    const t = setTimeout(() => setCurrentAnalysis(p => p + 1), 1200);
    return () => clearTimeout(t);
  }, [scanning, currentAnalysis]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center min-h-[80vh] px-6 pt-8"
    >
      <h2 className="font-serif text-2xl font-bold text-accent mb-2 text-center">Palm Reading</h2>
      <p className="text-muted-foreground text-sm text-center mb-8">
        Place your hand in front of the camera for analysis
      </p>

      {/* Hand scan area */}
      <div className="relative w-64 h-80 rounded-2xl bg-card border border-border overflow-hidden mb-6">
        {/* Hand outline overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Hand size={120} className="text-muted-foreground/20" />
        </div>

        {scanning && (
          <>
            {/* Scanning line */}
            <div className="absolute left-0 right-0 h-0.5 bg-primary animate-scan-line z-10 shadow-[0_0_10px_hsl(170_60%_45%)]" />
            {/* Overlay tint */}
            <div className="absolute inset-0 bg-primary/5" />
          </>
        )}

        {!scanning && !done && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <button
              onClick={startScan}
              className="w-16 h-16 rounded-full bg-primary/20 border border-primary flex items-center justify-center
                hover:bg-primary/30 transition-colors animate-pulse-glow"
            >
              <Camera size={28} className="text-primary" />
            </button>
            <span className="text-muted-foreground text-sm">Tap to start</span>
          </div>
        )}
      </div>

      {/* Analysis feedback */}
      {scanning && (
        <div className="w-full max-w-xs">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentAnalysis}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-center text-primary text-sm font-medium"
            >
              {analysisSteps[currentAnalysis]}
            </motion.p>
          </AnimatePresence>
          <div className="mt-3 w-full h-1 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${((currentAnalysis + 1) / analysisSteps.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex-1" />
      {done && <ContinueButton onClick={nextStep} />}
    </motion.div>
  );
};

export default PalmReadingStep;
