import { simulationService } from "@/services/simulationService";
import { AI_BACKEND_URL, isAiBackendConfigured } from "@/lib/ai/contracts";
import type { LapStrategy, OvertakeOpportunity, StrategyRecommendation } from "@/types/strategy";

/**
 * Strategy access layer.
 *
 * Current source: TypeScript heuristic engine (see strategyRules.ts).
 * This is intentionally NOT presented as a trained model.
 *
 * TODO(ai-backend): If NEXT_PUBLIC_AI_BACKEND_URL is set, POST the current
 * race snapshot to:
 *   POST /v1/strategy/optimize
 *   POST /v1/energy/predict
 *   POST /v1/overtake/predict
 * and map the response onto StrategyRecommendation.
 */
export const strategyService = {
  getRecommendation(): StrategyRecommendation {
    return simulationService.getSnapshot().strategy;
  },
  getOvertake(): OvertakeOpportunity {
    return simulationService.getSnapshot().overtake;
  },
  getLapPlan(): LapStrategy[] {
    return simulationService.getSnapshot().lapPlan;
  },
  backendUrl(): string {
    return AI_BACKEND_URL;
  },
  usingRemoteEngine(): boolean {
    return isAiBackendConfigured();
  },
};
