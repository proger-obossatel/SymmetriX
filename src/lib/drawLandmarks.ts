import { FACE_CONTOUR } from "./landmarks";

export function drawLandmarkOverlay(
  ctx: CanvasRenderingContext2D,
  landmarks: { x: number; y: number }[],
  width: number,
  height: number
) {
  if (!landmarks?.length) return;

  const toPixel = (l: { x: number; y: number }) => ({
    x: l.x * width,
    y: l.y * height,
  });

  ctx.save();
  ctx.strokeStyle = "rgba(0, 229, 255, 0.75)";
  ctx.lineWidth = 1.2;
  ctx.shadowColor = "rgba(0, 255, 200, 0.6)";
  ctx.shadowBlur = 6;

  for (const chain of FACE_CONTOUR) {
    ctx.beginPath();
    chain.forEach((idx, i) => {
      const p = toPixel(landmarks[idx]);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(0, 229, 255, 0.9)";
  const keyIndices = [1, 33, 133, 263, 362, 61, 291, 152, 10, 234, 454];
  for (const idx of keyIndices) {
    const p = toPixel(landmarks[idx]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const midlineIndices = [10, 168, 1, 2, 152];
  ctx.strokeStyle = "rgba(124, 77, 255, 0.5)";
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  midlineIndices.forEach((idx, i) => {
    const p = toPixel(landmarks[idx]);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
}
