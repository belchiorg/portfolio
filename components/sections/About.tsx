"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-xs font-mono tracking-widest uppercase mb-3"
            style={{ color: "var(--accent-primary)" }}
          >
            About
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Guilherme Belchior
          </h2>
        </motion.div>

        <motion.div
          className="space-y-5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            I work at the intersection of data infrastructure, stream
            processing, and developer enablement. My focus is building
            platforms that handle complex data movement reliably — and that
            other engineers can actually use without a manual.
          </p>
          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            The problems I find most interesting involve distributed systems
            under pressure: consumer lag during traffic spikes, schema
            evolution without downtime, and instrumentation that surfaces
            failures before they affect users.
          </p>
          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            I care about operational clarity as much as architecture. Systems
            that are hard to understand are hard to run safely — and that
            matters as much as throughput numbers.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
