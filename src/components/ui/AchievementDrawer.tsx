import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { type AchievementType, type TimelineEntry } from '../../data/portfolioData';
import { EASE_ARCHITECTURAL } from '../motion/Reveal';
import { assetUrl } from '../../utils/assetUrl';
import { AssetFrame } from './AssetFrame';
import { IconClose } from './Icons';

interface AchievementDrawerProps {
  entry: TimelineEntry | null;
  still: boolean;
  onClose: () => void;
}

const BADGE_ACCENT: Record<AchievementType, string> = {
  AWARD: '#FBBF24',
  ASSESSMENT: '#34D399',
  CTF: '#22D3EE',
  HACKATHON: '#A78BFA',
  COMPETITION: '#38BDF8',
};

export function AchievementDrawer({ entry, still, onClose }: AchievementDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);

  useEffect(() => {
    setActivePhoto(null);
  }, [entry?.id]);

  useEffect(() => {
    if (!entry) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activePhoto) setActivePhoto(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
  }, [entry, onClose, activePhoto]);

  const accent = entry ? BADGE_ACCENT[entry.type] : '#22D3EE';

  return (
    <AnimatePresence>
      {entry && (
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
            aria-label={entry.title}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={still ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={still ? undefined : { x: '100%' }}
            transition={{ duration: 0.36, ease: EASE_ARCHITECTURAL }}
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/10 bg-[#080C15] shadow-[-24px_0_64px_-24px_rgba(0,0,0,0.9)]"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#080C15]/92 px-6 py-5 backdrop-blur-xl sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.18em]">
                  <span style={{ color: accent }}>{entry.code}</span>
                  <span className="text-slate-600">//</span>
                  <span className="text-slate-400">{entry.date}</span>
                  <span
                    className="rounded-full border px-2 py-0.5 text-[9px] font-semibold"
                    style={{
                      borderColor: `${accent}66`,
                      backgroundColor: `${accent}1A`,
                      color: accent,
                    }}
                  >
                    {entry.type}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-white">
                  {entry.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close milestone drawer"
                data-cursor="CLOSE"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <IconClose className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-6 px-6 py-6 sm:px-8">
              {/* Summary */}
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: accent }}>
                  Milestone Summary
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-100">{entry.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Story Notes */}
              <div className="space-y-3">
                <h3 className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                  Story &amp; Experience
                </h3>
                {entry.story.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-4 text-sm leading-relaxed text-slate-300"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Event Photos Gallery */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                    Event Photos &amp; Moments
                  </h3>
                  <span className="font-mono text-[10px] text-slate-500">
                    {entry.photos.length} {entry.photos.length === 1 ? 'slot' : 'slots'}
                  </span>
                </div>

                <div className={`grid gap-3 ${entry.photos.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                  {entry.photos.map((photo, idx) => (
                    <figure key={photo.src} className="space-y-2">
                      <AssetFrame
                        src={photo.src}
                        alt={`${entry.title} photo ${idx + 1}`}
                        slotCode={`PHOTO_${String(idx + 1).padStart(2, '0')}`}
                        slotLabel="Ready for your photo"
                        hint={photo.src.replace('/images/', '')}
                        aspectClassName="aspect-[16/10]"
                        imgClassName="object-cover cursor-zoom-in"
                        onLoadedClick={() => setActivePhoto(photo.src)}
                      />
                      <figcaption className="px-1 font-mono text-[10px] text-slate-500">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Zoom Lightbox for loaded event photos */}
          <AnimatePresence>
            {activePhoto && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhoto(null);
                }}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6"
              >
                <img
                  src={assetUrl(activePhoto)}
                  alt="Enlarged event view"
                  className="max-h-[85vh] max-w-full rounded-xl object-contain"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
