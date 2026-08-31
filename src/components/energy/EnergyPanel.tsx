"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { METRIC_TOOLTIPS } from "@/lib/constants/brand";
import { Metric } from "@/components/ui/Metric";
import { Panel } from "@/components/ui/Panel";
import type { EnergyLapSample, EnergyState } from "@/types/race";

export function EnergyPanel({ energy, history }: { energy: EnergyState; history: EnergyLapSample[] }) {
  return (
    <Panel eyebrow="Energy intelligence" title="Battery window">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Metric label="Current energy" value={`${energy.currentPct.toFixed(1)}`} unit="%" tone="intel" />
        <Metric
          label="Projected finish"
          value={`${energy.projectedFinishPct >= 0 ? "+" : ""}${energy.projectedFinishPct.toFixed(1)}`}
          unit="%"
          hint={METRIC_TOOLTIPS.projectedFinish}
          tone={energy.projectedFinishPct >= 0 ? "attack" : "defend"}
        />
        <Metric
          label="Energy reserve"
          value={`${energy.reservePct >= 0 ? "+" : ""}${energy.reservePct.toFixed(1)}`}
          unit="%"
          hint={METRIC_TOOLTIPS.energyReserve}
          tone={energy.reservePct >= 3 ? "attack" : "conserve"}
        />
        <Metric
          label="Current consumption"
          value={energy.consumptionKwhPerLap.toFixed(2)}
          unit="kWh/lap"
          hint={METRIC_TOOLTIPS.consumption}
        />
        <Metric
          label="Target consumption"
          value={energy.targetConsumptionKwhPerLap.toFixed(2)}
          unit="kWh/lap"
        />
        <Metric
          label="Energy required"
          value={energy.requiredPct.toFixed(1)}
          unit="%"
          hint={METRIC_TOOLTIPS.energyRequired}
        />
      </div>
      <div className="mt-5 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="lap" stroke="#8b95a3" fontSize={10} tickLine={false} />
            <YAxis stroke="#8b95a3" fontSize={10} tickLine={false} domain={[0, 100]} width={32} />
            <RTooltip
              contentStyle={{
                background: "#111821",
                border: "1px solid rgba(148,163,184,0.2)",
                fontSize: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="remainingPct"
              stroke="#2dd4bf"
              fill="rgba(45,212,191,0.15)"
              name="Energy remaining %"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
        <Projection label="Aggressive" value={energy.projectedAggressivePct} />
        <Projection label="Balanced" value={energy.projectedBalancedPct} highlight />
        <Projection label="Conservative" value={energy.projectedConservativePct} />
      </div>
    </Panel>
  );
}

function Projection({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-sm border px-2 py-2 ${highlight ? "border-apex-intel/40" : "border-apex-border"}`}>
      <p className="tracking-[0.14em] text-apex-muted uppercase">{label}</p>
      <p className="num mt-1 text-sm text-apex-text">
        {value >= 0 ? "+" : ""}
        {value.toFixed(1)}% finish
      </p>
    </div>
  );
}
