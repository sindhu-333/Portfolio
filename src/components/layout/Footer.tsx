import { identity } from '../../data/portfolioData';
import { MagneticButton } from '../motion/MagneticButton';
import { IconArrowUp, IconCommand } from '../ui/Icons';

interface FooterProps {
  still: boolean;
  onOpenPalette: () => void;
}

export function Footer({ still, onOpenPalette }: FooterProps) {
  return (
    <footer className="relative border-t border-white/[0.07] bg-[#04060a]/80 px-5 pb-12 pt-10 md:px-10 xl:pb-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-slate-300 uppercase">
            {identity.name}
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-slate-500">
            Crafted with React 19 · Three.js GLSL · Framer Motion · Lenis
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenPalette}
            data-cursor="CMD"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            <IconCommand className="h-3.5 w-3.5" />
            <span>⌘K / Ctrl+K for palette &amp; terminal</span>
          </button>

          <MagneticButton
            variant="ghost"
            still={still}
            onClick={() => window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })}
            cursorLabel="TOP"
            className="!px-4 !py-2 font-mono text-[11px]"
          >
            <IconArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
