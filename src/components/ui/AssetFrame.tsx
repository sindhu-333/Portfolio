import { useState } from 'react';
import { assetUrl } from '../../utils/assetUrl';
import { IconImage } from './Icons';

interface AssetFrameProps {
  src: string;
  alt: string;
  slotCode: string;
  slotLabel: string;
  hint?: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  onLoadedClick?: () => void;
}

/**
 * Intentional blueprint dossier placeholder that cleanly transitions into
 * the real image once placed inside `public/`. Never displays a broken icon.
 */
export function AssetFrame({
  src,
  alt,
  slotCode,
  slotLabel,
  hint,
  className = '',
  imgClassName = 'object-cover',
  aspectClassName = 'aspect-square',
  onLoadedClick,
}: AssetFrameProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#060911] ${aspectClassName} ${className}`}
    >
      {/* Blueprint corner crosshairs */}
      <span aria-hidden className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-cyan-400/50" />
      <span aria-hidden className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-cyan-400/50" />
      <span aria-hidden className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-cyan-400/50" />
      <span aria-hidden className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-cyan-400/50" />

      {/* Fallback blueprint slot */}
      {status !== 'loaded' && (
        <div className="blueprint-scan absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cyan-400/10 to-transparent animate-scan-sweep" />
          <div className="relative z-10 mb-2.5 grid h-10 w-10 place-items-center rounded-lg border border-dashed border-cyan-400/40 bg-cyan-400/[0.06] text-cyan-300/80">
            <IconImage className="h-4.5 w-4.5" />
          </div>
          <span className="relative z-10 font-mono text-[10px] tracking-[0.2em] text-cyan-300/90 uppercase">
            {slotCode}
          </span>
          <span className="relative z-10 mt-1 text-xs font-medium text-slate-300">
            {slotLabel}
          </span>
          {hint && (
            <span className="relative z-10 mt-1.5 font-mono text-[9.5px] text-slate-500">
              {hint}
            </span>
          )}
        </div>
      )}

      {/* Real image fades in seamlessly if present */}
      {status !== 'missing' && (
        <img
          src={assetUrl(src)}
          alt={alt}
          loading="lazy"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('missing')}
          onClick={status === 'loaded' ? onLoadedClick : undefined}
          className={`absolute inset-0 h-full w-full transition-all duration-500 ${imgClassName} ${
            status === 'loaded'
              ? 'opacity-100 group-hover:scale-[1.03]'
              : 'pointer-events-none opacity-0'
          }`}
        />
      )}

      {/* Subtle hover scanline when loaded */}
      {status === 'loaded' && (
        <div
          aria-hidden
          className="blueprint-scan pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
    </div>
  );
}
