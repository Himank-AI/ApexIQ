import { clamp } from "@/lib/utils/format";

export function estimateOvertakeProbability(input: {
  gapS: number;
  closingSpeedKph: number;
  energyReservePct: number;
  inAttackWindow: boolean;
  rivalDefense: number;
}): number {
  const gapScore = clamp((1.55 - input.gapS) / 1.55, 0, 1) * 48;
  const closeScore = clamp(input.closingSpeedKph / 22, 0, 1) * 22;
  const energyScore = clamp(input.energyReservePct / 6, 0, 1) * 14;
  const windowScore = input.inAttackWindow ? 25 : 6;
  const defensePenalty = input.rivalDefense * 6;
  return clamp(gapScore + closeScore + energyScore + windowScore - defensePenalty, 8, 94);
}

export function estimateEnergyCostPct(gapS: number, closingSpeedKph: number): number {
  const base = 1.8 + (gapS - 0.7) * 0.5;
  const assist = (closingSpeedKph - 18) / 50;
  return clamp(base - assist, 0.6, 3.4);
}
