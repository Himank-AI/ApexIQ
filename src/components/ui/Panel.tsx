import type { ReactNode } from "react";

export function Panel({
  title,
  eyebrow,
  action,
  children,
  className = "",
  padded = true,
}: {
  title?: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section
      className={`flex min-h-0 flex-col overflow-hidden rounded-md border border-apex-border bg-apex-surface/90 ${className}`}
    >
      {(eyebrow || title || action) && (
        <header className="flex items-center justify-between gap-3 border-b border-apex-border px-4 py-2.5">
          <div className="min-w-0">
            {eyebrow ? (
              <p className="text-[10px] tracking-[0.22em] text-apex-muted uppercase">{eyebrow}</p>
            ) : null}
            {title ? (
              <h2 className="font-display text-sm font-medium tracking-[0.08em] text-apex-text">
                {title}
              </h2>
            ) : null}
          </div>
          {action}
        </header>
      )}
      <div className={`min-h-0 flex-1 ${padded ? "p-4" : ""}`}>{children}</div>
    </section>
  );
}
