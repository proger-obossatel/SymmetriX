import type { Results } from "@mediapipe/face_mesh";

const CDN_BASE = "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh";

export type FaceMeshResults = Results;

export async function createFaceMesh(
  onResults: (results: FaceMeshResults) => void
) {
  const { FaceMesh } = await import("@mediapipe/face_mesh");

  const faceMesh = new FaceMesh({
    locateFile: (file) => `${CDN_BASE}/${file}`,
  });

  faceMesh.setOptions({
    maxNumFaces: 1,
    refineLandmarks: true,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5,
  });

  faceMesh.onResults(onResults);

  return faceMesh;
}

export async function createCamera(
  video: HTMLVideoElement,
  faceMesh: Awaited<ReturnType<typeof createFaceMesh>>,
  width = 1280,
  height = 720
) {
  const { Camera } = await import("@mediapipe/camera_utils");

  const camera = new Camera(video, {
    onFrame: async () => {
      await faceMesh.send({ image: video });
    },
    width,
    height,
  });

  return camera;
}
