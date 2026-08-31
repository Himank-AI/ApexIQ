import { simulationService } from "@/services/simulationService";
import type { RaceState } from "@/types/race";

/**
 * Race state access. Today this is the in-process simulator.
 * TODO(ai-backend): When a live timing feed exists, replace getRace()
 * with REST/WebSocket without changing callers.
 */
export const raceService = {
  getRace(): RaceState {
    return simulationService.getSnapshot().race;
  },
};
