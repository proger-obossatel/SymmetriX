"use client";

import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-panel flex h-14 shrink-0 items-center justify-between px-6"
    >
      <div className="flex items-center gap-3">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent2/20">
          <div className="absolute inset-0 rounded-xl bg-accent/20 blur-md animate-pulse-glow" />
          <svg
            viewBox="0 0 24 24"
            className="relative h-5 w-5 text-accent"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3v18M3 12h18" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            <span className="text-gradient">SymmetriX</span>
          </h1>
          <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">
            Facial Symmetry AI
          </p>
        </div>
      </div>

      <div className="hidden items-center gap-6 sm:flex">
        <StatusPill label="Engine" value="MediaPipe FaceMesh" />
        <StatusPill label="Landmarks" value="468 pts" />
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-glow animate-pulse" />
          <span className="font-mono text-xs text-glow">LIVE</span>
        </div>
      </div>
    </motion.header>
  );
}

function StatusPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-right">
      <p className="font-mono text-[10px] uppercase tracking-wider text-white/30">
        {label}
      </p>
      <p className="text-xs text-white/70">{value}</p>
    </div>
  );
}
