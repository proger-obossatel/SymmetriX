import type { Point2D } from "./types";

export function distance(a: Point2D, b: Point2D): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export function midpoint(a: Point2D, b: Point2D): Point2D {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

/** Signed perpendicular distance from point P to line through A with direction B */
export function signedPerpendicularDistance(
  p: Point2D,
  lineOrigin: Point2D,
  lineDir: Point2D
): number {
  const len = Math.hypot(lineDir.x, lineDir.y) || 1;
  const nx = -lineDir.y / len;
  const ny = lineDir.x / len;
  return (p.x - lineOrigin.x) * nx + (p.y - lineOrigin.y) * ny;
}

/** Angle in degrees between vector and horizontal axis */
export function angleFromHorizontal(a: Point2D, b: Point2D): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Map deviation to 0–100 score (100 = perfect) */
export function deviationToScore(deviation: number, maxDeviation: number): number {
  if (maxDeviation <= 0) return 100;
  const ratio = Math.min(deviation / maxDeviation, 1);
  return clamp((1 - ratio) * 100, 0, 100);
}
