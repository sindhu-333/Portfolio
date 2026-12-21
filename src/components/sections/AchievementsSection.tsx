import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  type AchievementType,
  type TimelineEntry,
  timeline,
} from '../../data/portfolioData';
import { Reveal } from '../motion/Reveal';
import { ScrambleText } from '../motion/ScrambleText';
import { ScrollDepthSection, ScrollSlideCard } from '../motion/ScrollChoreography';
import { TiltCard } from '../motion/TiltCard';
import { IconArrowUpRight, IconImage } from '../ui/Icons';

interface AchievementsSectionProps {
  still: boolean;
  onSelectEntry: (entry: TimelineEntry) => void;
}

const BADGE_STYLE: Record<AchievementType, string> = {
  AWARD: 'border-amber-300/70 bg-amber-400/20 text-amber-100 shadow-[0_0_16px_-6px_rgba(245,158,11,0.8)]',
  ASSESSMENT: 'border-emerald-400/40 bg-emerald-400/12 text-emerald-200',
  CTF: 'border-cyan-400/40 bg-cyan-400/12 text-cyan-200',
  HACKATHON: 'border-violet-400/40 bg-violet-400/12 text-violet-200',
  COMPETITION: 'border-sky-400/40 bg-sky-400/12 text-sky-200',
};

const NODE_COLOR: Record<AchievementType, string> = {
  AWARD: '#FBBF24',
  ASSESSMENT: '#34D399',
  CTF: '#22D3EE',
  HACKATHON: '#A78BFA',
  COMPETITION: '#38BDF8',
};

export function AchievementsSection({ still, onSelectEntry }: AchievementsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section id="achievements" className="section-shell">
      <ScrollDepthSection still={still}>
        <Reveal still={still}>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-cyan-300/90 uppercase">
                <ScrambleText text="04 // SIGNAL LOG & CTFS" still={still} />
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-[2.65rem]">
                CTFs, assessments &amp; hackathons
              </h2>
            </div>

            {/* Clear interactive click affordance */}
            <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 font-mono text-[11px] text-cyan-100">
              <span className="relative flex h-2 w-2">
                <span className={`absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75 ${still ? '' : 'animate-ping'}`} />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
              </span>
              <span>Click any card to view story &amp; photos</span>
            </div>
          </div>
        </Reveal>

        <div ref={containerRef} className="relative ml-2 pl-8 md:ml-4 md:pl-12">
          {/* Static track */}
          <div
            aria-hidden
            className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-white/[0.08]"
          />
          {/* Scroll-drawn luminous beam */}
          <motion.div
            aria-hidden
            style={still ? { scaleY: 1 } : { scaleY }}
            className="absolute bottom-2 left-0 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-cyan-300 via-violet-400 to-amber-400 shadow-[0_0_14px_rgba(34,211,238,0.65)]"
          />

          <ol className="space-y-6">
            {timeline.map((entry, idx) => (
              <li key={entry.code} className="relative">
                {/* Node beacon */}
                <span
                  aria-hidden
                  className="absolute -left-[2.45rem] top-6 grid h-4 w-4 place-items-center rounded-full border border-white/20 bg-[#05070B] md:-left-[3.45rem]"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: NODE_COLOR[entry.type],
                      boxShadow: `0 0 12px ${NODE_COLOR[entry.type]}`,
                    }}
                  />
                </span>

                <ScrollSlideCard
                  still={still}
                  direction={idx % 2 === 0 ? 'right' : 'left'}
                  distance={56}
                >
                  <TiltCard
                    asButton
                    still={still}
                    maxTilt={3}
                    cursorLabel="STORY"
                    ariaLabel={`Open story and photos for ${entry.title}`}
                    onClick={() => onSelectEntry(entry)}
                    className="group p-5 transition-all hover:border-cyan-400/45 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3 font-mono text-[11px]">
                        <span className="text-cyan-300">{entry.date}</span>
                        <span className="text-slate-600">//</span>
                        <span className="text-slate-500">{entry.code}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.14em] ${BADGE_STYLE[entry.type]}`}
                        >
                          {entry.type}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <h3 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-50 sm:text-xl">
                          {entry.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {entry.description}
                        </p>
                      </div>

                      {/* Obvious per-card click affordance */}
                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[10.5px] text-slate-200 transition-all group-hover:border-cyan-300/60 group-hover:bg-cyan-400/15 group-hover:text-cyan-100">
                        <IconImage className="h-3.5 w-3.5 text-cyan-300" />
                        <span>View Story &amp; Photos</span>
                        <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </TiltCard>
                </ScrollSlideCard>
              </li>
            ))}
          </ol>
        </div>
      </ScrollDepthSection>
    </section>
  );
}
