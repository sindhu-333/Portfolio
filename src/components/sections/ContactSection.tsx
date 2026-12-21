import { type FormEvent, useState } from 'react';
import { contact, identity } from '../../data/portfolioData';
import { MagneticButton } from '../motion/MagneticButton';
import { Reveal } from '../motion/Reveal';
import { ScrambleText } from '../motion/ScrambleText';
import { ScrollDepthSection, ScrollSlideCard } from '../motion/ScrollChoreography';
import { TiltCard } from '../motion/TiltCard';
import { IconCheck, IconCopy, IconExternal, IconSend } from '../ui/Icons';

interface ContactSectionProps {
  still: boolean;
  onNotify: (msg: string) => void;
}

export function ContactSection({ still, onNotify }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [draftOpened, setDraftOpened] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') ?? '');
    const email = String(form.get('email') ?? '');
    const message = String(form.get('message') ?? '');

    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Portfolio inquiry from ${name}`
    )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
    window.location.href = mailto;
    setDraftOpened(true);
    onNotify('Email draft prepared in your mail client');
  };

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(`${key.charAt(0).toUpperCase() + key.slice(1)} copied to clipboard`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify(value);
    }
  };

  const contactEntries = [
    { key: 'email', label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { key: 'phone', label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, '')}` },
    { key: 'github', label: 'GitHub', value: contact.github, href: contact.github },
    { key: 'linkedin', label: 'LinkedIn', value: contact.linkedin, href: contact.linkedin },
  ];

  return (
    <section id="contact" className="section-shell pb-28">
      <ScrollDepthSection still={still}>
      <Reveal still={still}>
        <div className="mb-10">
          <p className="font-mono text-[11px] tracking-[0.22em] text-cyan-300/90 uppercase">
            <ScrambleText text="06 // ESTABLISH CONNECTION" still={still} />
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-[2.65rem]">
            Let&apos;s build something durable.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
            Open to SDE, full-stack, and AI-security engineering roles, collaborations, and interesting technical problems.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Form Card — slides in from left */}
        <ScrollSlideCard still={still} direction="left" distance={64}>
          <TiltCard still={still} maxTilt={2.5} className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block font-mono text-[10.5px] tracking-[0.14em] text-slate-400 uppercase">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="workbench-input"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block font-mono text-[10.5px] tracking-[0.14em] text-slate-400 uppercase">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@domain.com"
                    className="workbench-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block font-mono text-[10.5px] tracking-[0.14em] text-slate-400 uppercase">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  placeholder="Tell me about the role, system, or idea..."
                  className="workbench-input resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  still={still}
                  cursorLabel="SEND"
                >
                  <IconSend className="h-4 w-4" />
                  <span>Open Email Draft</span>
                </MagneticButton>

                {draftOpened && (
                  <span className="font-mono text-[11px] text-emerald-300">
                    ✓ Draft handed off to mail client
                  </span>
                )}
              </div>
            </form>
          </TiltCard>
        </ScrollSlideCard>

        {/* Direct Endpoints Card — slides in from right */}
        <ScrollSlideCard still={still} direction="right" distance={64}>
          <div className="flex h-full flex-col gap-4">
            <TiltCard still={still} maxTilt={3} className="flex-1 p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-slate-500">
                <span>DIRECT_ENDPOINTS</span>
                <span className="text-emerald-300/90">● VERIFIED</span>
              </div>

              <div className="space-y-3">
                {contactEntries.map((entry) => {
                  const isCopied = copiedKey === entry.key;
                  return (
                    <div
                      key={entry.key}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#05070B]/65 p-3.5 transition-colors hover:border-cyan-400/35"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                          {entry.label}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-xs text-slate-200">
                          {entry.value}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => copyValue(entry.key, entry.value)}
                          aria-label={`Copy ${entry.label}`}
                          data-cursor="COPY"
                          className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
                        >
                          {isCopied ? (
                            <IconCheck className="h-3.5 w-3.5 text-emerald-300" />
                          ) : (
                            <IconCopy className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <a
                          href={entry.href}
                          target={entry.key === 'email' || entry.key === 'phone' ? undefined : '_blank'}
                          rel={entry.key === 'email' || entry.key === 'phone' ? undefined : 'noreferrer'}
                          aria-label={`Open ${entry.label}`}
                          data-cursor="OPEN"
                          className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
                        >
                          <IconExternal className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

            </TiltCard>

            <div className="glass-panel flex items-center justify-between rounded-2xl px-5 py-4 font-mono text-[11px] text-slate-400">
              <span>BASE // {identity.location}</span>
              <span className="text-emerald-300">● AVAILABLE</span>
            </div>
          </div>
        </ScrollSlideCard>
      </div>
      </ScrollDepthSection>
    </section>
  );
}
