import type { DemoPhase, SimulationSpeed } from "@/types/simulation";
import type { StrategyAction } from "@/types/strategy";

export interface DemoBeat {
  phase: DemoPhase;
  untilMs: number;
  action: StrategyAction;
  gapAhead: number;
  closing: number;
  energyBias: number;
  note: string;
}

/**
 * Controlled hackathon narrative. Times are simulation milliseconds at 1x.
 * 1. Race already green (we join mid-stint)
 * 2. Energy declines
 * 3. Rival approaches
 * 4. CONSERVE
 * 5. Attack window opens
 * 6. ATTACK
 * 7. Overtake
 * 8. HOLD + explanation
 */
export const DEMO_BEATS: DemoBeat[] = [
  {
    phase: "RACE_START",
    untilMs: 6_000,
    action: "HOLD",
    gapAhead: 1.15,
    closing: 8,
    energyBias: 0,
    note: "Stint is stable. Hold target consumption.",
  },
  {
    phase: "ENERGY_DECLINE",
    untilMs: 16_000,
    action: "CONSERVE",
    gapAhead: 1.02,
    closing: 10,
    energyBias: -0.4,
    note: "Consumption is above target. Protect the finish-line reserve.",
  },
  {
    phase: "RIVAL_APPROACH",
    untilMs: 28_000,
    action: "CONSERVE",
    gapAhead: 0.88,
    closing: 14,
    energyBias: -0.15,
    note: "#27 is coming back. Do not spend yet — window is not open.",
  },
  {
    phase: "CONSERVE",
    untilMs: 38_000,
    action: "CONSERVE",
    gapAhead: 0.78,
    closing: 16,
    energyBias: 0,
    note: "Gap is live. ApexIQ is waiting for the back-straight attack zone.",
  },
  {
    phase: "WINDOW_OPEN",
    untilMs: 46_000,
    action: "ATTACK",
    gapAhead: 0.7,
    closing: 18,
    energyBias: 0.2,
    note: "Attack window is open. Energy reserve supports the maneuver.",
  },
  {
    phase: "ATTACK",
    untilMs: 54_000,
    action: "ATTACK",
    gapAhead: 0.42,
    closing: 21,
    energyBias: 0.35,
    note: "Commit. Deploy on the straight — do not lift.",
  },
  {
    phase: "OVERTAKE",
    untilMs: 64_000,
    action: "ATTACK",
    gapAhead: -0.18,
    closing: 6,
    energyBias: 0.2,
    note: "Pass complete. Rebuild a gap before returning to target.",
  },
  {
    phase: "HOLD_AFTER",
    untilMs: Number.POSITIVE_INFINITY,
    action: "HOLD",
    gapAhead: 0.55,
    closing: 2,
    energyBias: -0.1,
    note: "Position gained. Resume balanced deployment.",
  },
];

export function beatAt(elapsedMs: number): DemoBeat {
  return DEMO_BEATS.find((beat) => elapsedMs < beat.untilMs) ?? DEMO_BEATS[DEMO_BEATS.length - 1];
}

export function nextSpeed(current: SimulationSpeed): SimulationSpeed {
  const order: SimulationSpeed[] = [1, 2, 5, 10];
  return order[(order.indexOf(current) + 1) % order.length];
}
