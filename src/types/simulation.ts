import type { RaceState } from "./race";
import type { StrategyAction, StrategyRecommendation, OvertakeOpportunity, LapStrategy } from "./strategy";
import type { AnalyticsSnapshot, TelemetryPoint } from "./telemetry";

export type SimulationSpeed = 1 | 2 | 5 | 10;

export type DemoPhase =
  | "RACE_START"
  | "ENERGY_DECLINE"
  | "RIVAL_APPROACH"
  | "CONSERVE"
  | "WINDOW_OPEN"
  | "ATTACK"
  | "OVERTAKE"
  | "HOLD_AFTER";

export interface SimulationControlsState {
  running: boolean;
  speed: SimulationSpeed;
  demoMode: boolean;
  demoPhase: DemoPhase;
  elapsedMs: number;
  tick: number;
  forcedAction: StrategyAction | null;
}

export interface SimulationSnapshot {
  race: RaceState;
  strategy: StrategyRecommendation;
  overtake: OvertakeOpportunity;
  telemetry: TelemetryPoint[];
  lapPlan: LapStrategy[];
  analytics: AnalyticsSnapshot;
  simulation: SimulationControlsState;
}

export type SimulationEvent =
  | { type: "STRATEGY_CHANGED"; action: StrategyAction }
  | { type: "OVERTAKE_COMPLETED"; newPosition: number }
  | { type: "DEMO_PHASE"; phase: DemoPhase };
