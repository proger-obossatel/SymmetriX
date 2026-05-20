"use client";

import { motion } from "framer-motion";
import { ImageUpload } from "./ImageUpload";
import type { AnalysisMode, SymmetryMetrics } from "@/lib/types";

interface AnalysisViewportProps {
  mode: AnalysisMode;
  imageSrc: string | null;
  onImageSelect: (src: string) => void;
  videoRef: React.RefObject<HTMLVideoElement>;
  imageRef: React.RefObject<HTMLImageElement>;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  metrics: SymmetryMetrics;
  isLoading: boolean;
  error: string | null;
  isCameraActive: boolean;
}

export function AnalysisViewport({
  mode,
  imageSrc,
  onImageSelect,
  videoRef,
  imageRef,
  canvasRef,
  metrics,
  isLoading,
  error,
  isCameraActive,
}: AnalysisViewportProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-panel relative flex min-h-0 flex-1 flex-col overflow-hidden"
    >
      <div className="scan-overlay relative flex-1 overflow-hidden rounded-2xl bg-void/80">
        <div className="absolute inset-0 grid-bg opacity-60" />

        {mode === "webcam" && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover opacity-0"
            playsInline
            muted
            autoPlay
          />
        )}

        {mode === "image" && imageSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imageRef}
            src={imageSrc}
            alt="Uploaded face"
            className="absolute inset-0 h-full w-full object-contain"
            crossOrigin="anonymous"
          />
        )}

        {mode === "image" && !imageSrc && (
          <img ref={imageRef} alt="" className="hidden" />
        )}

        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-contain"
        />

        {mode === "image" && (
          <ImageUpload onImageSelect={onImageSelect} hasImage={!!imageSrc} />
        )}

        {isLoading && <LoadingOverlay />}
        {error && <ErrorBanner message={error} />}

        <HUD metrics={metrics} isCameraActive={isCameraActive} mode={mode} />
      </div>
    </motion.div>
  );
}

function LoadingOverlay() {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-void/80 backdrop-blur-md">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-accent/20 border-t-accent" />
      <p className="mt-4 font-mono text-sm text-white/50">Initializing FaceMesh…</p>
    </div>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="absolute bottom-20 left-4 right-4 z-30 rounded-xl border border-warn/30 bg-warn/10 px-4 py-3 text-center text-sm text-warn backdrop-blur-md">
      {message}
    </div>
  );
}

function HUD({
  metrics,
  isCameraActive,
  mode,
}: {
  metrics: SymmetryMetrics;
  isCameraActive: boolean;
  mode: AnalysisMode;
}) {
  return (
    <>
      <div className="pointer-events-none absolute left-4 top-4 z-10 font-mono text-[10px] text-white/50">
        <div className="glass-panel px-3 py-2">
          <span className="text-accent">MODE</span>{" "}
          {mode === "webcam" ? "WEBCAM" : "IMAGE"}
        </div>
      </div>

      <div className="pointer-events-none absolute right-4 top-4 z-10 font-mono text-[10px]">
        <div className="glass-panel flex items-center gap-2 px-3 py-2">
          <span
            className={`h-2 w-2 rounded-full ${
              metrics.faceDetected ? "bg-glow animate-pulse" : "bg-white/20"
            }`}
          />
          <span className={metrics.faceDetected ? "text-glow" : "text-white/40"}>
            {metrics.faceDetected ? "FACE DETECTED" : "NO FACE"}
          </span>
        </div>
      </div>

      {mode === "webcam" && (
        <div className="pointer-events-none absolute bottom-4 left-4 z-10 font-mono text-[10px] text-white/40">
          <div className="glass-panel px-3 py-2">
            CAM {isCameraActive ? "ACTIVE" : "STARTING…"}
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute bottom-4 right-4 z-10">
        <div className="glass-panel px-4 py-3 text-right">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/30">
            Live Symmetry
          </p>
          <p className="font-mono text-2xl font-bold text-gradient tabular-nums">
            {metrics.faceDetected ? metrics.symmetryScore.toFixed(1) : "—"}
            <span className="text-sm text-white/40">%</span>
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2">
        <div className="flex flex-col gap-1">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-6 w-0.5 bg-gradient-to-b from-transparent via-accent/40 to-transparent"
              style={{ opacity: metrics.faceDetected ? 1 - i * 0.1 : 0.2 }}
            />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute right-4 top-1/2 z-10 -translate-y-1/2">
        <div className="flex flex-col gap-1">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-6 w-0.5 bg-gradient-to-b from-transparent via-accent2/40 to-transparent"
              style={{ opacity: metrics.faceDetected ? 1 - i * 0.1 : 0.2 }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
