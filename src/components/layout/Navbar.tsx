import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { identity } from '../../data/portfolioData';
import type { SectionId } from '../../hooks/useActiveSection';
import { ScrambleText } from '../motion/ScrambleText';
import { IconClose, IconCommand, IconMenu, IconSpark } from '../ui/Icons';

interface NavbarProps {
  activeSection: SectionId;
  still: boolean;
  onToggleMotion: () => void;
  onOpenPalette: () => void;
  accentHex: string;
}

const NAV_ITEMS: { id: SectionId; label: string; code: string }[] = [
  { id: 'about', label: 'About', code: '01' },
  { id: 'stack', label: 'Stack', code: '02' },
  { id: 'projects', label: 'Projects', code: '03' },
  { id: 'achievements', label: 'CTFs', code: '04' },
  { id: 'certificates', label: 'Vault', code: '05' },
  { id: 'contact', label: 'Contact', code: '06' },
];

export function Navbar({
  activeSection,
  still,
  onToggleMotion,
  onOpenPalette,
  accentHex,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: SectionId) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3.5 md:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 md:px-4 ${
          scrolled
            ? 'glass-panel-strong border-white/12 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.85)]'
            : 'border-white/[0.06] bg-[#05070B]/45 backdrop-blur-md'
        }`}
      >
        {/* Monogram Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
          }}
          data-cursor="TOP"
          className="group flex items-center gap-2.5 rounded-full pl-1 pr-2 py-1"
        >
          <span
            className="grid h-7 w-7 place-items-center rounded-full border font-mono text-[10px] font-semibold tracking-wider transition-colors"
            style={{
              borderColor: `${accentHex}66`,
              color: accentHex,
              backgroundColor: `${accentHex}14`,
            }}
          >
            {identity.monogram}
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.14em] text-slate-300 transition-colors group-hover:text-white sm:inline">
            SINDHU.DEV
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  data-cursor="GOTO"
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.08]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span className="text-[9px] text-cyan-400/75">{item.code}</span>
                    <ScrambleText text={item.label} still={still} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={still ? 'Enable motion animations' : 'Reduce motion animations'}
            title={still ? 'Turn motion on' : 'Reduce motion'}
            data-cursor="MODE"
            className={`hidden h-8 items-center gap-1.5 rounded-full border px-2.5 font-mono text-[10px] tracking-[0.14em] transition-colors sm:inline-flex ${
              still
                ? 'border-amber-400/40 bg-amber-400/10 text-amber-200'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
            }`}
          >
            <IconSpark className="h-3.5 w-3.5" />
            <span>{still ? 'STILL' : 'FX'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            data-cursor="CMD"
            className="inline-flex h-8 items-center gap-2 rounded-full border px-3 font-mono text-[11px] transition-colors"
            style={{
              borderColor: `${accentHex}55`,
              backgroundColor: `${accentHex}16`,
              color: '#F1F5F9',
            }}
            aria-label="Open command palette"
          >
            <IconCommand className="h-3.5 w-3.5" style={{ color: accentHex }} />
            <span className="hidden sm:inline">Palette</span>
            <kbd className="rounded bg-black/40 px-1.5 py-0.5 text-[9px] text-slate-200">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-200 lg:hidden"
          >
            {menuOpen ? <IconClose className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-panel-strong mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden"
          >
            <ul className="grid gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(item.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                        active
                          ? 'bg-cyan-400/15 text-cyan-100'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] text-slate-500">{item.code}</span>
                    </button>
                  </li>
                );
              })}
              <li className="mt-1 border-t border-white/10 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onToggleMotion();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-slate-300"
                >
                  <span>Motion Effects</span>
                  <span className={still ? 'text-amber-300' : 'text-cyan-300'}>
                    {still ? 'REDUCED' : 'ACTIVE'}
                  </span>
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
