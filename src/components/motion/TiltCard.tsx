import { type ReactNode, type PointerEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  still?: boolean;
  maxTilt?: number;
  spotRgb?: string;
  cursorLabel?: string;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

export function TiltCard({
  children,
  className = '',
  still = false,
  maxTilt = 6,
  spotRgb = '34, 211, 238',
  cursorLabel,
  onClick,
  asButton = false,
  ariaLabel,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${px}px`);
    el.style.setProperty('--spot-y', `${py}px`);
    el.style.setProperty('--spot-rgb', spotRgb);

    if (still || e.pointerType !== 'mouse') return;
    const nx = (px / rect.width - 0.5) * 2;
    const ny = (py / rect.height - 0.5) * 2;
    setTilt({ rx: -ny * maxTilt, ry: nx * maxTilt });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const style = {
    transformStyle: 'preserve-3d' as const,
    perspective: 1000,
    ['--spot-rgb' as string]: spotRgb,
  };

  const inner = (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={still ? undefined : { rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
      style={style}
      data-cursor={cursorLabel}
      className={`spotlight-card rounded-2xl ${className}`}
    >
      {children}
    </motion.div>
  );

  if (asButton) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="block w-full text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
      >
        {inner}
      </button>
    );
  }

  return inner;
}
