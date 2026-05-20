"use client";

import { motion } from "framer-motion";

interface MetricCardProps {
  label: string;
  value: number;
  unit?: string;
  description: string;
  accent?: "cyan" | "purple" | "pink";
  delay?: number;
}

const accentMap = {
  cyan: "from-accent/30 to-accent/5 border-accent/20 text-accent",
  purple: "from-accent2/30 to-accent2/5 border-accent2/20 text-accent2",
  pink: "from-warn/30 to-warn/5 border-warn/20 text-warn",
};

export function MetricCard({
  label,
  value,
  unit = "%",
  description,
  accent = "cyan",
  delay = 0,
}: MetricCardProps) {
  const displayValue = value.toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-panel overflow-hidden p-1"
    >
      <div className={`rounded-xl border bg-gradient-to-br p-4 ${accentMap[accent]}`}>
        <p className="font-mono text-[10px] uppercase tracking-widest opacity-60">
          {label}
        </p>
        <div className="mt-2 flex items-end gap-1">
          <motion.span
            key={displayValue}
            initial={{ scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-mono text-3xl font-bold tabular-nums"
          >
            {displayValue}
          </motion.span>
          <span className="mb-1 font-mono text-sm opacity-50">{unit}</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-current opacity-80"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(value, 100)}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>
        <p className="mt-2 text-[11px] leading-snug opacity-50">{description}</p>
      </div>
    </motion.div>
  );
}
