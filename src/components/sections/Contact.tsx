"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { GlowField } from "@/components/ui/GlowField";
import { PerpendicularMark } from "@/components/ui/PerpendicularMark";
import { fadeUp } from "@/lib/motion";

const PROJECT_TYPES = [
  "Business Consulting",
  "Web or Mobile App",
  "SaaS Platform",
  "Automation / AI",
  "Product / MVP",
  "Something Else",
];

type FormState = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormState>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    // Wire this up to your form backend of choice (Formspree, Resend, a
    // serverless function, etc). See the deployment guide for options.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
  }

  return (
    <section id="contact" className="relative px-6 py-28 md:py-36">
      <GlowField />
      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
          className="flex items-center justify-center gap-3 text-ink-faint"
        >
          <PerpendicularMark size={18} />
          <span className="text-[12.5px] font-semibold uppercase tracking-[0.18em]">Get In Touch</span>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={1}
          className="mt-6 text-balance text-center font-display text-3xl font-semibold leading-tight tracking-[-0.01em] md:text-5xl"
        >
          Let&apos;s build something meaningful.
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={2}
          className="mx-auto mt-4 max-w-md text-balance text-center text-[15.5px] leading-relaxed text-ink-muted"
        >
          Tell us where you&apos;re stuck or where you want to go. We&apos;ll
          get back to you within one business day.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={3}
          className="mt-12 rounded-3xl glass p-6 md:p-10"
        >
          {status === "success" ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <CheckCircle2 size={36} className="text-violet" />
              <h3 className="font-display text-xl font-semibold text-ink">
                Message sent.
              </h3>
              <p className="max-w-xs text-[14.5px] text-ink-muted">
                Thanks for reaching out — we&apos;ll be in touch within one
                business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
              <Field label="Name" id="name" name="name" required placeholder="Jane Doe" />
              <Field label="Company" id="company" name="company" placeholder="Acme Inc." />
              <Field
                label="Email"
                id="email"
                name="email"
                type="email"
                required
                placeholder="jane@acme.com"
              />
              <div className="flex flex-col gap-2">
                <label htmlFor="projectType" className="text-[13px] font-medium text-ink-muted">
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  required
                  defaultValue=""
                  className="rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-[14.5px] text-ink outline-none transition-all duration-200 focus:border-violet/50 focus:shadow-[0_0_0_3px_rgba(124,92,252,0.12)]"
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-base-elevated">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="message" className="text-[13px] font-medium text-ink-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="What are you trying to build or solve?"
                  className="resize-none rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-[14.5px] text-ink outline-none transition-all duration-200 placeholder:text-ink-faint focus:border-violet/50 focus:shadow-[0_0_0_3px_rgba(124,92,252,0.12)]"
                />
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-[14.5px] font-semibold text-base transition-all hover:bg-violet hover:text-ink disabled:opacity-60 md:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  id: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}

function Field({ label, id, name, type = "text", required, placeholder }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-medium text-ink-muted">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-[14.5px] text-ink outline-none transition-all duration-200 placeholder:text-ink-faint focus:border-violet/50 focus:shadow-[0_0_0_3px_rgba(124,92,252,0.12)]"
      />
    </div>
  );
}
