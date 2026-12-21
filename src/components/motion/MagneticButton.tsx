import { type ReactNode, type PointerEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  still?: boolean;
  onClick?: () => void;
  href?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  cursorLabel?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = '',
  variant = 'secondary',
  still = false,
  onClick,
  href,
  download,
  target,
  rel,
  type = 'button',
  cursorLabel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.22, y: dy * 0.22 });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const variantClasses =
    variant === 'primary'
      ? 'border-cyan-300/60 bg-cyan-400/15 text-cyan-50 shadow-[0_0_24px_-8px_rgba(34,211,238,0.65)] hover:border-cyan-300 hover:bg-cyan-300 hover:text-[#05070b]'
      : variant === 'ghost'
        ? 'border-white/10 bg-transparent text-slate-300 hover:border-white/30 hover:text-white hover:bg-white/5'
        : 'border-white/15 bg-white/[0.04] text-slate-100 hover:border-cyan-400/55 hover:bg-cyan-400/10 hover:text-cyan-100';

  const baseClasses = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 select-none ${variantClasses} ${className}`;

  const sheen = (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      animate={still ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 20, mass: 0.5 }}
      whileTap={still ? undefined : { scale: 0.96 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          download={download}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          data-cursor={cursorLabel ?? 'OPEN'}
          className={baseClasses}
        >
          {sheen}
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          data-cursor={cursorLabel ?? 'CLICK'}
          className={baseClasses}
        >
          {sheen}
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </button>
      )}
    </motion.div>
  );
}
