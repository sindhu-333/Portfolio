import type { SectionId } from '../../hooks/useActiveSection';

interface TelemetryRailProps {
  activeSection: SectionId;
  scrollPercent: number;
  webglOk: boolean;
  still: boolean;
  accentHex: string;
  domainLabel: string;
}

const SECTION_META: Record<SectionId, { index: string; label: string }> = {
  top: { index: '00', label: 'CORE' },
  about: { index: '01', label: 'PROFILE' },
  stack: { index: '02', label: 'STACK' },
  projects: { index: '03', label: 'PROJECTS' },
  achievements: { index: '04', label: 'TIMELINE' },
  certificates: { index: '05', label: 'VAULT' },
  contact: { index: '06', label: 'CONTACT' },
};

export function TelemetryRail({
  activeSection,
  scrollPercent,
  webglOk,
  still,
  accentHex,
  domainLabel,
}: TelemetryRailProps) {
  const meta = SECTION_META[activeSection];

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-6 bottom-5 z-30 hidden items-end justify-between font-mono text-[10px] tracking-[0.18em] text-slate-500 xl:flex"
    >
      {/* Left section indicator */}
      <div className="flex items-center gap-3 rounded-full border border-white/[0.08] bg-[#05070B]/70 px-3.5 py-1.5 backdrop-blur-md">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: accentHex, boxShadow: `0 0 8px ${accentHex}` }}
        />
        <span className="text-slate-300 tabular-nums">
          {meta.index} / 06
        </span>
        <span className="text-slate-600">//</span>
        <span>{meta.label}</span>
        <span className="text-slate-600">·</span>
        <span className="text-slate-400 uppercase">{domainLabel}</span>
      </div>

      {/* Right system telemetry */}
      <div className="flex items-center gap-3 rounded-full border border-white/[0.08] bg-[#05070B]/70 px-3.5 py-1.5 backdrop-blur-md">
        <span className="flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              webglOk ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          <span>{webglOk ? 'WEBGL' : '2D_BP'}</span>
        </span>
        <span className="text-slate-600">|</span>
        <span>{still ? 'STILL' : '60FPS'}</span>
        <span className="text-slate-600">|</span>
        <span className="min-w-[3.2ch] text-right text-slate-300 tabular-nums">
          {String(scrollPercent).padStart(3, '0')}%
        </span>
      </div>
    </div>
  );
}
