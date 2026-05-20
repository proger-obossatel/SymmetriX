"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "./Navbar";
import { ModeToggle } from "./ModeToggle";
import { MetricsPanel } from "./MetricsPanel";
import { AnalysisViewport } from "./AnalysisViewport";
import { useFaceAnalysis } from "@/hooks/useFaceAnalysis";
import type { AnalysisMode } from "@/lib/types";

export function AnalyzerApp() {
  const [mode, setMode] = useState<AnalysisMode>("webcam");
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  const handleModeChange = useCallback((newMode: AnalysisMode) => {
    setMode(newMode);
    if (newMode === "webcam") {
      setImageSrc(null);
    }
  }, []);

  const {
    videoRef,
    imageRef,
    canvasRef,
    metrics,
    isLoading,
    error,
    isCameraActive,
  } = useFaceAnalysis({ mode, imageSrc });

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-void">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-accent2/5 blur-[120px]" />
      </div>

      <div className="relative z-10 flex h-full flex-col gap-3 p-3 md:p-4">
        <Navbar />

        <div className="flex justify-center">
          <ModeToggle mode={mode} onChange={handleModeChange} />
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-3 lg:flex-row">
          <div className="hidden lg:block">
            <MetricsPanel metrics={metrics} side="left" />
          </div>

          <main className="flex min-h-0 min-w-0 flex-1 flex-col">
            <AnalysisViewport
              mode={mode}
              imageSrc={imageSrc}
              onImageSelect={setImageSrc}
              videoRef={videoRef}
              imageRef={imageRef}
              canvasRef={canvasRef}
              metrics={metrics}
              isLoading={isLoading}
              error={error}
              isCameraActive={isCameraActive}
            />
          </main>

          <div className="hidden lg:block">
            <MetricsPanel metrics={metrics} side="right" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:hidden"
        >
          <MobileMetric label="Symmetry" value={metrics.symmetryScore} />
          <MobileMetric label="Eyes" value={metrics.eyeAlignment} />
          <MobileMetric label="Nose" value={metrics.noseCentering} />
          <MobileMetric label="Jaw" value={metrics.jawBalance} />
          <MobileMetric label="Thirds" value={metrics.facialThirdsBalance} />
          <div className="glass-panel flex items-center justify-center p-2 font-mono text-[10px] text-white/40">
            {metrics.faceDetected ? "● TRACKING" : "○ NO FACE"}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function MobileMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass-panel p-3">
      <p className="font-mono text-[10px] uppercase text-white/40">{label}</p>
      <p className="font-mono text-xl font-bold text-accent">{value.toFixed(1)}%</p>
    </div>
  );
}
