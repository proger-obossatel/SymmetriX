"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FaceMeshResults } from "@/lib/faceMesh";
import { createCamera, createFaceMesh } from "@/lib/faceMesh";
import { drawLandmarkOverlay } from "@/lib/drawLandmarks";
import { analyzeSymmetry } from "@/lib/symmetry";
import { DEFAULT_METRICS, type AnalysisMode, type SymmetryMetrics } from "@/lib/types";

interface UseFaceAnalysisOptions {
  mode: AnalysisMode;
  imageSrc: string | null;
}

export function useFaceAnalysis({ mode, imageSrc }: UseFaceAnalysisOptions) {
  const videoRef = useRef<HTMLVideoElement>(null!);
  const imageRef = useRef<HTMLImageElement>(null!);
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const faceMeshRef = useRef<Awaited<ReturnType<typeof createFaceMesh>> | null>(null);
  const cameraRef = useRef<{ stop: () => void } | null>(null);
  const rafRef = useRef<number>(0);
  const imageSrcRef = useRef(imageSrc);

  const [metrics, setMetrics] = useState<SymmetryMetrics>(DEFAULT_METRICS);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  const latestLandmarksRef = useRef<{ x: number; y: number }[] | null>(null);

  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const video = videoRef.current;
    const image = imageRef.current;

    let source: HTMLVideoElement | HTMLImageElement | null = null;
    let w = 0;
    let h = 0;

    if (mode === "webcam" && video && video.readyState >= 2) {
      source = video;
      w = video.videoWidth;
      h = video.videoHeight;
    } else if (mode === "image" && image && image.complete && image.naturalWidth > 0) {
      source = image;
      w = image.naturalWidth;
      h = image.naturalHeight;
    }

    if (!source || w === 0 || h === 0) return;

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(source, 0, 0, w, h);

    const landmarks = latestLandmarksRef.current;
    if (landmarks) {
      drawLandmarkOverlay(ctx, landmarks, w, h);
    }
  }, [mode]);

  const onResults = useCallback(
    (results: FaceMeshResults) => {
      const landmarks = results.multiFaceLandmarks?.[0];
      if (landmarks) {
        latestLandmarksRef.current = landmarks;
        setMetrics(analyzeSymmetry(landmarks));
      } else {
        latestLandmarksRef.current = null;
        setMetrics({ ...DEFAULT_METRICS, faceDetected: false, timestamp: Date.now() });
      }
    },
    []
  );

  const processImage = useCallback(async () => {
    const image = imageRef.current;
    const mesh = faceMeshRef.current;
    if (!image || !mesh || !image.complete || image.naturalWidth === 0) return;
    await mesh.send({ image });
    renderFrame();
  }, [renderFrame]);

  useEffect(() => {
    imageSrcRef.current = imageSrc;
  }, [imageSrc]);

  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        setIsLoading(true);
        setError(null);

        if (faceMeshRef.current) {
          faceMeshRef.current.close();
          faceMeshRef.current = null;
        }

        const mesh = await createFaceMesh(onResults);
        if (!mounted) {
          mesh.close();
          return;
        }
        faceMeshRef.current = mesh;
        setIsLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load FaceMesh");
        setIsLoading(false);
      }
    }

    init();

    return () => {
      mounted = false;
      if (cameraRef.current) {
        cameraRef.current.stop();
        cameraRef.current = null;
      }
      if (faceMeshRef.current) {
        faceMeshRef.current.close();
        faceMeshRef.current = null;
      }
    };
  }, [onResults]);

  useEffect(() => {
    if (mode !== "webcam") {
      if (cameraRef.current) {
        cameraRef.current.stop();
        cameraRef.current = null;
      }
      setIsCameraActive(false);
      return;
    }

    const video = videoRef.current;
    const mesh = faceMeshRef.current;
    if (!video || !mesh || isLoading) return;

    const activeMesh = mesh;
    let cancelled = false;

    async function startCamera() {
      try {
        setError(null);
        const camera = await createCamera(video, activeMesh);
        if (cancelled) {
          camera.stop();
          return;
        }
        cameraRef.current = camera;
        await camera.start();
        if (!cancelled) setIsCameraActive(true);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Camera access denied. Please allow webcam permissions."
        );
        setIsCameraActive(false);
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      if (cameraRef.current) {
        cameraRef.current.stop();
        cameraRef.current = null;
      }
      setIsCameraActive(false);
    };
  }, [mode, isLoading]);

  useEffect(() => {
    if (mode !== "image" || !imageSrc) return;

    const image = imageRef.current;
    if (!image) return;

    const handleLoad = () => {
      processImage();
    };

    image.addEventListener("load", handleLoad);
    if (image.complete) handleLoad();

    return () => image.removeEventListener("load", handleLoad);
  }, [mode, imageSrc, processImage, isLoading]);

  useEffect(() => {
    const loop = () => {
      renderFrame();
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [renderFrame]);

  useEffect(() => {
    if (mode === "image" && imageSrc && faceMeshRef.current && !isLoading) {
      const t = setInterval(() => {
        processImage();
      }, 500);
      return () => clearInterval(t);
    }
  }, [mode, imageSrc, isLoading, processImage]);

  return {
    videoRef,
    imageRef,
    canvasRef,
    metrics,
    isLoading,
    error,
    isCameraActive,
  };
}
