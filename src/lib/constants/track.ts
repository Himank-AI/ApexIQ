import type { Point, TrackSector, TrackZone } from "@/types/race";

/**
 * Harbor Circuit — fictional electric-series layout.
 * Clockwise, start/finish on the southern straight.
 * ViewBox: 0 0 1000 620
 */
export const TRACK_VIEWBOX = { w: 1000, h: 620 };

export const TRACK_WAYPOINTS: Point[] = [
  { x: 210, y: 508 },
  { x: 310, y: 510 },
  { x: 430, y: 512 },
  { x: 560, y: 510 },
  { x: 680, y: 506 },
  { x: 760, y: 498 },
  { x: 822, y: 470 },
  { x: 858, y: 422 },
  { x: 868, y: 360 },
  { x: 850, y: 304 },
  { x: 808, y: 262 },
  { x: 748, y: 238 },
  { x: 708, y: 206 },
  { x: 722, y: 158 },
  { x: 688, y: 122 },
  { x: 600, y: 108 },
  { x: 500, y: 104 },
  { x: 390, y: 108 },
  { x: 280, y: 118 },
  { x: 190, y: 138 },
  { x: 128, y: 176 },
  { x: 98, y: 230 },
  { x: 102, y: 292 },
  { x: 148, y: 332 },
  { x: 178, y: 372 },
  { x: 148, y: 416 },
  { x: 108, y: 448 },
  { x: 112, y: 484 },
  { x: 150, y: 504 },
  { x: 210, y: 508 },
];

export const TRACK_SECTORS: TrackSector[] = [
  { number: 1, start: 0, end: 0.34, label: "S1 · Main straight / T1" },
  { number: 2, start: 0.34, end: 0.66, label: "S2 · Back straight" },
  { number: 3, start: 0.66, end: 1, label: "S3 · Technical / T12" },
];

export const ATTACK_ZONES: TrackZone[] = [
  { id: "az-main", label: "Main straight", start: 0.92, end: 0.18 },
  { id: "az-back", label: "Back straight", start: 0.4, end: 0.56 },
];

export const ENERGY_ZONES: TrackZone[] = [
  { id: "ez-main", label: "High deploy", start: 0.0, end: 0.16 },
  { id: "ez-back", label: "High deploy", start: 0.4, end: 0.56 },
  { id: "ez-exit", label: "Corner exit", start: 0.72, end: 0.82 },
];

export const START_FINISH_PROGRESS = 0;

export function progressToSector(progress: number): 1 | 2 | 3 {
  const p = ((progress % 1) + 1) % 1;
  if (p < 0.34) return 1;
  if (p < 0.66) return 2;
  return 3;
}

export function isInZone(progress: number, zone: TrackZone): boolean {
  const p = ((progress % 1) + 1) % 1;
  if (zone.start <= zone.end) return p >= zone.start && p <= zone.end;
  return p >= zone.start || p <= zone.end;
}

export function approachingAttackZone(progress: number): boolean {
  return ATTACK_ZONES.some((zone) => {
    const p = ((progress % 1) + 1) % 1;
    if (zone.start <= zone.end) {
      return p >= zone.start - 0.06 && p <= zone.end;
    }
    return p >= zone.start - 0.06 || p <= zone.end;
  });
}
