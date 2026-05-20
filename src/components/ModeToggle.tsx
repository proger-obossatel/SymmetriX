"use client";

import { motion } from "framer-motion";
import type { AnalysisMode } from "@/lib/types";

interface ModeToggleProps {
  mode: AnalysisMode;
  onChange: (mode: AnalysisMode) => void;
}

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <div className="glass-panel relative flex p-1">
      {(["webcam", "image"] as const).map((m) => (
        <button
          key={m}
          onClick={() => onChange(m)}
          className={`relative z-10 flex-1 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
            mode === m ? "text-void" : "text-white/60 hover:text-white/90"
          }`}
        >
          {mode === m && (
            <motion.div
              layoutId="mode-pill"
              className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent to-accent2"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10 flex items-center justify-center gap-2">
            {m === "webcam" ? (
              <>
                <CameraIcon />
                Webcam
              </>
            ) : (
              <>
                <UploadIcon />
                Upload
              </>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}

function CameraIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  );
}
