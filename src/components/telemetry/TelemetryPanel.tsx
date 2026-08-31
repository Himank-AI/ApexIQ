"use client";

import { SparkLine } from "@/components/charts/SparkLine";
import { Panel } from "@/components/ui/Panel";
import { EmptyState } from "@/components/ui/States";
import type { TelemetryPoint } from "@/types/telemetry";

const CHARTS = [
  { key: "speedKph", label: "Speed", color: "#e8eef4", unit: "km/h" },
  { key: "consumptionKw", label: "Energy consumption", color: "#fbbf24", unit: "kW" },
  { key: "energyPct", label: "Battery / energy state", color: "#2dd4bf", unit: "%" },
  { key: "accelG", label: "Acceleration", color: "#60a5fa", unit: "g" },
  { key: "brakePct", label: "Braking", color: "#f87171", unit: "%" },
  { key: "gapAheadS", label: "Gap to competitor", color: "#34d399", unit: "s" },
] as const;

export function TelemetryPanel({ series }: { series: TelemetryPoint[] }) {
  if (series.length === 0) {
    return (
      <Panel title="Telemetry">
        <EmptyState
          title="No telemetry"
          detail="Start the simulation to stream speed, energy, and gap traces."
        />
      </Panel>
    );
  }

  const data = series.map((p, i) => ({ ...p, t: i }));

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {CHARTS.map((chart) => (
        <Panel key={chart.key} eyebrow="Live trace" title={`${chart.label} · ${chart.unit}`} padded={false}>
          <div className="h-40 p-2">
            <SparkLine data={data} dataKey={chart.key} color={chart.color} name={chart.label} />
          </div>
        </Panel>
      ))}
    </div>
  );
}
