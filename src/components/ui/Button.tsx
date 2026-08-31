import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "danger" | "quiet";

const STYLES: Record<Variant, string> = {
  primary:
    "border-apex-intel/40 bg-apex-intel/15 text-apex-intel hover:bg-apex-intel/25",
  ghost:
    "border-apex-border bg-transparent text-apex-text hover:bg-white/6",
  danger:
    "border-apex-defend/40 bg-apex-defend/10 text-apex-defend hover:bg-apex-defend/20",
  quiet:
    "border-transparent bg-white/4 text-apex-muted hover:bg-white/8 hover:text-apex-text",
};

export function Button({
  variant = "ghost",
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-sm border px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${STYLES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
