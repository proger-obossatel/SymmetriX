/** MediaPipe Face Mesh landmark indices */
export const LM = {
  NOSE_TIP: 1,
  NOSE_BRIDGE: 6,
  FOREHEAD: 10,
  CHIN: 152,
  LEFT_EYE_OUTER: 33,
  LEFT_EYE_INNER: 133,
  RIGHT_EYE_OUTER: 263,
  RIGHT_EYE_INNER: 362,
  LEFT_MOUTH: 61,
  RIGHT_MOUTH: 291,
  LEFT_JAW: 234,
  RIGHT_JAW: 454,
  LEFT_CHEEK: 50,
  RIGHT_CHEEK: 280,
  LEFT_BROW_OUTER: 70,
  RIGHT_BROW_OUTER: 300,
  LEFT_BROW_INNER: 107,
  RIGHT_BROW_INNER: 336,
  SUBNASALE: 2,
  GLABELLA: 168,
} as const;

/** Bilateral landmark pairs for symmetry comparison */
export const SYMMETRY_PAIRS: [number, number][] = [
  [33, 263],
  [133, 362],
  [61, 291],
  [234, 454],
  [50, 280],
  [70, 300],
  [107, 336],
  [127, 356],
  [162, 389],
  [172, 397],
  [58, 288],
  [151, 379],
];

/** Key connections for landmark overlay */
export const FACE_CONTOUR: number[][] = [
  [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109, 10],
  [33, 7, 163, 144, 145, 153, 154, 155, 133],
  [263, 249, 390, 373, 374, 380, 381, 382, 362],
  [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291],
  [1, 2, 98, 327],
];
