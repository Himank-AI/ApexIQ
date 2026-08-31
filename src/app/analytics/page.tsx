"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Panel } from "@/components/ui/Panel";
import { Metric } from "@/components/ui/Metric";
import { useRace } from "@/hooks/useRace";

export default function AnalyticsPage() {
  const { snapshot } = useRace();
  const { analytics, race } = snapshot;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Panel>
          <Metric label="Overtake attempts" value={analytics.overtakeAttempts} />
        </Panel>
        <Panel>
          <Metric label="Successful overtakes" value={analytics.successfulOvertakes} tone="attack" />
        </Panel>
        <Panel>
          <Metric label="Missed opportunities" value={analytics.missedOpportunities} tone="conserve" />
        </Panel>
        <Panel>
          <Metric label="Strategy changes" value={analytics.strategyChanges} />
        </Panel>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <Panel title="Energy usage per lap">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.energyPerLap}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="lap" stroke="#8b95a3" fontSize={10} />
                <YAxis stroke="#8b95a3" fontSize={10} />
                <Tooltip
                  contentStyle={{ background: "#111821", border: "1px solid rgba(148,163,184,0.2)" }}
                />
                <Bar dataKey="kwh" fill="#2dd4bf" name="kWh" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Energy usage by sector">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.energyBySector}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="sector" stroke="#8b95a3" fontSize={10} />
                <YAxis stroke="#8b95a3" fontSize={10} />
                <Tooltip
                  contentStyle={{ background: "#111821", border: "1px solid rgba(148,163,184,0.2)" }}
                />
                <Bar dataKey="kwh" fill="#fbbf24" name="kWh" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Panel title="Position progression">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analytics.positionProgression}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="lap" stroke="#8b95a3" fontSize={10} />
              <YAxis reversed domain={[1, 8]} stroke="#8b95a3" fontSize={10} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: "#111821", border: "1px solid rgba(148,163,184,0.2)" }}
              />
              <Line type="stepAfter" dataKey="position" stroke="#60a5fa" dot={false} name="Position" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-sm text-apex-muted">
          Current stint: P{race.player.position} on lap {race.currentLap}. Strategy accuracy in this
          simulated sample is {analytics.strategyAccuracyPct}% — a placeholder until the optimizer
          is scored against labelled race logs.
        </p>
      </Panel>
    </div>
  );
}
