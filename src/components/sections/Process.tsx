"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PerpendicularMark } from "@/components/ui/PerpendicularMark";
import { fadeUp } from "@/lib/motion";

const STEPS = [
  {
    title: "Understand",
    description:
      "We start by mapping the real problem — operational, technical, or strategic — before touching a single line of code.",
  },
  {
    title: "Architect",
    description:
      "We design the system: technical architecture, product scope, and the shortest credible path to value.",
  },
  {
    title: "Build",
    description:
      "Engineers, creators, and thinkers ship in tight cycles — software, automation, and product working in parallel.",
  },
  {
    title: "Scale",
    description:
      "We stay close after launch, hardening what works and evolving the system as the business grows.",
  },
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const spineHeight = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="process" className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
          className="flex items-center gap-3 text-ink-faint"
        >
          <PerpendicularMark size={18} />
          <span className="text-[12.5px] font-semibold uppercase tracking-[0.18em]">How We Work</span>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={1}
          className="mt-6 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.01em] md:text-5xl"
        >
          A straight line from{" "}
          <span className="text-ink-muted">problem to product.</span>
        </motion.h2>

        <div ref={containerRef} className="relative mt-16">
          {/* Vertical connecting line — the perpendicular spine */}
          <div className="absolute left-[23px] top-2 bottom-2 w-px bg-line-strong md:left-[27px]" aria-hidden="true" />
          {/* Animated fill that grows as the steps scroll into view */}
          <motion.div
            className="absolute left-[23px] top-2 w-px origin-top bg-gradient-to-b from-violet via-violet to-coral md:left-[27px]"
            style={{ scaleY: spineHeight, height: "calc(100% - 1rem)" }}
            aria-hidden="true"
          />

          <div className="space-y-10">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                custom={i}
                className="relative flex gap-6 pl-0 md:gap-8"
              >
                <motion.div
                  initial={{ scale: 0.7 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.4, delay: i * 0.1 + 0.15, ease: "easeOut" }}
                  className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full glass md:h-14 md:w-14"
                >
                  <PerpendicularMark size={18} />
                </motion.div>
                <div className="pt-1.5">
                  <h3 className="font-display text-lg font-semibold text-ink md:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
