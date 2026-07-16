"use client";

import { motion } from "framer-motion";
import { PerpendicularMark } from "@/components/ui/PerpendicularMark";
import { fadeUp } from "@/lib/motion";

const STATS = [
  { label: "Disciplines", value: "Strategy → Software → Scale" },
  { label: "Working across", value: "Consulting, Engineering, Product" },
  { label: "Built for", value: "Startups to Enterprise" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:py-36">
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
          <span className="text-[12.5px] font-semibold uppercase tracking-[0.18em]">About Perpendicular</span>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={1}
          className="mt-6 max-w-3xl text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.01em] md:text-5xl"
        >
          Creative technology.{" "}
          <span className="text-ink-muted">Real business impact.</span>
        </motion.h2>

        <div className="mt-14 grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={2}
            className="space-y-5 text-[16px] leading-relaxed text-ink-muted md:text-[17px]"
          >
            <p>
              Perpendicular combines strategy, technology, and innovation to
              help businesses solve complex challenges. We don&apos;t hand off
              a deliverable and disappear — we sit at the intersection of
              consulting and engineering, where most agencies stop short.
            </p>
            <p>
              We work across consulting, software engineering, automation,
              and product development to create solutions that drive
              measurable growth — for founders building their first product
              and enterprises modernizing their tenth.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={3}
            className="space-y-5"
          >
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="glass rounded-2xl px-5 py-4 transition-colors duration-300 hover:bg-white/[0.05] hover:border-violet/30"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  {stat.label}
                </div>
                <div className="mt-1.5 font-display text-[15px] font-medium text-ink">
                  {stat.value}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
