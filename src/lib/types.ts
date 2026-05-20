export interface Point2D {
  x: number;
  y: number;
}

export interface SymmetryMetrics {
  symmetryScore: number;
  eyeAlignment: number;
  noseCentering: number;
  jawBalance: number;
  facialThirdsBalance: number;
  faceDetected: boolean;
  timestamp: number;
}

export type AnalysisMode = "webcam" | "image";

export const DEFAULT_METRICS: SymmetryMetrics = {
  symmetryScore: 0,
  eyeAlignment: 0,
  noseCentering: 0,
  jawBalance: 0,
  facialThirdsBalance: 0,
  faceDetected: false,
  timestamp: 0,
};
