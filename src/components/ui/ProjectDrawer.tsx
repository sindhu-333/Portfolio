import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { domainPresets, type Project } from '../../data/portfolioData';
import { EASE_ARCHITECTURAL } from '../motion/Reveal';
import { assetUrl } from '../../utils/assetUrl';
import { AssetFrame } from './AssetFrame';
import { IconClose, IconExternal } from './Icons';

interface ProjectDrawerProps {
  project: Project | null;
  still: boolean;
  onClose: () => void;
}

type DrawerTab = 'overview' | 'gallery' | 'architecture' | 'metrics';

export function ProjectDrawer({ project, still, onClose }: ProjectDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('overview');
  const [slideIdx, setSlideIdx] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const gallery = project?.screenshots ?? [];
  const hasGallery = gallery.length > 0;

  useEffect(() => {
    setTab('overview');
    setSlideIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasGallery && e.key === 'ArrowRight') {
        setSlideIdx((i) => (i + 1) % gallery.length);
      }
      if (hasGallery && e.key === 'ArrowLeft') {
        setSlideIdx((i) => (i - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
  }, [project, onClose, hasGallery, gallery.length]);

  const preset = project ? domainPresets.find((d) => d.id === project.domain) : null;
  const accent = preset?.primaryHex ?? '#22D3EE';

  const tabs: { id: DrawerTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    ...(hasGallery ? [{ id: 'gallery' as const, label: `Gallery (${gallery.length})` }] : []),
    { id: 'architecture', label: 'Architecture' },
    { id: 'metrics', label: 'Metrics & Stack' },
  ];

  const activeShot = gallery[slideIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={still ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={still ? undefined : { x: '100%' }}
            transition={{ duration: 0.36, ease: EASE_ARCHITECTURAL }}
            className="flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-white/10 bg-[#080C15] shadow-[-24px_0_64px_-24px_rgba(0,0,0,0.9)]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#080C15]/92 px-6 py-5 backdrop-blur-xl sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.18em]">
                  <span style={{ color: accent }}>{project.index}</span>
                  <span className="text-slate-600">//</span>
                  <span className="text-slate-400 uppercase">{project.category}</span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 text-[9px] text-slate-200">
                    {project.status}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-white sm:text-[1.75rem]">
                  {project.title}
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="LIVE"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-400/15 px-3.5 font-mono text-[11px] font-medium text-emerald-100 transition-colors hover:border-emerald-300 hover:bg-emerald-400/25"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    <span className="hidden sm:inline">Live Site</span>
                    <IconExternal className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study drawer"
                  data-cursor="CLOSE"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  <IconClose className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tab Bar */}
            <div className="flex flex-wrap gap-2 border-b border-white/[0.07] px-6 py-3 sm:px-8" role="tablist">
              {tabs.map((item) => {
                const selected = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setTab(item.id)}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                      selected ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="drawer-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.08]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 px-6 py-6 sm:px-8">
              {tab === 'overview' && (
                <>
                  {/* Interactive preview gallery right at top of Overview when screenshots exist */}
                  {hasGallery && activeShot && (
                    <div className="space-y-3">
                      <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#05070B]">
                        <img
                          src={assetUrl(activeShot.src)}
                          alt={activeShot.caption}
                          className="aspect-[16/9] w-full object-cover object-top"
                        />
                        <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-[#060910]/95 px-4 py-2.5 font-mono text-[11px]">
                          <span className="truncate text-slate-300">{activeShot.caption}</span>
                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSlideIdx((i) => (i - 1 + gallery.length) % gallery.length)}
                              aria-label="Previous screenshot"
                              className="rounded border border-white/15 px-2 py-0.5 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                            >
                              ←
                            </button>
                            <span className="tabular-nums text-cyan-300">
                              {slideIdx + 1}/{gallery.length}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSlideIdx((i) => (i + 1) % gallery.length)}
                              aria-label="Next screenshot"
                              className="rounded border border-white/15 px-2 py-0.5 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                            >
                              →
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {gallery.map((shot, idx) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setSlideIdx(idx)}
                            className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition-all ${
                              idx === slideIdx
                                ? 'border-cyan-300 ring-2 ring-cyan-400/35'
                                : 'border-white/10 opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={assetUrl(shot.src)}
                              alt={`Thumbnail ${idx + 1}`}
                              className="h-full w-full object-cover object-top"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                    <h3 className="font-mono text-[10px] tracking-[0.2em] text-cyan-300 uppercase">
                      Problem Statement
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.problem}</p>
                  </div>

                  <div>
                    <h3 className="mb-3 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                      Engineering Highlights
                    </h3>
                    <ul className="space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-lg border border-white/[0.06] bg-white/[0.015] p-3.5 text-sm leading-relaxed text-slate-300"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {!hasGallery && (
                    <div>
                      <h3 className="mb-3 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                        Visual Preview Slot
                      </h3>
                      <AssetFrame
                        src={project.screenshot ?? `/images/${project.id}.png`}
                        alt={`${project.title} preview`}
                        slotCode="SCREENSHOT_SLOT"
                        slotLabel="Project Preview Ready"
                        hint={`Optional: public/images/${project.id}.png`}
                        aspectClassName="aspect-[16/9]"
                      />
                    </div>
                  )}
                </>
              )}

              {tab === 'gallery' && hasGallery && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {gallery.map((shot, idx) => (
                    <figure
                      key={shot.src}
                      onClick={() => {
                        setSlideIdx(idx);
                        setTab('overview');
                      }}
                      className="group cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#05070B] transition-colors hover:border-cyan-400/50"
                    >
                      <div className="overflow-hidden">
                        <img
                          src={assetUrl(shot.src)}
                          alt={shot.caption}
                          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <figcaption className="flex items-center justify-between gap-2 border-t border-white/[0.07] px-3 py-2.5 font-mono text-[10.5px] text-slate-300">
                        <span className="truncate">{shot.caption}</span>
                        <span className="shrink-0 text-cyan-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {tab === 'architecture' && (
                <>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                    <h3 className="font-mono text-[10px] tracking-[0.2em] text-cyan-300 uppercase">
                      System Architecture Summary
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {project.architecture}
                    </p>
                  </div>

                  {/* Animated Signal Pipeline Diagram */}
                  <div className="rounded-xl border border-white/[0.09] bg-[#05080F] p-5">
                    <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-slate-500">
                      <span>SIGNAL_PIPELINE</span>
                      <span style={{ color: accent }}>{project.pipeline.length} STAGES</span>
                    </div>

                    <div className="flex flex-col gap-0">
                      {project.pipeline.map((node, i) => (
                        <div key={node.label} className="flex flex-col items-center">
                          <motion.div
                            initial={still ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.07, duration: 0.3 }}
                            className="flex w-full items-center justify-between rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3"
                            style={{
                              boxShadow:
                                i === project.pipeline.length - 1
                                  ? `0 0 24px -10px ${accent}88`
                                  : undefined,
                              borderColor:
                                i === project.pipeline.length - 1 ? `${accent}66` : undefined,
                            }}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className="grid h-6 w-6 place-items-center rounded-md font-mono text-[10px] font-semibold"
                                style={{
                                  backgroundColor: `${accent}1F`,
                                  color: accent,
                                }}
                              >
                                {String(i + 1).padStart(2, '0')}
                              </span>
                              <span className="text-sm font-semibold text-white">{node.label}</span>
                            </div>
                            <span className="font-mono text-[10.5px] text-slate-400">
                              {node.sublabel}
                            </span>
                          </motion.div>

                          {i < project.pipeline.length - 1 && (
                            <svg
                              width="24"
                              height="28"
                              viewBox="0 0 24 28"
                              aria-hidden
                              className="my-0.5"
                            >
                              <line
                                x1="12"
                                y1="0"
                                x2="12"
                                y2="24"
                                stroke={accent}
                                strokeWidth="1.5"
                                strokeDasharray="4 4"
                                className={still ? '' : 'animate-signal-flow'}
                                strokeOpacity="0.8"
                              />
                              <path
                                d="M7 20l5 5 5-5"
                                fill="none"
                                stroke={accent}
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeOpacity="0.85"
                              />
                            </svg>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {tab === 'metrics' && (
                <>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                    <h3 className="font-mono text-[10px] tracking-[0.2em] text-cyan-300 uppercase">
                      Recorded Metrics / Status
                    </h3>
                    <p className="mt-2 font-mono text-sm leading-relaxed text-white">
                      {project.metrics}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-3 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                      Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {(project.repoUrl || project.liveUrl) && (
                    <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                      <h3 className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                        {project.repoUrl && project.liveUrl
                          ? 'Repository & Live Links'
                          : project.liveUrl
                            ? 'Live Deployment'
                            : 'Repository'}
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 px-4 py-2 font-mono text-xs text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-400/15"
                          >
                            <span>View Source</span>
                            <IconExternal className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-400/10 px-4 py-2 font-mono text-xs text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-400/20"
                          >
                            <span>Live Demo</span>
                            <IconExternal className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
