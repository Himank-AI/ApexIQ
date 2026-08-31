import { STRATEGY_COLORS } from "@/lib/constants/brand";
import type { LapStrategy } from "@/types/strategy";

export function StrategyTimeline({ plan, currentLap }: { plan: LapStrategy[]; currentLap: number }) {
  return (
    <ol className="space-y-2">
      {plan.map((row) => {
        const color = STRATEGY_COLORS[row.action];
        const current = row.lap === currentLap;
        return (
          <li
            key={row.lap}
            className={`flex items-center gap-4 rounded-sm border px-3 py-2 ${
              current ? "border-white/20 bg-white/4" : "border-transparent bg-black/20"
            }`}
          >
            <span className="num w-14 text-xs text-apex-muted">LAP {row.lap}</span>
            <span
              className="w-24 text-[11px] font-medium tracking-[0.16em]"
              style={{ color: color.fg }}
            >
              {row.action}
            </span>
            <span className="flex-1 text-sm text-apex-muted">{row.note}</span>
          </li>
        );
      })}
    </ol>
  );
}
