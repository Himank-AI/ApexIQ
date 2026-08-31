import { approachingAttackZone } from "@/lib/constants/track";
import { estimateEnergyCostPct, estimateOvertakeProbability } from "@/lib/calculations/overtake";
import type { EnergyState, VehicleState, Competitor } from "@/types/race";
import type { StrategyAction, StrategyFactor, StrategyRecommendation } from "@/types/strategy";

export interface StrategyInput {
  player: VehicleState;
  rival: Competitor | undefined;
  carBehind: Competitor | undefined;
  energy: EnergyState;
  remainingLaps: number;
  totalLaps: number;
}

/**
 * Heuristic strategy layer for the MVP.
 *
 * TODO(ai-backend): Replace this function with a call to the FastAPI
 * Strategy Optimization Engine:
 *   POST {NEXT_PUBLIC_AI_BACKEND_URL}/v1/strategy/optimize
 *
 * The optimizer should maximize competitive gain while respecting
 * finite energy and remaining race requirements.
 */
export function recommendAction(input: StrategyInput): StrategyRecommendation {
  const { player, rival, carBehind, energy, remainingLaps, totalLaps } = input;
  const inWindow = approachingAttackZone(player.trackProgress);
  const gapAhead = rival?.gapAheadS ?? player.gapAheadS;
  const closing = rival?.relativeSpeedKph ?? 0;
  const gapBehind = carBehind ? Math.abs(carBehind.gapAheadS - player.gapAheadS) : player.gapBehindS;

  const probability = estimateOvertakeProbability({
    gapS: gapAhead,
    closingSpeedKph: closing,
    energyReservePct: energy.reservePct,
    inAttackWindow: inWindow,
    rivalDefense: rival?.threatLevel === "HIGH" ? 0.2 : 0.1,
  });
  const energyCost = estimateEnergyCostPct(gapAhead, closing);
  const lateRace = remainingLaps <= Math.ceil(totalLaps * 0.22);

  let action: StrategyAction = "HOLD";
  if (gapBehind < 0.72 && closing < 2 && energy.reservePct < 5) {
    action = "DEFEND";
  } else if (energy.reservePct < 2.2 || energy.consumptionKwhPerLap > energy.targetConsumptionKwhPerLap * 1.12) {
    action = "CONSERVE";
  } else if (
    rival &&
    gapAhead < 1.05 &&
    closing > 6 &&
    energy.reservePct > 2.5 &&
    (inWindow || lateRace)
  ) {
    action = "ATTACK";
  } else if (energy.reservePct < 4 && remainingLaps > 8) {
    action = "CONSERVE";
  }

  return buildRecommendation(action, {
    gapAhead,
    closing,
    inWindow,
    probability,
    energyCost,
    energy,
    remainingLaps,
  });
}

export function buildRecommendation(
  action: StrategyAction,
  ctx: {
    gapAhead: number;
    closing: number;
    inWindow: boolean;
    probability: number;
    energyCost: number;
    energy: EnergyState;
    remainingLaps: number;
  },
): StrategyRecommendation {
  const titles: Record<StrategyAction, string> = {
    ATTACK: "Overtake Opportunity",
    CONSERVE: "Protect the energy window",
    DEFEND: "Cover the car behind",
    HOLD: "Hold deployment",
  };

  const summaries: Record<StrategyAction, string> = {
    ATTACK:
      "Rival is within the optimal attack window. Current energy reserve supports the maneuver.",
    CONSERVE:
      "Immediate pass is possible but energy cost would compress the finish-line reserve.",
    DEFEND:
      "Car behind is in range. Hold the racing line and spend only what is required to cover.",
    HOLD:
      "No high-value attack or energy emergency. Maintain target consumption and track position.",
  };

  const why: StrategyFactor[] =
    action === "ATTACK"
      ? [
          { label: "Closing speed", value: `${ctx.closing >= 0 ? "+" : ""}${ctx.closing.toFixed(0)} km/h`, polarity: "positive" as const },
          { label: "Gap", value: `${ctx.gapAhead.toFixed(1)}s`, polarity: "positive" as const },
          {
            label: "Attack zone",
            value: ctx.inWindow ? "Approaching" : "Next lap",
            polarity: ctx.inWindow ? "positive" : "neutral",
          },
          {
            label: "Energy reserve",
            value: `${ctx.energy.reservePct >= 0 ? "+" : ""}${ctx.energy.reservePct.toFixed(1)}%`,
            polarity: ctx.energy.reservePct > 3 ? "positive" : "neutral",
          },
        ]
      : action === "CONSERVE"
        ? [
            {
              label: "Finish projection",
              value: `${ctx.energy.projectedFinishPct >= 0 ? "+" : ""}${ctx.energy.projectedFinishPct.toFixed(1)}%`,
              polarity: ctx.energy.projectedFinishPct > 2 ? "positive" : "negative",
            },
            { label: "Laps remaining", value: String(ctx.remainingLaps), polarity: "neutral" },
            {
              label: "Consumption vs target",
              value: `${ctx.energy.consumptionKwhPerLap.toFixed(2)} / ${ctx.energy.targetConsumptionKwhPerLap.toFixed(2)} kWh`,
              polarity: "negative",
            },
          ]
        : action === "DEFEND"
          ? [
              { label: "Gap behind", value: `${ctx.gapAhead.toFixed(1)}s`, polarity: "negative" },
              { label: "Reserve", value: `${ctx.energy.reservePct.toFixed(1)}%`, polarity: "neutral" },
            ]
          : [
              { label: "Gap ahead", value: `${ctx.gapAhead.toFixed(1)}s`, polarity: "neutral" },
              { label: "Reserve", value: `${ctx.energy.reservePct.toFixed(1)}%`, polarity: "positive" },
              { label: "Window", value: ctx.inWindow ? "Open" : "Not yet", polarity: "neutral" },
            ];

  const risks =
    action === "ATTACK"
      ? [
          {
            label: "Energy reserve decreases by",
            value: `~${ctx.energyCost.toFixed(1)}%`,
            polarity: "negative" as const,
          },
        ]
      : action === "CONSERVE"
        ? [
            {
              label: "Position risk",
              value: "Rival may extend if you lift too early",
              polarity: "negative" as const,
            },
          ]
        : [];

  const confidence =
    action === "ATTACK" ? 91 : action === "CONSERVE" ? 84 : 79;

  return {
    action,
    title: titles[action],
    summary: summaries[action],
    overtakeProbabilityPct: Math.round(ctx.probability),
    energyCostPct: Number(ctx.energyCost.toFixed(1)),
    confidencePct: Math.round(confidence),
    why,
    risks,
    source: "heuristic",
  };
}
