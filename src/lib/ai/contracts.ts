/**
 * Contracts for the future Python / FastAPI intelligence layer.
 *
 * These interfaces are the boundary between the Next.js client and the
 * real models. The UI and simulation engine must depend on these shapes,
 * not on any mocked "neural" output.
 *
 * TODO(ai-backend): Implement these as FastAPI routes and swap
 * `services/strategyService.ts` to call them when NEXT_PUBLIC_AI_BACKEND_URL
 * is set.
 */

import type { Competitor, EnergyState, VehicleState } from "@/types/race";
import type { OvertakeOpportunity, StrategyRecommendation } from "@/types/strategy";

export interface EnergyPredictionInput {
  vehicle: VehicleState;
  energy: EnergyState;
  remainingLaps: number;
  upcomingSegments: number[];
  deploymentMode: "AGGRESSIVE" | "BALANCED" | "CONSERVATIVE";
}

export interface EnergyPrediction {
  consumptionBySegment: number[];
  projectedFinishPct: number;
  confidencePct: number;
}

export interface OvertakePredictionInput {
  player: VehicleState;
  rival: Competitor;
  energyReservePct: number;
  trackProgress: number;
}

export interface OvertakePrediction {
  probabilityPct: number;
  energyCostPct: number;
  recommendedWindowProgress: number;
}

export interface StrategyOptimizationInput {
  player: VehicleState;
  competitors: Competitor[];
  energy: EnergyState;
  remainingLaps: number;
  racePhase: string;
  overtake: OvertakeOpportunity;
}

/**
 * BEST ACTION =
 *   maximize competitive gain
 *   while respecting finite energy
 *   and future race requirements.
 */
export interface EnergyPredictionModel {
  predict(input: EnergyPredictionInput): Promise<EnergyPrediction>;
}

export interface OvertakePredictionModel {
  predict(input: OvertakePredictionInput): Promise<OvertakePrediction>;
}

export interface StrategyOptimizationEngine {
  optimize(input: StrategyOptimizationInput): Promise<StrategyRecommendation>;
}

export const AI_BACKEND_URL = process.env.NEXT_PUBLIC_AI_BACKEND_URL ?? "";

export function isAiBackendConfigured(): boolean {
  return AI_BACKEND_URL.length > 0;
}
