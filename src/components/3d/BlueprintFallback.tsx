export function BlueprintFallback({ primaryHex = '#22D3EE' }: { primaryHex?: string }) {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden">
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div
          className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed opacity-45"
          style={{ borderColor: primaryHex }}
        />
        <div className="animate-orbit-rev absolute inset-6 rounded-full border border-violet-400/35" />
        <div
          className="animate-pulse-ring absolute inset-16 rounded-full border opacity-60"
          style={{
            borderColor: primaryHex,
            boxShadow: `0 0 60px -12px ${primaryHex}88 inset, 0 0 40px -10px ${primaryHex}55`,
          }}
        />
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center font-mono text-[10px] tracking-[0.22em] text-slate-400">
            <div className="text-cyan-300">CORE // 2D</div>
            <div className="mt-1 opacity-70">BLUEPRINT MODE</div>
          </div>
        </div>
      </div>
    </div>
  );
}
