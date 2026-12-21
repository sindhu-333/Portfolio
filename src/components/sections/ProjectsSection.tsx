import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  domainPresets,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
  projectCategories,
  projects,
} from '../../data/portfolioData';
import { EASE_ARCHITECTURAL, Reveal } from '../motion/Reveal';
import { ScrambleText } from '../motion/ScrambleText';
import {
  HorizontalScrollDeck,
  ScrollDepthSection,
  StickyStackDeck,
} from '../motion/ScrollChoreography';
import { TiltCard } from '../motion/TiltCard';
import { assetUrl } from '../../utils/assetUrl';
import { IconArrowUpRight, IconExternal } from '../ui/Icons';

interface ProjectsSectionProps {
  still: boolean;
  onSelectProject: (project: Project) => void;
}

const STATUS_STYLE: Record<ProjectStatus, string> = {
  'LIVE & IN USE': 'border-emerald-300/60 bg-emerald-400/20 text-emerald-100',
  RESEARCH: 'border-violet-400/40 bg-violet-400/12 text-violet-200',
  'ACTIVE BUILD': 'border-amber-400/45 bg-amber-400/12 text-amber-200',
  BENCHMARKED: 'border-cyan-400/40 bg-cyan-400/12 text-cyan-200',
  PRODUCTION: 'border-emerald-400/40 bg-emerald-400/12 text-emerald-200',
};

