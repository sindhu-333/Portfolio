import { lazy, Suspense, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  type DomainId,
  type DomainPreset,
  domainPresets,
  identity,
} from '../../data/portfolioData';
import { BlueprintFallback } from '../3d/BlueprintFallback';
import { MagneticButton } from '../motion/MagneticButton';
import { EASE_ARCHITECTURAL } from '../motion/Reveal';
import { assetUrl } from '../../utils/assetUrl';
import { IconArrowDown, IconCommand, IconDownload } from '../ui/Icons';

const SystemsCoreCanvas = lazy(() => import('../3d/SystemsCoreCanvas'));

interface HeroSectionProps {
  still: boolean;
  activeDomain: DomainPreset;
  onSelectDomain: (id: DomainId) => void;
  onOpenPalette: () => void;
  onWebglStatus: (ok: boolean) => void;
}

export function HeroSection({
  still,
  activeDomain,
  onSelectDomain,
  onOpenPalette,
  onWebglStatus,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 150, damping: 28 });
  const copyY = useTransform(smoothScroll, [0, 1], [0, -72]);
  const copyScale = useTransform(smoothScroll, [0, 1], [1, 0.91]);
  const copyOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.08]);
  const coreScale = useTransform(smoothScroll, [0, 1], [1, 1.24]);
  const coreY = useTransform(smoothScroll, [0, 1], [0, 56]);
  const coreOpacity = useTransform(smoothScroll, [0, 0.9], [1, 0.2]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 md:px-10 md:pt-24"
    >
      {/* Dynamic ambient radial glow matched to active domain */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[12%] h-[36rem] w-[36rem] rounded-full blur-[120px] transition-colors duration-700"
        style={{ backgroundColor: `${activeDomain.primaryHex}1C` }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[8%] left-[-8%] h-[28rem] w-[28rem] rounded-full blur-[120px] transition-colors duration-700"
        style={{ backgroundColor: `${activeDomain.secondaryHex}14` }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-6">
        {/* Left Copy Column — continuous scroll zoom-out & lift */}
        <motion.div
          style={still ? undefined : { y: copyY, scale: copyScale, opacity: copyOpacity }}
          className="will-change-transform"
        >
          {/* Availability Beacon */}
          <motion.div
            initial={still ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_ARCHITECTURAL }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${still ? '' : 'animate-ping'}`}
                style={{ backgroundColor: activeDomain.primaryHex }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: activeDomain.primaryHex }}
              />
            </span>
            <span className="font-mono text-[10.5px] tracking-[0.14em] text-slate-200 uppercase">
              {identity.availability}
            </span>
          </motion.div>

          {/* Split-line Masked Headline */}
          <h1 className="text-[2.35rem] font-bold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-[3.7rem] lg:text-[4.15rem]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={still ? false : { y: '108%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: EASE_ARCHITECTURAL }}
                className="block"
              >
                {identity.headlineTop}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={still ? false : { y: '108%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.18, ease: EASE_ARCHITECTURAL }}
                className="block bg-clip-text text-transparent transition-all duration-700"
                style={{
                  backgroundImage: `linear-gradient(105deg, #EEF2F7 10%, ${activeDomain.primaryHex} 58%, ${activeDomain.secondaryHex} 100%)`,
                }}
              >
                {identity.headlineBottom}
              </motion.span>
            </span>
          </h1>

          {/* Identity & Role */}
          <motion.p
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EASE_ARCHITECTURAL }}
            className="mt-6 font-mono text-xs tracking-[0.06em] text-slate-300 sm:text-[13px]"
          >
            <span className="font-semibold text-white">{identity.name}</span>
            <span className="mx-2 text-slate-600">|</span>
            <span className="text-slate-400">{identity.roleLine}</span>
          </motion.p>

          <motion.p
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: EASE_ARCHITECTURAL }}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[1.05rem]"
          >
            {identity.subhead}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: EASE_ARCHITECTURAL }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              variant="primary"
              still={still}
              onClick={scrollToProjects}
              cursorLabel="EXPLORE"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: activeDomain.primaryHex }}
              />
              <span>Explore Systems</span>
              <IconArrowDown className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              still={still}
              onClick={onOpenPalette}
              cursorLabel="CMD"
            >
              <IconCommand className="h-4 w-4 text-cyan-300" />
              <span>Inspect Architecture</span>
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                ⌘K
              </kbd>
            </MagneticButton>

            <MagneticButton
              variant="ghost"
              still={still}
              href={assetUrl(identity.resumePath)}
              download
              cursorLabel="PDF"
            >
              <IconDownload className="h-4 w-4" />
              <span>Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Live 3D Domain Switcher */}
          <motion.div
            initial={still ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54, ease: EASE_ARCHITECTURAL }}
            className="mt-10 border-t border-white/[0.08] pt-5"
          >
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
              <span>Interactive Core Mode</span>
              <span className="h-px flex-1 max-w-20 bg-white/10" />
              <span style={{ color: activeDomain.primaryHex }}>{activeDomain.code}</span>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Switch 3D core domain focus">
              {domainPresets.map((preset) => {
                const selected = preset.id === activeDomain.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectDomain(preset.id)}
                    data-cursor="SHIFT"
                    className={`relative rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-all duration-300 ${
                      selected
                        ? 'text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-200'
                    }`}
                    style={
                      selected
                        ? {
                            borderColor: `${preset.primaryHex}88`,
                            backgroundColor: `${preset.primaryHex}1C`,
                            boxShadow: `0 0 20px -8px ${preset.primaryHex}AA`,
                          }
                        : undefined
                    }
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: preset.primaryHex }}
                      />
                      {preset.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-xs text-slate-500">{activeDomain.description}</p>
          </motion.div>
        </motion.div>

        {/* Right 3D Shader Core Column — continuous scroll zoom-in */}
        <motion.div
          initial={still ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          style={still ? undefined : { scale: coreScale, y: coreY, opacity: coreOpacity }}
          transition={{ duration: 0.9, delay: 0.22, ease: EASE_ARCHITECTURAL }}
          className="relative mx-auto h-[340px] w-full max-w-[540px] will-change-transform sm:h-[420px] lg:h-[520px]"
        >
          {/* Architectural coordinate reticle around canvas */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-4 rounded-3xl border border-white/[0.05]"
          >
            <span className="absolute left-0 top-0 h-4 w-4 -translate-x-px -translate-y-px border-l border-t border-cyan-400/50" />
            <span className="absolute right-0 top-0 h-4 w-4 translate-x-px -translate-y-px border-r border-t border-cyan-400/50" />
            <span className="absolute bottom-0 left-0 h-4 w-4 -translate-x-px translate-y-px border-b border-l border-cyan-400/50" />
            <span className="absolute bottom-0 right-0 h-4 w-4 translate-x-px translate-y-px border-b border-r border-cyan-400/50" />
            <span className="absolute right-4 top-3 font-mono text-[9px] tracking-[0.2em] text-slate-500">
              DRAG TO ORBIT
            </span>
            <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.2em] text-slate-500 tabular-nums">
              GLSL // R3F_CORE
            </span>
          </div>

          <Suspense fallback={<BlueprintFallback primaryHex={activeDomain.primaryHex} />}>
            <SystemsCoreCanvas
              still={still}
              primaryHex={activeDomain.primaryHex}
              secondaryHex={activeDomain.secondaryHex}
              onWebglStatus={onWebglStatus}
            />
          </Suspense>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        initial={still ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[9.5px] tracking-[0.24em] text-slate-500 md:flex"
      >
        <span>SCROLL</span>
        <motion.span
          animate={still ? undefined : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
          className="h-6 w-px bg-gradient-to-b from-cyan-400/80 to-transparent"
        />
      </motion.div>
    </section>
  );
}
