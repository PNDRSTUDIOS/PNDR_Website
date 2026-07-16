"use client";

import { motion } from "framer-motion";

interface GlowFieldProps {
  variant?: "hero" | "subtle";
}

/**
 * Ambient floating gradient blobs. Slow, soft, expensive-feeling drift —
 * never a hard edge, never a fast loop.
 */
export function GlowField({ variant = "subtle" }: GlowFieldProps) {
  const big = variant === "hero";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute rounded-full blur-[120px]"
        style={{
          width: big ? 560 : 380,
          height: big ? 560 : 380,
          background: "radial-gradient(circle, rgba(124,92,252,0.28), transparent 70%)",
          top: "-10%",
          left: "-8%",
        }}
        animate={{
          x: [0, 40, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full blur-[130px]"
        style={{
          width: big ? 480 : 320,
          height: big ? 480 : 320,
          background: "radial-gradient(circle, rgba(255,107,91,0.22), transparent 70%)",
          top: "10%",
          right: "-6%",
        }}
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      {big && (
        <motion.div
          className="absolute rounded-full blur-[140px]"
          style={{
            width: 420,
            height: 420,
            background: "radial-gradient(circle, rgba(124,92,252,0.14), transparent 70%)",
            bottom: "-15%",
            left: "30%",
          }}
          animate={{
            x: [0, 20, 0],
            y: [0, -25, 0],
          }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      )}
    </div>
  );
}
