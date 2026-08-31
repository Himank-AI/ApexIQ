"use client";

import { TelemetryPanel } from "@/components/telemetry/TelemetryPanel";
import { RaceStatusBar } from "@/components/dashboard/RaceStatusBar";
import { Panel } from "@/components/ui/Panel";
import { useRace } from "@/hooks/useRace";

export default function TelemetryPage() {
  const { snapshot } = useRace();

  return (
    <div className="flex flex-col gap-3">
      <Panel title="Race state">
        <p className="mb-4 text-sm text-apex-muted">
          Telemetry is the input, not the product. Traces below are simulated Harbor Circuit samples
          from the in-process feed — replaceable later by a live car stream.
        </p>
        <RaceStatusBar race={snapshot.race} />
      </Panel>
      <TelemetryPanel series={snapshot.telemetry} />
    </div>
  );
}
