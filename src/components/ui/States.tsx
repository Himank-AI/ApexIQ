export function LoadingState({ label = "Acquiring feed" }: { label?: string }) {
  return (
    <div className="flex h-40 items-center justify-center text-[11px] tracking-[0.2em] text-apex-muted uppercase">
      {label}…
    </div>
  );
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex h-40 flex-col items-center justify-center gap-2 px-6 text-center">
      <p className="text-[11px] tracking-[0.2em] text-apex-muted uppercase">{title}</p>
      <p className="max-w-sm text-sm text-apex-muted">{detail}</p>
    </div>
  );
}

export function ErrorState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex h-40 flex-col items-center justify-center gap-2 border border-apex-defend/30 bg-apex-defend/5 px-6 text-center">
      <p className="text-[11px] tracking-[0.2em] text-apex-defend uppercase">{title}</p>
      <p className="max-w-sm text-sm text-apex-muted">{detail}</p>
    </div>
  );
}
