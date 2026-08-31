export function LiveDot({ label = "LIVE" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.18em] text-apex-attack">
      <span className="live-dot h-1.5 w-1.5 rounded-full bg-apex-attack" />
      {label}
    </span>
  );
}
