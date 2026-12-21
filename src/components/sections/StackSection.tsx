import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { domainPresets, stack } from '../../data/portfolioData';
import { EASE_ARCHITECTURAL, Reveal } from '../motion/Reveal';
import { ScrambleText } from '../motion/ScrambleText';
import {
  ScrollDepthSection,
  ScrollParallaxBand,
  ScrollPerspectiveFlipCard,
} from '../motion/ScrollChoreography';
import { TiltCard } from '../motion/TiltCard';

interface StackSectionProps {
  still: boolean;
}

const BAND_A = ['React.js', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'BullMQ', 'MySQL', 'Docker', 'Java'];
const BAND_B = ['PyTorch', 'DINOv2', 'JWT Auth', 'CSRF Defense', 'REST APIs', 'NeonDB', 'Netlify', 'Render', 'Git'];

export function StackSection({ still }: StackSectionProps) {
  const [activeGroup, setActiveGroup] = useState<string>('all');

  const visible = activeGroup === 'all' ? stack : stack.filter((s) => s.id === activeGroup);

  return (
    <section id="stack" className="section-shell">
      <ScrollDepthSection still={still}>
      <Reveal still={still}>
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-cyan-300/90 uppercase">
              <ScrambleText text="02 // TECHNICAL CAPABILITIES" still={still} />
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-[2.65rem]">
              Stack &amp; tooling matrix
            </h2>
          </div>

          <p className="font-mono text-[11px] text-slate-500 tabular-nums">
            {stack.reduce((acc, g) => acc + g.items.length, 0)} TECHNOLOGIES · {stack.length} DOMAINS
          </p>
        </div>
      </Reveal>

      {/* Dual opposing horizontal scroll marquee bands */}
      <div className="mb-8 space-y-2 rounded-2xl border border-white/[0.06] bg-[#060910]/60 py-3">
        <ScrollParallaxBand items={BAND_A} still={still} accentHex="#22D3EE" />
        <ScrollParallaxBand items={BAND_B} still={still} reverse accentHex="#A78BFA" />
      </div>

      {/* Sliding Filter Tabs */}
      <Reveal still={still} delay={0.06}>
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter stack categories">
          {[{ id: 'all', group: 'All' }, ...stack.map((s) => ({ id: s.id, group: s.group }))].map(
            (tab) => {
              const selected = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveGroup(tab.id)}
                  data-cursor="FILTER"
                  className={`relative rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors ${
                    selected
                      ? 'border-cyan-300/50 text-cyan-100'
                      : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-100'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="stack-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-cyan-400/15"
                    />
                  )}
                  <span className="relative z-10">{tab.group}</span>
                </button>
              );
            }
          )}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {visible.map((category, idx) => {
            const preset = domainPresets.find((d) => d.id === category.domain);
            const spanClass =
              activeGroup !== 'all'
                ? 'md:col-span-2 lg:col-span-6'
                : category.id === 'web'
                  ? 'lg:col-span-4'
                  : 'lg:col-span-2';
            return (
              <motion.div
                key={category.id}
                layout
                initial={still ? false : { opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={still ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
                className={spanClass}
              >
                <ScrollPerspectiveFlipCard
                  still={still}
                  index={idx}
                  className="h-full"
                >
                <TiltCard
                  still={still}
                  maxTilt={4}
                  spotRgb={preset?.rgbTuple ?? '34, 211, 238'}
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono text-[10px] tracking-[0.2em]"
                        style={{ color: preset?.primaryHex ?? '#22D3EE' }}
                      >
                        {category.code}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500 tabular-nums">
                        {String(category.items.length).padStart(2, '0')} ITEMS
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-bold text-white">{category.group}</h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors duration-200 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </TiltCard>
                </ScrollPerspectiveFlipCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      </ScrollDepthSection>
    </section>
  );
}
