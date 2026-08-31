import { simulationService } from "@/services/simulationService";
import { isAiBackendConfigured } from "@/lib/ai/contracts";
import type { TelemetryPoint, AnalyticsSnapshot } from "@/types/telemetry";

/**
 * Telemetry access. Charts must consume this service, not hardcoded arrays.
 * TODO(ai-backend): Point at /v1/telemetry/stream when the FastAPI feed is live.
 */
export const telemetryService = {
  getSeries(): TelemetryPoint[] {
    return simulationService.getSnapshot().telemetry;
  },
  getAnalytics(): AnalyticsSnapshot {
    return simulationService.getSnapshot().analytics;
  },
  isLiveBackend(): boolean {
    return isAiBackendConfigured();
  },
};
