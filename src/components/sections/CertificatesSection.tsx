import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  categories,
  type CertificateCategory,
  type CertificateSlot,
  certificates,
} from '../../data/portfolioData';
import { EASE_ARCHITECTURAL, Reveal } from '../motion/Reveal';
import { ScrambleText } from '../motion/ScrambleText';
import { ScrollDepthSection, ScrollSlideCard } from '../motion/ScrollChoreography';
import { TiltCard } from '../motion/TiltCard';
import { assetUrl } from '../../utils/assetUrl';
import {
  IconArrowUpRight,
  IconCheck,
  IconClose,
  IconCopy,
  IconExternal,
} from '../ui/Icons';

interface CertificatesSectionProps {
  still: boolean;
}

export function CertificatesSection({ still }: CertificatesSectionProps) {
  const [tab, setTab] = useState<CertificateCategory>('All');
  const [selected, setSelected] = useState<CertificateSlot | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    setCopiedId(false);
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const visible =
    tab === 'All' ? certificates : certificates.filter((c) => c.category === tab);

  const copyCredential = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section id="certificates" className="section-shell">
      <ScrollDepthSection still={still}>
        <Reveal still={still}>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-cyan-300/90 uppercase">
                <ScrambleText text="05 // CREDENTIALS VAULT" still={still} />
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-[2.65rem]">
                Verified certificates
              </h2>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-[10.5px] text-emerald-200 tabular-nums">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              <span>{certificates.length} SCANS LOADED · CLICK TO ZOOM &amp; VERIFY</span>
            </div>
          </div>
        </Reveal>

        {/* Filter Tabs */}
        <Reveal still={still} delay={0.05}>
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates">
            {categories.map((cat) => {
              const selectedTab = cat === tab;
              const count =
                cat === 'All'
                  ? certificates.length
                  : certificates.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedTab}
                  onClick={() => setTab(cat)}
                  data-cursor="FILTER"
                  className={`relative rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors ${
                    selectedTab
                      ? 'border-cyan-300/50 text-cyan-100'
                      : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-100'
                  }`}
                >
                  {selectedTab && (
                    <motion.span
                      layoutId="cert-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-cyan-400/15"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{cat}</span>
                    <span className="text-[9.5px] opacity-65 tabular-nums">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((cert, idx) => (
              <motion.figure
                key={cert.id}
                layout
                initial={still ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={still ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.34, ease: EASE_ARCHITECTURAL }}
              >
                <ScrollSlideCard
                  still={still}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  distance={44}
                  className="h-full"
                >
                  <TiltCard
                    asButton
                    still={still}
                    maxTilt={4.5}
                    cursorLabel="VIEW"
                    ariaLabel={`View certificate: ${cert.label}`}
                    onClick={() => setSelected(cert)}
                    className="group flex h-full flex-col overflow-hidden p-3"
                  >
                    {/* Real Rendered Certificate Preview Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.1] bg-white">
                      <img
                        src={assetUrl(`/certificates/${cert.file}`)}
                        alt={`${cert.label} certificate`}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      {cert.badge && (
                        <span
                          className="absolute left-2.5 top-2.5 rounded-full border px-2 py-0.5 font-mono text-[8.5px] font-semibold tracking-[0.12em] backdrop-blur-md"
                          style={{
                            borderColor: `${cert.accentHex}88`,
                            backgroundColor: 'rgba(5, 7, 11, 0.82)',
                            color: cert.accentHex,
                          }}
                        >
                          {cert.badge}
                        </span>
                      )}
                    </div>

                    <figcaption className="mt-3 flex flex-1 flex-col justify-between px-1 pb-0.5">
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400">
                          <span className="truncate">{cert.issuer}</span>
                          {cert.score && (
                            <span className="shrink-0 font-medium" style={{ color: cert.accentHex }}>
                              {cert.score.split(' ·')[0]}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-white group-hover:text-cyan-50">
                          {cert.label}
                        </h3>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[10px]">
                        <span className="text-slate-500">{cert.date ?? cert.category}</span>
                        <span className="inline-flex items-center gap-1 text-cyan-300">
                          View Cert <IconArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </figcaption>
                  </TiltCard>
                </ScrollSlideCard>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </ScrollDepthSection>

      {/* Enlarged Real Certificate Preview & Verification Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label={selected.label}
              className="glass-panel-strong relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-white/15 p-5 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.95)] sm:p-6"
            >
              {/* Header */}
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <span
                    className="font-mono text-[10px] tracking-[0.18em] uppercase"
                    style={{ color: selected.accentHex }}
                  >
                    {selected.code} // {selected.category}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                    {selected.label}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-slate-400">
                    {selected.issuer}
                    {selected.date ? ` · ${selected.date}` : ''}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate preview"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 hover:border-cyan-400/50 hover:text-white"
                >
                  <IconClose className="h-4 w-4" />
                </button>
              </div>

              {/* Full Crisp Certificate Photo */}
              <div className="overflow-hidden rounded-xl border border-white/15 bg-white shadow-inner">
                <img
                  src={assetUrl(`/certificates/${selected.file}`)}
                  alt={`${selected.label} full certificate`}
                  className="max-h-[55vh] w-full object-contain"
                />
              </div>

              {/* Details & Actions */}
              <div className="mt-5 space-y-3.5">
                {(selected.badge || selected.score) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {selected.badge && (
                      <span
                        className="rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em]"
                        style={{
                          borderColor: `${selected.accentHex}66`,
                          backgroundColor: `${selected.accentHex}1A`,
                          color: selected.accentHex,
                        }}
                      >
                        {selected.badge}
                      </span>
                    )}
                    {selected.score && (
                      <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-slate-200">
                        {selected.score}
                      </span>
                    )}
                  </div>
                )}

                {selected.details && (
                  <p className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 text-sm leading-relaxed text-slate-300">
                    {selected.details}
                  </p>
                )}

                {selected.credentialId && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#05070B]/80 px-4 py-2.5 font-mono text-xs">
                    <div className="min-w-0">
                      <div className="text-[9.5px] tracking-[0.16em] text-slate-500 uppercase">
                        Credential / Roll ID
                      </div>
                      <div className="mt-0.5 truncate text-slate-100">{selected.credentialId}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyCredential(selected.credentialId!)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1.5 text-[10.5px] text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      {copiedId ? (
                        <>
                          <IconCheck className="h-3.5 w-3.5 text-emerald-300" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <IconCopy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={assetUrl(`/certificates/${selected.file.replace(/\.png$/i, '.pdf')}`)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-400/15 px-4 py-2 font-mono text-xs font-medium text-cyan-100 transition-colors hover:border-cyan-300 hover:bg-cyan-400/25"
                  >
                    <span>Open Original PDF</span>
                    <IconExternal className="h-3.5 w-3.5" />
                  </a>

                  {selected.verifyUrl && (
                    <a
                      href={selected.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-400/15 px-4 py-2 font-mono text-xs font-medium text-emerald-100 transition-colors hover:border-emerald-300 hover:bg-emerald-400/25"
                    >
                      <span>Verify on Coursera</span>
                      <IconExternal className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