function FeaturedProjectCard({
  proj,
  still,
  onSelectProject,
}: {
  proj: Project;
  still: boolean;
  onSelectProject: (project: Project) => void;
}) {
  const preset = domainPresets.find((d) => d.id === proj.domain);
  const cover = proj.screenshots?.[0];
  const count = proj.screenshots?.length ?? 0;

  return (
    <div className="relative h-full">
      <TiltCard
        asButton
        still={still}
        maxTilt={3.2}
        spotRgb={preset?.rgbTuple ?? '34, 211, 238'}
        cursorLabel={count > 0 ? 'GALLERY' : 'INSPECT'}
        ariaLabel={`Inspect featured project: ${proj.title}`}
        onClick={() => onSelectProject(proj)}
        className="group flex h-full flex-col justify-between overflow-hidden p-0"
      >
      {/* Real Screenshot Cover when available */}
      {cover ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#05070B]">
          <img
            src={assetUrl(cover.src)}
            alt={cover.caption}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C15] via-transparent to-transparent opacity-70" />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.14em] backdrop-blur-md ${STATUS_STYLE[proj.status]}`}
            >
              {proj.status}
            </span>
          </div>
          <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.12em] text-white backdrop-blur-md">
            {count} SCREENS
          </span>
        </div>
      ) : (
        <div className="relative flex aspect-[16/9] w-full items-center justify-center border-b border-white/[0.08] bg-[#060911] blueprint-scan p-6">
          <div className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-[10px] text-slate-300">
            {proj.pipeline.map((n, i) => (
              <span key={n.label} className="inline-flex items-center gap-1.5">
                <span className="rounded-lg border border-white/12 bg-[#05070B]/85 px-2.5 py-1.5">
                  {n.label}
                </span>
                {i < proj.pipeline.length - 1 && (
                  <span className="text-cyan-400/75">→</span>
                )}
              </span>
            ))}
          </div>
          <div className="absolute left-4 top-4">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.14em] ${STATUS_STYLE[proj.status]}`}
            >
              {proj.status}
            </span>
          </div>
          <span className="absolute right-4 top-4 rounded-full border border-white/12 bg-black/45 px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.12em] text-slate-300">
            CLIENT BUILD
          </span>
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em]">
            <span style={{ color: preset?.primaryHex ?? '#22D3EE' }}>
              {proj.index} // LIVE &amp; CLIENT
            </span>
            <span className="text-slate-500">{proj.category}</span>
          </div>
          <h3 className="mt-2.5 text-xl font-bold leading-tight tracking-[-0.02em] text-white group-hover:text-cyan-50 sm:text-2xl">
            {proj.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
            {proj.problem}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 font-mono text-[11px]">
          <span className="truncate text-slate-400">{proj.metrics}</span>
          <span className={`inline-flex shrink-0 items-center gap-1 text-cyan-300 ${proj.liveUrl ? 'mr-16' : ''}`}>
            {count > 0 ? 'Gallery' : 'Inspect'} <IconArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
      </TiltCard>
      {proj.liveUrl && (
        <a
          href={proj.liveUrl}
          target="_blank"
          rel="noreferrer"
          data-cursor="LIVE"
          className="absolute bottom-[1.15rem] right-6 z-20 inline-flex items-center gap-1 rounded-full border border-emerald-400/45 bg-[#080C15]/90 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-200 backdrop-blur-md transition-colors hover:border-emerald-300 hover:bg-emerald-400/25 hover:text-white"
        >
          <span>Live</span>
          <IconExternal className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}

export function ProjectsSection({ still, onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const featured = projects.filter((p) => p.featured);
  // Exclude featured live/client builds below so nothing appears twice back-to-back!
  const otherProjects = projects.filter((p) => !p.featured);
  const filteredOthers =
    filter === 'All' ? otherProjects : otherProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-shell">
      <ScrollDepthSection still={still}>
        <Reveal still={still}>
          <div className="mb-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-cyan-300/90 uppercase">
                <ScrambleText text="03 // CASE-STUDY LAB" still={still} />
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-[2.65rem]">
                Live client builds &amp; research
              </h2>
            </div>

            <p className="max-w-sm text-sm text-slate-400">
              Scroll to swipe through live &amp; client deployments with real UI previews, then click any card to explore all screens &amp; architecture.
            </p>
          </div>
        </Reveal>
      </ScrollDepthSection>

      {/* Mobile horizontal swipe fallback for featured projects */}
      <div className="my-8 grid gap-4 md:hidden">
        {featured.map((proj) => (
          <FeaturedProjectCard
            key={proj.id}
            proj={proj}
            still={still}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>

      {/* Desktop sticky vertical-to-horizontal showcase deck (NEVER wrapped in ScrollDepthSection so position:sticky locks cleanly) */}
      <HorizontalScrollDeck
        still={still}
        title="Featured Reel // Live & Client Deployments"
        subtitle="Keep scrolling down — cards glide horizontally. Click any card to view full screenshots & pipeline."
        scrollDistance="-36%"
      >
        {featured.map((proj) => (
          <div key={proj.id} className="w-[490px] shrink-0 lg:w-[560px]">
            <FeaturedProjectCard
              proj={proj}
              still={still}
              onSelectProject={onSelectProject}
            />
          </div>
        ))}
      </HorizontalScrollDeck>

      {/* Distinct non-duplicate section immediately below: Sticky Vertical Stacking Card Deck (kept OUTSIDE ScrollDepthSection so position:sticky works forward & reverse!) */}
      <div className="mt-12 border-t border-white/[0.08] pt-12">
        <Reveal still={still} delay={0.04}>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.22em] text-violet-300/90 uppercase">
                03B // AI, ML &amp; Security Lab
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                Research &amp; engineering experiments
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Scroll down to stack each card over the previous one — scroll back up to unstack cleanly.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter research projects">
              {projectCategories.map((cat) => {
                const selected = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(cat)}
                    data-cursor="FILTER"
                    className={`relative rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors ${
                      selected
                        ? 'border-cyan-300/50 text-cyan-100'
                        : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-100'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-cyan-400/15"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={still ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
          >
            <StickyStackDeck
              still={still}
              items={filteredOthers.map((project) => {
                const preset = domainPresets.find((d) => d.id === project.domain);
                return (
                  <TiltCard
                    key={project.id}
                    asButton
                    still={still}
                    maxTilt={2.2}
                    spotRgb={preset?.rgbTuple ?? '34, 211, 238'}
                    cursorLabel="INSPECT"
                    ariaLabel={`Inspect case study: ${project.title}`}
                    onClick={() => onSelectProject(project)}
                    className="group flex min-h-[250px] flex-col justify-between !bg-[#080C18] p-7 shadow-[0_-18px_46px_-18px_rgba(0,0,0,0.95)] sm:p-9"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="font-mono text-[11px] font-semibold tracking-[0.2em]"
                            style={{ color: preset?.primaryHex ?? '#22D3EE' }}
                          >
                            {project.index}
                          </span>
                          <span className="text-slate-600">//</span>
                          <span className="font-mono text-[10.5px] tracking-[0.12em] text-slate-400 uppercase">
                            {project.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.14em] ${STATUS_STYLE[project.status]}`}
                          >
                            {project.status}
                          </span>
                          <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 group-hover:border-cyan-300/60 group-hover:bg-cyan-400/15 group-hover:text-cyan-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                            <IconArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>

                      <h4 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-white transition-colors group-hover:text-cyan-50 sm:text-3xl">
                        {project.title}
                      </h4>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                        {project.problem}
                      </p>

                      {/* Inline mini architecture preview inside stacked card */}
                      <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[10px] text-slate-300">
                        {project.pipeline.map((node, nIdx) => (
                          <span key={node.label} className="inline-flex items-center gap-2">
                            <span className="rounded-lg border border-white/10 bg-[#050811]/90 px-2.5 py-1.5">
                              {node.label}
                            </span>
                            {nIdx < project.pipeline.length - 1 && (
                              <span style={{ color: preset?.primaryHex ?? '#22D3EE' }}>→</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.08] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-cyan-200/90">
                        {project.metrics}
                      </span>
                    </div>
                  </TiltCard>
                );
              })}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
