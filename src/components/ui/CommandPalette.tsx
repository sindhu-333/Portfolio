import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  about,
  contact,
  identity,
  projects,
  stack,
  timeline,
} from '../../data/portfolioData';
import { IconSearch, IconTerminal } from './Icons';

export interface PaletteCommand {
  id: string;
  group: string;
  label: string;
  hint?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  commands: PaletteCommand[];
  onClose: () => void;
  onNotify: (msg: string) => void;
}

interface TerminalLine {
  type: 'cmd' | 'out' | 'sys';
  text: string;
}

const INITIAL_TERMINAL: TerminalLine[] = [
  { type: 'sys', text: 'SGB Workbench Shell v1.0 — type "help" for available commands.' },
];

export default function CommandPalette({
  open,
  commands,
  onClose,
  onNotify,
}: CommandPaletteProps) {
  const [mode, setMode] = useState<'palette' | 'terminal'>('palette');
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const [termInput, setTermInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_TERMINAL);

  const searchRef = useRef<HTMLInputElement>(null);
  const termRef = useRef<HTMLInputElement>(null);
  const termEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIdx(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => {
      if (mode === 'palette') searchRef.current?.focus();
      else termRef.current?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, mode, onClose]);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const runCommand = (cmd: PaletteCommand) => {
    cmd.action();
    onClose();
  };

  const handlePaletteKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      runCommand(filtered[activeIdx]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const executeTerminal = (e: FormEvent) => {
    e.preventDefault();
    const raw = termInput.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    setTermInput('');

    if (cmd === 'clear') {
      setLines(INITIAL_TERMINAL);
      return;
    }
    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    let response = '';
    switch (cmd) {
      case 'help':
        response = [
          'Available commands:',
          '  whoami        — identity & education summary',
          '  education     — MCA & BCA details',
          '  ls projects   — list all projects & statuses',
          '  stack         — technology capability groups',
          '  ctf           — CTFs, assessments & hackathons',
          '  contact       — verified contact endpoints',
          '  clear / exit  — clear output or close modal',
        ].join('\n');
        break;
      case 'whoami':
        response = `${identity.name}\n${identity.roleLine}\n${identity.location}\nStatus: ${identity.availability}`;
        break;
      case 'education':
        response = about
          .filter((a) => a.code.startsWith('EDU'))
          .map((a) => `${a.label}: ${a.value} (${a.detail ?? ''})`)
          .join('\n');
        break;
      case 'ls projects':
      case 'projects':
        response = projects
          .map((p) => `${p.index}  [${p.status}]  ${p.title}`)
          .join('\n');
        break;
      case 'stack':
        response = stack.map((s) => `${s.group}: ${s.items.join(', ')}`).join('\n');
        break;
      case 'ctf':
      case 'ctfs':
      case 'achievements':
        response = timeline
          .map((t) => `${t.date.padEnd(10)} ${t.title} — ${t.description}`)
          .join('\n');
        break;
      case 'contact':
        response = `email: ${contact.email}\nphone: ${contact.phone}\ngithub: ${contact.github}\nlinkedin: ${contact.linkedin}`;
        onNotify('Contact endpoints printed in terminal');
        break;
      default:
        response = `command not found: ${raw}\nTry "help" to list valid commands.`;
    }

    setLines((prev) => [
      ...prev,
      { type: 'cmd', text: raw },
      { type: 'out', text: response },
    ]);
  };

  // Group filtered commands preserving order
  const grouped = useMemo(() => {
    const map = new Map<string, { cmd: PaletteCommand; flatIndex: number }[]>();
    filtered.forEach((cmd, idx) => {
      const list = map.get(cmd.group) ?? [];
      list.push({ cmd, flatIndex: idx });
      map.set(cmd.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/75 p-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette and terminal"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="glass-panel-strong flex max-h-[72vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border-white/15 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.95)]"
          >
            {/* Mode Switch Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 p-0.5 font-mono text-[10.5px]">
                <button
                  type="button"
                  onClick={() => setMode('palette')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                    mode === 'palette'
                      ? 'bg-cyan-400/20 text-cyan-100'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <IconSearch className="h-3 w-3" />
                  <span>Palette</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('terminal')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                    mode === 'terminal'
                      ? 'bg-violet-400/20 text-violet-100'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <IconTerminal className="h-3 w-3" />
                  <span>Terminal</span>
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 hover:text-white"
              >
                ESC
              </button>
            </div>

            {mode === 'palette' ? (
              <>
                <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
                  <IconSearch className="h-4 w-4 shrink-0 text-cyan-300/80" />
                  <input
                    ref={searchRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handlePaletteKey}
                    placeholder="Jump to section, open a case study, toggle FX..."
                    className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>

                <div className="flex-1 overflow-y-auto p-2">
                  {grouped.length === 0 ? (
                    <div className="py-10 text-center font-mono text-xs text-slate-500">
                      No matching commands. Try the Terminal tab!
                    </div>
                  ) : (
                    grouped.map(([groupName, entries]) => (
                      <div key={groupName} className="mb-2">
                        <div className="px-3 py-1.5 font-mono text-[9.5px] tracking-[0.2em] text-slate-500 uppercase">
                          {groupName}
                        </div>
                        {entries.map(({ cmd, flatIndex }) => {
                          const active = flatIndex === activeIdx;
                          return (
                            <button
                              key={cmd.id}
                              type="button"
                              onMouseEnter={() => setActiveIdx(flatIndex)}
                              onClick={() => runCommand(cmd)}
                              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                                active
                                  ? 'bg-cyan-400/14 text-cyan-50'
                                  : 'text-slate-300 hover:bg-white/[0.04]'
                              }`}
                            >
                              <span className="truncate">{cmd.label}</span>
                              {cmd.hint && (
                                <span className="ml-3 shrink-0 font-mono text-[10px] text-slate-500">
                                  {cmd.hint}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2 font-mono text-[10px] text-slate-500">
                  <span>↑↓ navigate · ↵ execute</span>
                  <span>{filtered.length} commands</span>
                </div>
              </>
            ) : (
              <div className="flex h-[380px] flex-col bg-[#04060A] font-mono text-xs">
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {lines.map((line, i) => (
                    <div key={i} className="whitespace-pre-wrap leading-relaxed">
                      {line.type === 'cmd' && (
                        <div className="text-cyan-300">
                          <span className="text-violet-400">sindhu@workbench</span>
                          <span className="text-slate-500">:~$ </span>
                          {line.text}
                        </div>
                      )}
                      {line.type === 'sys' && (
                        <div className="text-slate-500">{line.text}</div>
                      )}
                      {line.type === 'out' && (
                        <div className="text-slate-200">{line.text}</div>
                      )}
                    </div>
                  ))}
                  <div ref={termEndRef} />
                </div>

                <form
                  onSubmit={executeTerminal}
                  className="flex items-center gap-2 border-t border-white/10 px-4 py-3"
                >
                  <span className="shrink-0 text-violet-400">$</span>
                  <input
                    ref={termRef}
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder='type "help", "ls projects", "whoami"...'
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full bg-transparent text-xs text-white placeholder:text-slate-600 focus:outline-none"
                  />
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
