import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const duration = prefersReducedMotion ? 150 : 950;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070b] text-slate-100"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#0d111c] shadow-glow"
            >
              <span className="font-display text-xl font-bold tracking-wider gradient-text">
                OP
              </span>
              <motion.span
                aria-hidden="true"
                className="absolute -inset-1 rounded-2xl border border-blue-500/30"
                animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.15, 0.6] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

            <div className="w-44 overflow-hidden rounded-full bg-white/10 p-0.5">
              <motion.div
                className="h-1 rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400">
              Initializing Workspace
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
