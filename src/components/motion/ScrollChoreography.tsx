import { type ReactNode, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ScrollDepthSectionProps {
  children: ReactNode;
  still?: boolean;
  className?: string;
}

/**
 * Continuous scroll-scrubbed camera dolly: smoothly zooms in as a section enters,
 * locks at 1:1 through the reading zone, and subtly zooms out as it departs.
 */
export function ScrollDepthSection({
  children,
  still = false,
  className = '',
}: ScrollDepthSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const scale = useTransform(smooth, [0, 0.22, 0.78, 1], [0.92, 1, 1, 0.94]);
  const y = useTransform(smooth, [0, 0.22, 0.78, 1], [54, 0, 0, -40]);
  const opacity = useTransform(smooth, [0, 0.16, 0.84, 1], [0.42, 1, 1, 0.48]);

  if (still) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{ scale, y, opacity, transformOrigin: 'center center' }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollSlideCardProps {
  children: ReactNode;
  still?: boolean;
  direction?: 'left' | 'right' | 'up';
  distance?: number;
  className?: string;
}

/**
 * Scroll-scrubbed horizontal card glide + subtle zoom/tilt settling flush as it reaches viewport center.
 */
export function ScrollSlideCard({
  children,
  still = false,
  direction = 'left',
  distance = 72,
  className = '',
}: ScrollSlideCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'center 62%'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  });

  const startX = direction === 'left' ? -distance : direction === 'right' ? distance : 0;
  const startY = direction === 'up' ? distance * 0.65 : 18;
  const startRotate = direction === 'left' ? -1.8 : direction === 'right' ? 1.8 : 0;

  const x = useTransform(smooth, [0, 1], [startX, 0]);
  const y = useTransform(smooth, [0, 1], [startY, 0]);
  const scale = useTransform(smooth, [0, 1], [0.89, 1]);
  const rotate = useTransform(smooth, [0, 1], [startRotate, 0]);
  const opacity = useTransform(smooth, [0, 0.75, 1], [0.18, 0.92, 1]);

  if (still) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ x, y, scale, rotate, opacity }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollParallaxBandProps {
  items: string[];
  still?: boolean;
  reverse?: boolean;
  accentHex?: string;
}

/**
 * Dual-direction scroll-linked horizontal ticker band that drifts sideways on vertical scroll.
 */
