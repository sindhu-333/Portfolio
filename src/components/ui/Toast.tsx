import { AnimatePresence, motion } from 'framer-motion';
import { IconCheck } from './Icons';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-6 right-6 z-[85]">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="glass-panel-strong flex items-center gap-2.5 rounded-full border-cyan-400/35 px-4 py-2.5 font-mono text-xs text-cyan-100 shadow-[0_12px_32px_-12px_rgba(34,211,238,0.45)]"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-cyan-400/20 text-cyan-300">
              <IconCheck className="h-3 w-3" />
            </span>
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
