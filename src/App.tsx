import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import {
  contact,
  type DomainId,
  domainPresets,
  identity,
  projects,
  timeline,
} from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotionPref } from './hooks/useReducedMotionPref';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { Preloader } from './components/layout/Preloader';
import { TelemetryRail } from './components/layout/TelemetryRail';
import { CustomCursor } from './components/motion/CustomCursor';
import { AboutSection } from './components/sections/AboutSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { CertificatesSection } from './components/sections/CertificatesSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { StackSection } from './components/sections/StackSection';
import CommandPalette, { type PaletteCommand } from './components/ui/CommandPalette';
import { AchievementDrawer } from './components/ui/AchievementDrawer';
import { ProjectDrawer } from './components/ui/ProjectDrawer';
import { Toast } from './components/ui/Toast';
import { assetUrl } from './utils/assetUrl';

export default function App() {
  const [still, setStill] = useReducedMotionPref();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedAchievementId, setSelectedAchievementId] = useState<string | null>(null);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );
  const selectedAchievement = useMemo(
    () => timeline.find((t) => t.id === selectedAchievementId) ?? null,
    [selectedAchievementId]
  );
  const [activeDomainId, setActiveDomainId] = useState<DomainId>('fullstack');
  const [webglOk, setWebglOk] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [, setBootDone] = useState(false);

  const { activeSection, scrollPercent } = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const activeDomain = useMemo(
    () => domainPresets.find((d) => d.id === activeDomainId) ?? domainPresets[0],
    [activeDomainId]
  );

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  // Smooth scrolling via Lenis (disabled automatically when motion is reduced)
  useEffect(() => {
    if (still) return;
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      smoothWheel: true,
    });
    return () => lenis.destroy();
  }, [still]);

  // Global keyboard shortcuts (Cmd/Ctrl+K for palette)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const copyContact = useCallback(
    (label: string, value: string) => {
      navigator.clipboard
        .writeText(value)
        .then(() => notify(`${label} copied to clipboard`))
        .catch(() => notify(value));
    },
    [notify]
  );

  const commands = useMemo<PaletteCommand[]>(() => {
    const navItems: PaletteCommand[] = [
      { id: 'nav-top', group: 'Navigate', label: 'Hero & 3D Core', hint: '00' },
      { id: 'nav-about', group: 'Navigate', label: 'About & Engineering Mindset', hint: '01' },
      { id: 'nav-stack', group: 'Navigate', label: 'Tech Stack Matrix', hint: '02' },
      { id: 'nav-projects', group: 'Navigate', label: 'Projects Case-Study Lab', hint: '03' },
      { id: 'nav-achievements', group: 'Navigate', label: 'CTFs & Achievements', hint: '04' },
      { id: 'nav-certificates', group: 'Navigate', label: 'Certificates Vault', hint: '05' },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact & Direct Endpoints', hint: '06' },
    ].map((item) => ({
      ...item,
      action: () => {
        const target = item.id.replace('nav-', '');
        document.getElementById(target)?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
      },
    }));

    const projectItems: PaletteCommand[] = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Open Case Study',
      label: proj.title,
      hint: proj.status,
      action: () => setSelectedProjectId(proj.id),
    }));

    const domainItems: PaletteCommand[] = domainPresets.map((d) => ({
      id: `dom-${d.id}`,
      group: '3D Core Mode',
      label: `Shift core → ${d.label}`,
      hint: d.code,
      action: () => {
        setActiveDomainId(d.id);
        notify(`Core shifted to ${d.label}`);
      },
    }));

    const utilityItems: PaletteCommand[] = [
      {
        id: 'util-motion',
        group: 'Quick Actions',
        label: still ? 'Enable Motion & 3D Effects' : 'Reduce Motion (Still Mode)',
        hint: still ? 'OFF' : 'ON',
        action: () => {
          setStill((v) => !v);
          notify(still ? 'Motion effects enabled' : 'Reduced motion mode enabled');
        },
      },
      {
        id: 'util-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: contact.email,
        action: () => copyContact('Email', contact.email),
      },
      {
        id: 'util-phone',
        group: 'Quick Actions',
        label: 'Copy Phone Number',
        hint: contact.phone,
        action: () => copyContact('Phone', contact.phone),
      },
      {
        id: 'util-github',
        group: 'Quick Actions',
        label: 'Copy GitHub URL',
        hint: 'LINK',
        action: () => copyContact('GitHub', contact.github),
      },
      {
        id: 'util-linkedin',
        group: 'Quick Actions',
        label: 'Copy LinkedIn URL',
        hint: 'LINK',
        action: () => copyContact('LinkedIn', contact.linkedin),
      },
      {
        id: 'util-resume',
        group: 'Quick Actions',
        label: 'Download Resume PDF',
        hint: 'PDF',
        action: () => {
          const a = document.createElement('a');
          a.href = assetUrl(identity.resumePath);
          a.download = 'resume.pdf';
          a.click();
          notify('Downloading resume.pdf');
        },
      },
    ];

    return [...navItems, ...projectItems, ...domainItems, ...utilityItems];
  }, [copyContact, notify, setStill, still]);

  return (
    <div className="relative min-h-screen bg-[#04060D] text-[#EEF2F7]">
      {/* Fixed living midnight-indigo aurora & dot-constellation backdrop */}
      <div
        aria-hidden
        className="bg-blueprint-grid pointer-events-none fixed inset-0 z-0 opacity-85"
      />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Domain-tinted primary nebula */}
        <div
          className="aurora-orb-1 absolute -left-[12%] -top-[14%] h-[46rem] w-[46rem] rounded-full blur-[140px] opacity-30 transition-colors duration-1000"
          style={{ backgroundColor: activeDomain.primaryHex }}
        />
        {/* Deep violet atmospheric glow */}
        <div
          className="aurora-orb-2 absolute -right-[10%] top-[28%] h-[42rem] w-[42rem] rounded-full bg-indigo-600/35 blur-[150px]"
        />
        {/* Bottom teal/amber harmonic glow */}
        <div
          className="aurora-orb-3 absolute -bottom-[16%] left-[24%] h-[38rem] w-[38rem] rounded-full blur-[145px] opacity-22 transition-colors duration-1000"
          style={{ backgroundColor: activeDomain.secondaryHex }}
        />
        {/* Crisp top radial light wash */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(56,189,248,0.11),transparent_70%)]" />
      </div>
      {/* Ultra-subtle procedural film grain */}
      <div
        aria-hidden
        className="bg-film-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.032]"
      />
      {/* Edge vignette for crisp contrast */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(2,4,10,0.82)_100%)]"
      />

      {/* Scroll-progress laser hairline */}
      <motion.div
        aria-hidden
        style={{
          scaleX: progressScale,
          backgroundImage: `linear-gradient(90deg, ${activeDomain.primaryHex}, ${activeDomain.secondaryHex})`,
        }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left"
      />

      <Preloader still={still} onDone={() => setBootDone(true)} />
      <CustomCursor enabled={!still && !paletteOpen && !selectedProject && !selectedAchievement} />

      <Navbar
        activeSection={activeSection}
        still={still}
        accentHex={activeDomain.primaryHex}
        onToggleMotion={() => {
          setStill((v) => !v);
          notify(still ? 'Motion effects enabled' : 'Reduced motion mode enabled');
        }}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection
          still={still}
          activeDomain={activeDomain}
          onSelectDomain={(id) => {
            setActiveDomainId(id);
            const chosen = domainPresets.find((d) => d.id === id);
            if (chosen) notify(`Core shifted to ${chosen.label}`);
          }}
          onOpenPalette={() => setPaletteOpen(true)}
          onWebglStatus={setWebglOk}
        />

        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <AboutSection still={still} />

        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <StackSection still={still} />

        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ProjectsSection still={still} onSelectProject={(p) => setSelectedProjectId(p.id)} />

        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <AchievementsSection
          still={still}
          onSelectEntry={(e) => setSelectedAchievementId(e.id)}
        />

        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <CertificatesSection still={still} />

        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ContactSection still={still} onNotify={notify} />
      </main>

      <Footer still={still} onOpenPalette={() => setPaletteOpen(true)} />

      <TelemetryRail
        activeSection={activeSection}
        scrollPercent={scrollPercent}
        webglOk={webglOk}
        still={still}
        accentHex={activeDomain.primaryHex}
        domainLabel={activeDomain.shortLabel}
      />

      <ProjectDrawer
        project={selectedProject}
        still={still}
        onClose={() => setSelectedProjectId(null)}
      />

      <AchievementDrawer
        entry={selectedAchievement}
        still={still}
        onClose={() => setSelectedAchievementId(null)}
      />

      <CommandPalette
        open={paletteOpen}
        commands={commands}
        onClose={() => setPaletteOpen(false)}
        onNotify={notify}
      />

      <Toast message={toastMsg} />
    </div>
  );
}
