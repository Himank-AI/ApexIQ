import { METRIC_TOOLTIPS } from "@/lib/constants/brand";
import { Tooltip } from "@/components/ui/Tooltip";
import type { StrategyRecommendation } from "@/types/strategy";

export function StrategyMetrics({ recommendation }: { recommendation: StrategyRecommendation }) {
  const items = [
    {
      label: "Overtake opportunity",
      value: `${recommendation.overtakeProbabilityPct}%`,
      hint: METRIC_TOOLTIPS.overtakeProbability,
    },
    {
      label: "Energy cost",
      value: `${recommendation.energyCostPct.toFixed(1)}%`,
      hint: METRIC_TOOLTIPS.energyCost,
    },
    {
      label: "Confidence",
      value: `${recommendation.confidencePct}%`,
      hint: METRIC_TOOLTIPS.confidence,
    },
  ];

  return (
    <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-apex-border py-4">
      {items.map((item) => (
        <div key={item.label}>
          <Tooltip content={item.hint}>
            <dt className="text-[10px] leading-tight tracking-[0.12em] text-apex-muted uppercase">
              {item.label}
            </dt>
          </Tooltip>
          <dd className="num mt-1 text-xl text-apex-text">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
