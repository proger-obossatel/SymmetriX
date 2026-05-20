"use client";

import { motion } from "framer-motion";
import { MetricCard } from "./MetricCard";
import type { SymmetryMetrics } from "@/lib/types";

interface MetricsPanelProps {
  metrics: SymmetryMetrics;
  side: "left" | "right";
}

export function MetricsPanel({ metrics, side }: MetricsPanelProps) {
  const items =
    side === "left"
      ? [
          {
            label: "Symmetry Score",
            value: metrics.symmetryScore,
            description: "Bilateral landmark mirror deviation across midline",
            accent: "cyan" as const,
          },
          {
            label: "Eye Alignment",
            value: metrics.eyeAlignment,
            description: "Horizontal level between left and right eye centers",
            accent: "purple" as const,
          },
          {
            label: "Nose Centering",
            value: metrics.noseCentering,
            description: "Nose tip offset from computed facial midline",
            accent: "pink" as const,
          },
        ]
      : [
          {
            label: "Jaw Balance",
            value: metrics.jawBalance,
            description: "Left vs right jaw landmark distance symmetry",
            accent: "purple" as const,
          },
          {
            label: "Facial Thirds",
            value: metrics.facialThirdsBalance,
            description: "Upper, middle, lower face proportion vs ideal 1:1:1",
            accent: "cyan" as const,
          },
        ];

  return (
    <motion.aside
      initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="panel-scroll flex w-full flex-col gap-3 overflow-y-auto lg:w-56 xl:w-64"
    >
      {side === "left" && (
        <div className="glass-panel p-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
            Overall
          </p>
          <div className="mt-2 flex items-center justify-center">
            <SymmetryRing score={metrics.symmetryScore} detected={metrics.faceDetected} />
          </div>
          <p className="mt-3 text-center text-[11px] text-white/40">
            {metrics.faceDetected ? "Face tracked" : "Awaiting face…"}
          </p>
        </div>
      )}

      {items.map((item, i) => (
        <MetricCard
          key={item.label}
          {...item}
          delay={0.1 * i}
        />
      ))}

      {side === "right" && (
        <div className="glass-panel p-4 font-mono text-[10px] text-white/30">
          <p className="uppercase tracking-widest">Method</p>
          <p className="mt-2 leading-relaxed text-white/50">
            Metrics derived from 468 FaceMesh landmarks. Midline computed from
            nose bridge, forehead, and chin. Scores normalized 0–100.
          </p>
        </div>
      )}
    </motion.aside>
  );
}

function SymmetryRing({
  score,
  detected,
}: {
  score: number;
  detected: boolean;
}) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative h-32 w-32">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="8"
        />
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={detected ? "url(#ringGrad)" : "rgba(255,255,255,0.1)"}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.5 }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00e5ff" />
            <stop offset="100%" stopColor="#7c4dff" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          key={score}
          className="font-mono text-2xl font-bold text-gradient"
        >
          {detected ? score.toFixed(0) : "—"}
        </motion.span>
        <span className="text-[10px] text-white/40">SYMMETRY</span>
      </div>
    </div>
  );
}
