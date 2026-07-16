"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Code2,
  Sparkles,
  Rocket,
  ArrowUpRight,
} from "lucide-react";
import { PerpendicularMark } from "@/components/ui/PerpendicularMark";
import { fadeUp } from "@/lib/motion";

const SERVICES = [
  {
    icon: Briefcase,
    title: "Business Support",
    description:
      "Helping businesses streamline operations and unlock growth opportunities.",
    points: ["Business Consulting", "Process Optimization", "Digital Transformation", "Startup Assistance"],
  },
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Building scalable digital products and enterprise-grade software.",
    points: ["Web Applications", "SaaS Platforms", "Mobile Applications", "API Development"],
  },
  {
    icon: Sparkles,
    title: "Automation & AI",
    description: "Reducing manual work through intelligent systems.",
    points: ["AI Integrations", "Workflow Engineering", "Data Solutions", "Internal Tools"],
  },
  {
    icon: Rocket,
    title: "Product Innovation",
    description: "Turning ideas into market-ready products.",
    points: ["MVP Development", "Product Design", "Technical Architecture", "Product Scaling"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
          className="flex items-center gap-3 text-ink-faint"
        >
          <PerpendicularMark size={18} />
          <span className="text-[12.5px] font-semibold uppercase tracking-[0.18em]">What We Do</span>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={1}
          className="mt-6 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.01em] md:text-5xl"
        >
          Four disciplines.{" "}
          <span className="text-ink-muted">One outcome.</span>
        </motion.h2>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-3xl glass p-8 transition-all duration-300 hover:border-line-strong"
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      i % 2 === 0
                        ? "radial-gradient(circle, rgba(124,92,252,0.35), transparent 70%)"
                        : "radial-gradient(circle, rgba(255,107,91,0.3), transparent 70%)",
                  }}
                />

                <div className="relative z-10 flex items-start justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line-strong bg-white/[0.03] transition-colors duration-300 group-hover:border-violet/40"
                  >
                    <Icon size={20} className="text-ink" strokeWidth={1.6} />
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-ink-faint opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </div>

                <h3 className="relative z-10 mt-6 font-display text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                  {service.description}
                </p>

                <ul className="relative z-10 mt-6 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full border border-line px-3 py-1 text-[12px] font-medium text-ink-muted"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
