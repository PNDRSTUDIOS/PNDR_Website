"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { GlowField } from "@/components/ui/GlowField";
import { PerpendicularMark } from "@/components/ui/PerpendicularMark";
import { EASE_EXPO_OUT } from "@/lib/motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: EASE_EXPO_OUT },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-20">
      <GlowField variant="hero" />

      {/* Faint grid lines evoking the perpendicular motif */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-ink) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 40%, black, transparent)",
        }}
        aria-hidden="true"
      />

      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        custom={0}
        className="relative z-10 mb-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-[12.5px] font-medium text-ink-muted">
          <PerpendicularMark size={14} />
          Creative Tech Lab
        </span>
      </motion.div>

      <motion.h1
        initial="hidden"
        animate="show"
        variants={fadeUp}
        custom={1}
        className="relative z-10 max-w-4xl text-balance text-center font-display text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-6xl md:text-7xl"
      >
        Building Businesses{" "}
        <span className="relative inline-block">
          <span className="bg-gradient-to-r from-violet via-ink to-coral bg-clip-text text-transparent">
            Through Technology.
          </span>
        </span>
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="show"
        variants={fadeUp}
        custom={2}
        className="relative z-10 mx-auto mt-7 max-w-xl text-balance text-center text-[16.5px] leading-relaxed text-ink-muted md:text-lg"
      >
        We help startups, growing businesses, and enterprises transform ideas
        into scalable digital solutions — through strategy, software, and
        intelligent automation.
      </motion.p>

      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        custom={3}
        className="relative z-10 mt-11 flex flex-col items-center gap-4 sm:flex-row"
      >
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14.5px] font-semibold text-base transition-all hover:bg-violet hover:text-ink hover:shadow-[0_0_40px_rgba(124,92,252,0.4)]"
        >
          Book a Consultation
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href="#services"
          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3.5 text-[14.5px] font-semibold text-ink transition-all hover:border-ink-muted hover:bg-white/[0.03]"
        >
          View Services
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ink-faint"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
