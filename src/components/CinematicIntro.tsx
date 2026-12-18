import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ApLogo } from './ApLogo';

interface CinematicIntroProps {
  visible: boolean;
  onComplete: () => void;
}

export function CinematicIntro({ visible, onComplete }: CinematicIntroProps) {
  const [statusIndex, setStatusIndex] = useState(0);

  const statuses = [
    'Initializing Dev + QA Environment...',
    'Loading Portfolio Experience...',
  ];

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const quickTimer = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(quickTimer);
    }

    const stageTimer = window.setTimeout(() => setStatusIndex(1), 1100);
    const finishTimer = window.setTimeout(onComplete, 2500);

    return () => {
      window.clearTimeout(stageTimer);
      window.clearTimeout(finishTimer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio loading intro"
          data-testid="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D10] px-6"
        >
          {/* Subtle architectural blueprint grid & soft rim aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(248,250,252,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(248,250,252,0.03)_1px,transparent_1px)] bg-[size:72px_72px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(16,185,129,0.06)_45%,transparent_72%)]"
          />

          {/* Centered Circular AP Monogram Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative rounded-full shadow-[0_0_56px_rgba(56,189,248,0.22)]">
              <ApLogo size={116} ariaLabel="Azmath Pasha AP monogram logo" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-lg font-semibold tracking-tight text-[#F8FAFC]"
            >
              Azmath Pasha
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.25 }}
              className="mt-2 font-mono text-xs tracking-wide text-[#94A3B8]"
            >
              {statuses[statusIndex]}
            </motion.p>

            {/* Hairline loading bar */}
            <div className="mt-5 h-[2px] w-48 overflow-hidden rounded-full bg-white/[0.1]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#38BDF8] via-[#F8FAFC] to-[#10B981]"
              />
            </div>
          </motion.div>

          {/* Skip Intro button outside scaling container for rock-steady clickability */}
          <button
            type="button"
            onClick={onComplete}
            data-testid="skip-intro-btn"
            className="relative mt-8 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/[0.14] bg-[#14171D] px-5 py-2 font-mono text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/60 hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
