import { METRIC_TOOLTIPS } from "@/lib/constants/brand";
import { Metric } from "@/components/ui/Metric";
import { Panel } from "@/components/ui/Panel";
import { Tooltip } from "@/components/ui/Tooltip";
import type { OvertakeOpportunity } from "@/types/strategy";

export function OvertakePanel({ opportunity }: { opportunity: OvertakeOpportunity }) {
  return (
    <Panel
      eyebrow="Overtake intelligence"
      title={`Rival · P${opportunity.rivalPosition}  #${opportunity.rivalNumber} ${opportunity.rivalName}`}
      action={
        <span
          className={`text-[10px] tracking-[0.16em] uppercase ${
            opportunity.isActive ? "text-apex-attack" : "text-apex-muted"
          }`}
        >
          {opportunity.isActive ? "Window live" : "Window pending"}
        </span>
      }
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Metric label="Gap" value={opportunity.gapS.toFixed(2)} unit="s" />
        <Metric
          label="Closing speed"
          value={`${opportunity.closingSpeedKph >= 0 ? "+" : ""}${opportunity.closingSpeedKph.toFixed(0)}`}
          unit="km/h"
          hint={METRIC_TOOLTIPS.closingSpeed}
          tone={opportunity.closingSpeedKph > 8 ? "attack" : "default"}
        />
        <Metric
          label="Energy cost"
          value={opportunity.energyCostPct.toFixed(1)}
          unit="%"
          hint={METRIC_TOOLTIPS.energyCost}
        />
        <Metric
          label="Attack window"
          value={opportunity.attackWindow}
          hint={METRIC_TOOLTIPS.attackWindow}
          tone="intel"
        />
        <Metric label="Expected position" value={`P${opportunity.expectedPosition}`} />
        <Metric
          label="Overtake probability"
          value={`${opportunity.probabilityPct}`}
          unit="%"
          hint={METRIC_TOOLTIPS.overtakeProbability}
          tone="attack"
        />
      </div>
      <ProbabilityBar value={opportunity.probabilityPct} active={opportunity.isActive} />
      <AttackWindowTimeline progress={opportunity.attackWindowProgress} />
    </Panel>
  );
}

export function ProbabilityBar({ value, active }: { value: number; active: boolean }) {
  return (
    <div className="mt-5">
      <Tooltip content={METRIC_TOOLTIPS.overtakeProbability}>
        <p className="text-[10px] tracking-[0.18em] text-apex-muted uppercase">Probability</p>
      </Tooltip>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{
            width: `${value}%`,
            background: active ? "#34d399" : "#2dd4bf",
          }}
        />
      </div>
    </div>
  );
}

export function AttackWindowTimeline({ progress }: { progress: number }) {
  const pct = Math.round((((progress % 1) + 1) % 1) * 100);
  return (
    <div className="mt-5">
      <p className="text-[10px] tracking-[0.18em] text-apex-muted uppercase">Lap timeline</p>
      <div className="relative mt-2 h-8 rounded-sm border border-apex-border bg-black/30">
        <div className="absolute inset-y-0 left-[0%] w-[18%] bg-apex-attack/20" />
        <div className="absolute inset-y-0 left-[40%] w-[16%] bg-apex-attack/20" />
        <div className="absolute inset-y-0 w-px bg-apex-intel" style={{ left: `${pct}%` }} />
        <span className="absolute top-1/2 left-2 -translate-y-1/2 text-[9px] tracking-[0.12em] text-apex-muted">
          S/F
        </span>
        <span className="absolute top-1/2 right-2 -translate-y-1/2 text-[9px] tracking-[0.12em] text-apex-muted">
          T12
        </span>
      </div>
    </div>
  );
}
