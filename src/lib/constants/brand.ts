import type { StrategyAction } from "@/types/strategy";

export const BRAND = {
  name: "APEXIQ",
  subtitle: "AI RACE STRATEGY COPILOT",
  tagline: "KNOW WHEN TO ATTACK.",
} as const;

export const SESSION = {
  id: "S-07-HARBOR",
  name: "ROUND 7 — FEATURE",
  circuitName: "Harbor Circuit",
  circuitId: "harbor",
  lengthKm: 3.42,
  totalLaps: 32,
  playerCarNumber: 9,
  playerName: "APEX",
  playerTeam: "ApexIQ Works",
} as const;

export const STRATEGY_COLORS: Record<
  StrategyAction,
  { fg: string; bg: string; border: string; label: string }
> = {
  ATTACK: {
    fg: "#34d399",
    bg: "rgba(52, 211, 153, 0.12)",
    border: "rgba(52, 211, 153, 0.45)",
    label: "Attack",
  },
  CONSERVE: {
    fg: "#fbbf24",
    bg: "rgba(251, 191, 36, 0.12)",
    border: "rgba(251, 191, 36, 0.45)",
    label: "Conserve",
  },
  DEFEND: {
    fg: "#f87171",
    bg: "rgba(248, 113, 113, 0.12)",
    border: "rgba(248, 113, 113, 0.45)",
    label: "Defend",
  },
  HOLD: {
    fg: "#60a5fa",
    bg: "rgba(96, 165, 250, 0.12)",
    border: "rgba(96, 165, 250, 0.45)",
    label: "Hold",
  },
};

export const METRIC_TOOLTIPS = {
  energyReserve:
    "Estimated electrical energy remaining after accounting for projected future race requirements.",
  energyRequired:
    "Projected energy needed to complete remaining laps at the current target consumption.",
  overtakeProbability:
    "Heuristic likelihood of a successful pass given gap, relative speed, and the upcoming attack zone.",
  energyCost:
    "Additional battery percentage expected to complete the recommended maneuver.",
  closingSpeed:
    "Speed difference versus the car ahead. Positive means you are catching the rival.",
  confidence:
    "How strongly the current rule set agrees on this action. Not a trained model score.",
  attackWindow:
    "Track segment where overtaking is most viable given layout, grip, and energy deployment.",
  projectedFinish:
    "Battery percentage expected at the finish line if the current strategy is held.",
  consumption:
    "Electrical energy used per lap at the current deployment mode.",
} as const;

export const SIMULATION_SPEEDS = [1, 2, 5, 10] as const;

export const LAP_DURATION_S = 88;
export const TELEMETRY_BUFFER = 90;
export const TICK_MS = 100;

/** Usable pack size used by the simulator (not a real car model). */
export const PACK_KWH = 52;
/** Target deployment that leaves ~36% required energy with 14 laps to go. */
export const TARGET_KWH_PER_LAP = 1.337;
/** Baseline consumption that projects ~+4.8% at the flag from 42%. */
export const BASE_KWH_PER_LAP = 1.382;
