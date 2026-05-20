import { LM, SYMMETRY_PAIRS } from "./landmarks";
import {
  angleFromHorizontal,
  clamp,
  deviationToScore,
  distance,
  midpoint,
  signedPerpendicularDistance,
} from "./geometry";
import type { Point2D, SymmetryMetrics } from "./types";

export function landmarksToPoints(
  landmarks: { x: number; y: number; z?: number }[]
): Point2D[] {
  return landmarks.map((l) => ({ x: l.x, y: l.y }));
}

function getFaceMidline(points: Point2D[]): {
  origin: Point2D;
  direction: Point2D;
} {
  const forehead = points[LM.FOREHEAD];
  const chin = points[LM.CHIN];
  const noseBridge = points[LM.NOSE_BRIDGE];
  const origin = midpoint(noseBridge, midpoint(forehead, chin));
  const direction = {
    x: chin.x - forehead.x,
    y: chin.y - forehead.y,
  };
  return { origin, direction };
}

function computeFaceWidth(points: Point2D[]): number {
  return distance(points[LM.LEFT_JAW], points[LM.RIGHT_JAW]);
}

/** Bilateral symmetry from paired landmark distances to midline */
function computeSymmetryScore(
  points: Point2D[],
  origin: Point2D,
  direction: Point2D
): number {
  const scores: number[] = [];

  for (const [leftIdx, rightIdx] of SYMMETRY_PAIRS) {
    const left = points[leftIdx];
    const right = points[rightIdx];
    if (!left || !right) continue;

    const dLeft = Math.abs(signedPerpendicularDistance(left, origin, direction));
    const dRight = Math.abs(signedPerpendicularDistance(right, origin, direction));
    const maxD = Math.max(dLeft, dRight, 1e-6);
    const diff = Math.abs(dLeft - dRight);
    scores.push(1 - diff / maxD);
  }

  if (scores.length === 0) return 0;
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  return clamp(avg * 100, 0, 100);
}

/** How level the eyes are (100 = perfectly horizontal) */
function computeEyeAlignment(points: Point2D[]): number {
  const leftCenter = midpoint(
    points[LM.LEFT_EYE_INNER],
    points[LM.LEFT_EYE_OUTER]
  );
  const rightCenter = midpoint(
    points[LM.RIGHT_EYE_INNER],
    points[LM.RIGHT_EYE_OUTER]
  );
  const angle = Math.abs(angleFromHorizontal(leftCenter, rightCenter));
  return deviationToScore(angle, 8);
}

/** Nose tip centered on facial midline */
function computeNoseCentering(
  points: Point2D[],
  origin: Point2D,
  direction: Point2D,
  faceWidth: number
): number {
  const noseTip = points[LM.NOSE_TIP];
  const offset = Math.abs(
    signedPerpendicularDistance(noseTip, origin, direction)
  );
  const normalized = offset / (faceWidth * 0.5 || 1);
  return deviationToScore(normalized, 0.08);
}

/** Left vs right jaw distance from midline */
function computeJawBalance(
  points: Point2D[],
  origin: Point2D,
  direction: Point2D
): number {
  const leftJaw = points[LM.LEFT_JAW];
  const rightJaw = points[LM.RIGHT_JAW];
  const dLeft = Math.abs(
    signedPerpendicularDistance(leftJaw, origin, direction)
  );
  const dRight = Math.abs(
    signedPerpendicularDistance(rightJaw, origin, direction)
  );
  const maxD = Math.max(dLeft, dRight, 1e-6);
  const diff = Math.abs(dLeft - dRight);
  return clamp((1 - diff / maxD) * 100, 0, 100);
}

/**
 * Classical facial thirds: hairline–brow, brow–nose base, nose base–chin.
 * Score reflects how close measured ratios are to 1:1:1.
 */
function computeFacialThirdsBalance(points: Point2D[]): number {
  const forehead = points[LM.FOREHEAD];
  const glabella = points[LM.GLABELLA];
  const subnasale = points[LM.SUBNASALE];
  const chin = points[LM.CHIN];

  const upper = distance(forehead, glabella);
  const middle = distance(glabella, subnasale);
  const lower = distance(subnasale, chin);
  const total = upper + middle + lower;

  if (total < 1e-6) return 0;

  const ideal = total / 3;
  const deviations = [
    Math.abs(upper - ideal) / ideal,
    Math.abs(middle - ideal) / ideal,
    Math.abs(lower - ideal) / ideal,
  ];
  const avgDeviation =
    deviations.reduce((a, b) => a + b, 0) / deviations.length;

  return deviationToScore(avgDeviation, 0.35);
}

export function analyzeSymmetry(
  landmarks: { x: number; y: number; z?: number }[]
): SymmetryMetrics {
  if (!landmarks || landmarks.length < 468) {
    return {
      symmetryScore: 0,
      eyeAlignment: 0,
      noseCentering: 0,
      jawBalance: 0,
      facialThirdsBalance: 0,
      faceDetected: false,
      timestamp: Date.now(),
    };
  }

  const points = landmarksToPoints(landmarks);
  const { origin, direction } = getFaceMidline(points);
  const faceWidth = computeFaceWidth(points);

  const symmetryScore = computeSymmetryScore(points, origin, direction);
  const eyeAlignment = computeEyeAlignment(points);
  const noseCentering = computeNoseCentering(
    points,
    origin,
    direction,
    faceWidth
  );
  const jawBalance = computeJawBalance(points, origin, direction);
  const facialThirdsBalance = computeFacialThirdsBalance(points);

  return {
    symmetryScore: Math.round(symmetryScore * 10) / 10,
    eyeAlignment: Math.round(eyeAlignment * 10) / 10,
    noseCentering: Math.round(noseCentering * 10) / 10,
    jawBalance: Math.round(jawBalance * 10) / 10,
    facialThirdsBalance: Math.round(facialThirdsBalance * 10) / 10,
    faceDetected: true,
    timestamp: Date.now(),
  };
}
