import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_ARCHITECTURAL } from '../motion/Reveal';

interface PreloaderProps {
  still: boolean;
  onDone: () => void;
}

const STEPS = [
  'INIT // WORKBENCH_KERNEL',
  'MOUNT // SHADER_CORE_V3',
  'VERIFY // PORTFOLIO_INDEX',
];

export function Preloader({ still, onDone }: PreloaderProps) {
  const [visible, setVisible] = useState(() => {
    if (still) return false;
    try {
      return !sessionStorage.getItem('sgb_boot_done');
    } catch {
      return false;
    }
  });
  const [stepIdx, setStepIdx] = useState(0);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem('sgb_boot_done', '1');
    } catch {
      // ignore storage restrictions
    }
    onDone();
  };

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }

    const t1 = window.setTimeout(() => setStepIdx(1), 280);
    const t2 = window.setTimeout(() => setStepIdx(2), 580);
    const t3 = window.setTimeout(() => dismiss(), 960);

    const onKey = () => dismiss();
    window.addEventListener('keydown', onKey, { once: true });

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Initializing portfolio"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.42, ease: EASE_ARCHITECTURAL }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#05070B] px-6"
        >
          <div className="w-full max-w-sm">
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-cyan-300/90">
              <span>{STEPS[stepIdx]}</span>
              <span className="tabular-nums text-slate-500">
                {stepIdx === 0 ? '32%' : stepIdx === 1 ? '68%' : '100%'}
              </span>
            </div>

            <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: EASE_ARCHITECTURAL }}
                className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-300"
              />
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-slate-500">
              <span>SGB // SYSTEMS &amp; FORENSICS</span>
              <span>CLICK TO SKIP</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
