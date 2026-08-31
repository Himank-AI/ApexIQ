import type { Point } from "@/types/race";
import { TRACK_WAYPOINTS } from "@/lib/constants/track";

function catmullRom(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const t2 = t * t;
  const t3 = t2 * t;
  return {
    x:
      0.5 *
      (2 * p1.x +
        (-p0.x + p2.x) * t +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
    y:
      0.5 *
      (2 * p1.y +
        (-p0.y + p2.y) * t +
        (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
        (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
  };
}

function sampleClosedCurve(waypoints: Point[], samplesPerSegment = 12): Point[] {
  const pts = waypoints.slice(0, -1);
  const n = pts.length;
  const out: Point[] = [];
  for (let i = 0; i < n; i += 1) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    for (let s = 0; s < samplesPerSegment; s += 1) {
      out.push(catmullRom(p0, p1, p2, p3, s / samplesPerSegment));
    }
  }
  return out;
}

function cumulativeLengths(points: Point[]): number[] {
  const lengths = [0];
  for (let i = 1; i < points.length; i += 1) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    lengths.push(lengths[i - 1] + Math.hypot(dx, dy));
  }
  const last = points[points.length - 1];
  const first = points[0];
  lengths.push(lengths[lengths.length - 1] + Math.hypot(first.x - last.x, first.y - last.y));
  return lengths;
}

const SAMPLES = sampleClosedCurve(TRACK_WAYPOINTS, 14);
const LENGTHS = cumulativeLengths(SAMPLES);
export const TRACK_LENGTH = LENGTHS[LENGTHS.length - 1];

export function getPointAtProgress(progress: number): Point & { heading: number } {
  const p = ((progress % 1) + 1) % 1;
  const target = p * TRACK_LENGTH;
  let i = 0;
  while (i < LENGTHS.length - 1 && LENGTHS[i + 1] < target) i += 1;
  const a = SAMPLES[i % SAMPLES.length];
  const b = SAMPLES[(i + 1) % SAMPLES.length];
  const span = LENGTHS[i + 1] - LENGTHS[i] || 1;
  const t = (target - LENGTHS[i]) / span;
  const x = a.x + (b.x - a.x) * t;
  const y = a.y + (b.y - a.y) * t;
  const heading = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return { x, y, heading };
}

export function getSegmentPoints(start: number, end: number): Point[] {
  const pts: Point[] = [];
  const wrap = start > end;
  const steps = 40;
  if (!wrap) {
    for (let i = 0; i <= steps; i += 1) {
      const p = start + ((end - start) * i) / steps;
      pts.push(getPointAtProgress(p));
    }
    return pts;
  }
  const first = Math.round((1 - start) * steps);
  for (let i = 0; i <= first; i += 1) {
    pts.push(getPointAtProgress(start + ((1 - start) * i) / Math.max(first, 1)));
  }
  const second = Math.round(end * steps);
  for (let i = 0; i <= second; i += 1) {
    pts.push(getPointAtProgress((end * i) / Math.max(second, 1)));
  }
  return pts;
}

export function pointsToPath(points: Point[]): string {
  if (points.length === 0) return "";
  return points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");
}

export const TRACK_PATH = `${pointsToPath(SAMPLES)} Z`;

export function formatProgressLabel(progress: number): string {
  const p = ((progress % 1) + 1) % 1;
  if (p < 0.18 || p > 0.92) return "MAIN STRAIGHT";
  if (p < 0.34) return "T1 COMPLEX";
  if (p < 0.56) return "BACK STRAIGHT";
  if (p < 0.72) return "HAIRPIN";
  return "TECHNICAL";
}
