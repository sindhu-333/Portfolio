import {
  about,
  domainPresets,
  identity,
  mindsetPillars,
  photos,
  softSkills,
} from '../../data/portfolioData';
import { Reveal } from '../motion/Reveal';
import { ScrambleText } from '../motion/ScrambleText';
import { ScrollDepthSection, ScrollSlideCard } from '../motion/ScrollChoreography';
import { TiltCard } from '../motion/TiltCard';
import { AssetFrame } from '../ui/AssetFrame';

interface AboutSectionProps {
  still: boolean;
}

export function AboutSection({ still }: AboutSectionProps) {
  return (
    <section id="about" className="section-shell">
      <ScrollDepthSection still={still}>
      <Reveal still={still}>
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-cyan-300/90 uppercase">
              <ScrambleText text="01 // PROFILE & MINDSET" still={still} />
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-[2.65rem] md:leading-[1.08]">
              I build whole systems, not just CRUD screens.
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.12em] text-slate-500">
            {identity.location}
          </p>
        </div>
      </Reveal>

      {/* Bento Grid */}
      <div className="grid gap-4 md:grid-cols-12">
        {/* Profile Photo Blueprint Dossier Slot — glides from left */}
        <ScrollSlideCard still={still} direction="left" distance={64} className="md:col-span-4 md:row-span-2">
          <TiltCard still={still} maxTilt={4} className="flex h-full flex-col p-3.5">
            <AssetFrame
              src={photos[0]}
              alt={identity.name}
              slotCode="ASSET_SLOT // PHOTO"
              slotLabel="Profile Portrait"
              hint="Drop public/images/profile-placeholder.jpg"
              aspectClassName="aspect-[4/5] md:flex-1 md:aspect-auto min-h-[280px]"
              imgClassName="object-cover object-[50%_26%]"
            />
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.14em] text-slate-400">
              <span>{identity.name.toUpperCase()}</span>
              <span className="text-emerald-300">● VERIFIED</span>
            </div>
          </TiltCard>
        </ScrollSlideCard>

        {/* Credential & Focus Cards — glide alternately from right with zoom */}
        {about.map((item, idx) => (
          <ScrollSlideCard
            key={item.code}
            still={still}
            direction={idx % 2 === 0 ? 'right' : 'up'}
            distance={58}
            className="md:col-span-4"
          >
            <TiltCard
              still={still}
              maxTilt={5}
              className="flex h-full flex-col justify-between p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
                  {item.code}
                </span>
                {item.detail && (
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-200 tabular-nums">
                    {item.detail}
                  </span>
                )}
              </div>
              <div className="mt-5">
                <h3 className="text-lg font-bold text-white">{item.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.value}</p>
              </div>
            </TiltCard>
          </ScrollSlideCard>
        ))}

        {/* Engineering Mindset Pillars — horizontal alternating sweep */}
        <div className="md:col-span-12">
          <div className="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mindsetPillars.map((pillar, pIdx) => {
              const preset = domainPresets.find((d) => d.id === pillar.domain);
              return (
                <ScrollSlideCard
                  key={pillar.index}
                  still={still}
                  direction={pIdx % 2 === 0 ? 'left' : 'right'}
                  distance={46}
                >
                  <TiltCard
                    still={still}
                    maxTilt={5}
                    spotRgb={preset?.rgbTuple ?? '34, 211, 238'}
                    className="h-full p-5"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                      <span style={{ color: preset?.primaryHex ?? '#22D3EE' }}>
                        PILLAR_{pillar.index}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: preset?.primaryHex ?? '#22D3EE' }}
                      />
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </TiltCard>
                </ScrollSlideCard>
              );
            })}
          </div>
        </div>

        {/* Soft Skills Strip */}
        <Reveal still={still} delay={0.14} className="md:col-span-12">
          <div className="glass-panel flex flex-wrap items-center gap-2 rounded-2xl px-5 py-4">
            <span className="mr-2 font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
              Working Style //
            </span>
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
      </ScrollDepthSection>
    </section>
  );
}
