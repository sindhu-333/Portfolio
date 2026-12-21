import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface CustomCursorProps {
  enabled: boolean;
}

export function CustomCursor({ enabled }: CustomCursorProps) {
  const [finePointer, setFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const active = enabled && finePointer;
    document.body.classList.toggle('custom-cursor-active', active);
    if (!active) return;

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest<HTMLElement>('[data-cursor]');
      const interactive = target?.closest('a, button, [role="button"], input, textarea');
      setLabel(cursorHost?.dataset.cursor ?? null);
      setHovered(Boolean(interactive || cursorHost));
    };

    const onLeave = () => {
      setVisible(false);
      setLabel(null);
    };
    const onDown = () => {
      setPressed(true);
      setLabel(null);
    };
    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled, finePointer, mouseX, mouseY]);

  if (!enabled || !finePointer) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      {/* Center pinpoint dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible ? 1 : 0, scale: pressed ? 0.65 : hovered ? 0.5 : 1 }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]"
      />

      {/* Spring-lagged outer contextual ring */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? 1 : 0,
          width: label ? 76 : hovered ? 44 : 28,
          height: label ? 28 : hovered ? 44 : 28,
          scale: pressed ? 0.88 : 1,
          backgroundColor: label ? 'rgba(5, 7, 11, 0.88)' : hovered ? 'rgba(34, 211, 238, 0.08)' : 'rgba(34, 211, 238, 0)',
          borderColor: label ? 'rgba(34, 211, 238, 0.85)' : hovered ? 'rgba(34, 211, 238, 0.6)' : 'rgba(238, 242, 247, 0.35)',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-sm"
      >
        {label && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-cyan-200 whitespace-nowrap">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
