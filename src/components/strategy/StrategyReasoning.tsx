import type { StrategyRecommendation } from "@/types/strategy";

export function StrategyReasoning({ recommendation }: { recommendation: StrategyRecommendation }) {
  return (
    <section className="rounded-md border border-apex-border bg-apex-raised/60 p-4">
      <p className="text-[10px] tracking-[0.22em] text-apex-muted uppercase">
        Why {recommendation.action}?
      </p>
      <ul className="mt-3 space-y-1.5 text-sm">
        {recommendation.why.map((factor) => (
          <li key={factor.label} className="flex justify-between gap-4 text-apex-text">
            <span className="text-apex-muted">
              {factor.polarity === "positive" ? "+" : factor.polarity === "negative" ? "–" : "·"}{" "}
              {factor.label}
            </span>
            <span className="num">{factor.value}</span>
          </li>
        ))}
      </ul>
      {recommendation.risks.length > 0 ? (
        <div className="mt-4 border-t border-apex-border pt-3">
          <p className="text-[10px] tracking-[0.18em] text-apex-defend uppercase">Risk</p>
          <ul className="mt-2 space-y-1 text-sm text-apex-muted">
            {recommendation.risks.map((risk) => (
              <li key={risk.label}>
                – {risk.label} {risk.value}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
