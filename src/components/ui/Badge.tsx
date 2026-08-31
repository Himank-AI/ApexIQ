import type { StrategyAction } from "@/types/strategy";
import { STRATEGY_COLORS } from "@/lib/constants/brand";

export function Badge({
  action,
  children,
}: {
  action?: StrategyAction;
  children: string;
}) {
  const color = action ? STRATEGY_COLORS[action] : null;
  return (
    <span
      className="inline-flex items-center rounded-sm border px-2 py-0.5 text-[10px] font-medium tracking-[0.16em] uppercase"
      style={
        color
          ? { color: color.fg, background: color.bg, borderColor: color.border }
          : {
              color: "var(--apex-muted)",
              background: "transparent",
              borderColor: "var(--apex-border)",
            }
      }
    >
      {children}
    </span>
  );
}