export function ScrollParallaxBand({
  items,
  still = false,
  reverse = false,
  accentHex = '#22D3EE',
}: ScrollParallaxBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const x = useTransform(
    smooth,
    [0, 1],
    reverse ? ['-14%', '4%'] : ['4%', '-14%']
  );

  const repeated = [...items, ...items, ...items];

  return (
    <div ref={ref} aria-hidden className="relative overflow-hidden py-2">
      <motion.div
        style={still ? undefined : { x }}
        className="flex w-max items-center gap-3 will-change-transform"
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-1.5 font-mono text-[11px] tracking-[0.12em] text-slate-300 whitespace-nowrap"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: idx % 2 === 0 ? accentHex : '#8B5CF6' }}
            />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

interface HorizontalScrollDeckProps {
  children: ReactNode;
  still?: boolean;
  title?: string;
  subtitle?: string;
  scrollDistance?: string;
}

/**
 * Sticky vertical-to-horizontal scroll rail: scrolling DOWN slides the card deck smoothly
 * across the screen with a synced progress beam. Falls back to horizontal swipe row on mobile
 * or reduced-motion mode.
 */
export function HorizontalScrollDeck({
  children,
  still = false,
  title,
  subtitle,
  scrollDistance = '-54%',
}: HorizontalScrollDeckProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const x = useTransform(smooth, [0, 1], ['0%', scrollDistance]);
  const barScaleX = useTransform(smooth, [0, 1], [0.06, 1]);
  const titleScale = useTransform(smooth, [0, 0.12, 0.88, 1], [0.96, 1, 1, 0.97]);

  if (still) {
    return (
      <div className="my-10">
        {title && (
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[10.5px] tracking-[0.2em] text-cyan-300 uppercase">
              {title}
            </span>
            {subtitle && <span className="font-mono text-[10px] text-slate-500">{subtitle}</span>}
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-3">{children}</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative my-8 hidden md:block md:h-[210vh]">
      <div className="sticky top-24 flex flex-col justify-center overflow-x-clip py-6">
        <motion.div
          style={{ scale: titleScale }}
          className="mb-6 flex items-end justify-between gap-6"
        >
          <div>
            {title && (
              <p className="font-mono text-[10.5px] tracking-[0.22em] text-cyan-300 uppercase">
                {title}
              </p>
            )}
            {subtitle && (
              <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-slate-500">
            <span>SCROLL →</span>
            <div className="h-[2px] w-28 overflow-hidden rounded-full bg-white/10">
              <motion.div
                style={{ scaleX: barScaleX }}
                className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ x }}
          className="flex w-max items-stretch gap-6 will-change-transform pr-12"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

interface ScrollPerspectiveFlipCardProps {
  children: ReactNode;
  still?: boolean;
  index?: number;
  className?: string;
}

/**
 * 3D Workbench Flip-Up motion for Stack & Tooling Matrix cards:
 * cards hinge up from perspective space with subtle opposing Y-angle and vertical drift.
 */
export function ScrollPerspectiveFlipCard({
  children,
  still = false,
  index = 0,
  className = '',
}: ScrollPerspectiveFlipCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 98%', 'end 12%'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 155,
    damping: 24,
    restDelta: 0.001,
  });

  const side = index % 2 === 0 ? -1 : 1;
  const rotateX = useTransform(smooth, [0, 0.34, 0.72, 1], [28, 0, 0, -14]);
  const rotateY = useTransform(smooth, [0, 0.34, 0.72, 1], [side * 12, 0, 0, -side * 7]);
  const scale = useTransform(smooth, [0, 0.32, 0.74, 1], [0.84, 1, 1, 0.92]);
  const y = useTransform(smooth, [0, 0.34, 0.72, 1], [48, 0, 0, side * -18]);
  const opacity = useTransform(smooth, [0, 0.24, 0.8, 1], [0.12, 1, 1, 0.45]);

  if (still) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} style={{ perspective: '1100px' }} className={className}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          y,
          opacity,
          transformStyle: 'preserve-3d',
          transformOrigin: 'center bottom',
        }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollDeckFanCardProps {
  children: ReactNode;
  still?: boolean;
  index?: number;
  className?: string;
}

/**
 * Diagonal Fanned-Deck motion for Research & Engineering cards:
 * cards un-fan outward from angled stacks with counter-column depth parallax on scroll.
 */
export function ScrollDeckFanCard({
  children,
  still = false,
  index = 0,
  className = '',
}: ScrollDeckFanCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 98%', 'end 10%'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 145,
    damping: 22,
    restDelta: 0.001,
  });

  const isLeft = index % 2 === 0;
  const x = useTransform(
    smooth,
    [0, 0.34, 0.72, 1],
    [isLeft ? -86 : 86, 0, 0, isLeft ? -28 : 28]
  );
  const y = useTransform(
    smooth,
    [0, 0.34, 0.72, 1],
    [68, isLeft ? 0 : -10, isLeft ? -8 : 10, -44]
  );
  const rotate = useTransform(
    smooth,
    [0, 0.34, 0.72, 1],
    [isLeft ? -6.5 : 6.5, 0, 0, isLeft ? -2.2 : 2.2]
  );
  const scale = useTransform(smooth, [0, 0.34, 0.72, 1], [0.82, 1, 1, 0.91]);
  const opacity = useTransform(smooth, [0, 0.24, 0.82, 1], [0.1, 1, 1, 0.4]);

  if (still) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ x, y, rotate, scale, opacity, transformOrigin: 'center center' }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface StickyStackCardProps {
  children: ReactNode;
  still?: boolean;
  index: number;
  total: number;
  progress: ReturnType<typeof useSpring>;
}

/**
 * Individual card inside a scroll-pinned vertical stack:
 * sticks neatly below the navbar with a visible index lip, then subtly scales down
 * and steps back in depth as subsequent cards slide up over it — and cleanly reverses on scroll up!
 */
export function StickyStackCard({
  children,
  still = false,
  index,
  total,
  progress,
}: StickyStackCardProps) {
  const safeTotal = Math.max(1, total);
  const start = index / safeTotal;
  const targetScale = 1 - (total - 1 - index) * 0.042;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const brightness = useTransform(progress, [start, 1], [1, Math.max(0.68, 1 - (total - 1 - index) * 0.075)]);
  const filter = useTransform(brightness, (b) => `brightness(${b.toFixed(3)})`);

  // Staggered top offset so every stacked card header peeks neatly behind the active card
  const topOffset = `calc(6.25rem + ${index * 18}px)`;

  if (still) {
    return <div className="mb-5">{children}</div>;
  }

  return (
    <div
      className="sticky pb-8 sm:pb-12"
      style={{
        top: topOffset,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale,
          filter,
          transformOrigin: 'top center',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface StickyStackDeckProps {
  items: ReactNode[];
  still?: boolean;
}

/**
 * Outer scroll container driving the forward-and-reverse vertical card stack.
 * NOTE: Never place inside an ancestor with CSS `transform` or `overflow: hidden`
 * so `position: sticky` pins reliably in all browsers!
 */
export function StickyStackDeck({ items, still = false }: StickyStackDeckProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  if (still) {
    return <div className="mx-auto max-w-4xl space-y-4">{items}</div>;
  }

  return (
    <div ref={containerRef} className="relative mx-auto max-w-4xl pb-[14vh]">
      {items.map((node, idx) => (
        <StickyStackCard
          key={idx}
          index={idx}
          total={items.length}
          progress={smooth}
          still={still}
        >
          {node}
        </StickyStackCard>
      ))}
    </div>
  );
}
