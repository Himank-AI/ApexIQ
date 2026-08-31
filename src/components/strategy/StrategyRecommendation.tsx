"use client";

import Link from "next/link";
import { StrategyMetrics } from "@/components/strategy/StrategyMetrics";
import { STRATEGY_COLORS } from "@/lib/constants/brand";
import type { StrategyRecommendation } from "@/types/strategy";

export function StrategyRecommendationCard({
  recommendation,
}: {
  recommendation: StrategyRecommendation;
}) {
  const color = STRATEGY_COLORS[recommendation.action];

  return (
    <article
      className="strategy-enter flex h-full flex-col rounded-md border bg-apex-surface p-4"
      style={{ borderColor: color.border, boxShadow: `inset 0 1px 0 ${color.border}` }}
      aria-live="polite"
    >
      <p className="text-[10px] tracking-[0.28em] text-apex-muted uppercase">
        ApexIQ recommendation
      </p>
      <p
        className="font-display mt-3 text-5xl font-semibold tracking-[0.12em] sm:text-6xl"
        style={{ color: color.fg }}
      >
        {recommendation.action}
      </p>
      <p className="mt-2 text-sm text-apex-muted">{recommendation.title}</p>
      <StrategyMetrics recommendation={recommendation} />
      <p className="mt-4 border-l-2 pl-3 text-sm leading-relaxed text-apex-text" style={{ borderColor: color.fg }}>
        “{recommendation.summary}”
      </p>
      <p className="mt-3 text-[10px] tracking-[0.16em] text-apex-muted uppercase">
        Source · {recommendation.source === "heuristic" ? "Heuristic engine (MVP)" : "Optimization engine"}
      </p>
      <Link
        href="/strategy"
        className="mt-4 inline-flex w-fit items-center rounded-sm border border-apex-border px-3 py-1.5 text-[11px] tracking-[0.16em] text-apex-text uppercase hover:bg-white/6"
      >
        View strategy
      </Link>
    </article>
  );
}

export { StrategyRecommendationCard as StrategyRecommendation };
