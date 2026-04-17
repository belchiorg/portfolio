"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "800ms", label: "P99 end-to-end latency", color: "var(--accent-primary)" },
  { value: "< 4min", label: "Mean time to detect", color: "var(--accent-tertiary)" },
  { value: "70%", label: "Reduction in schema incidents", color: "var(--accent-secondary)" },
  { value: "60%", label: "On-call burden reduction", color: "#facc15" },
];

const principles = [
  {
    title: "Lag is a first-class metric",
    desc: "Consumer lag is the primary health signal for stream processing systems. It surfaces pressure before failures occur.",
  },
  {
    title: "Alerts should be actionable",
    desc: "An alert without a runbook is noise. Every alert maps to a defined response procedure before it fires in production.",
  },
  {
    title: "SLOs should reflect criticality tiers",
    desc: "Not all data pipelines have the same requirements. SLOs are defined per tier so teams aren't over-invested in low-priority paths.",
  },
  {
    title: "Observability ships with the platform",
    desc: "Pipelines should inherit dashboards and alerts by default. Observability cannot be optional.",
  },
];

export default function Reliability() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });

  return (
    <section
      id="reliability"
      className="py-28 px-6"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-xs font-mono tracking-widest uppercase mb-3"
            style={{ color: "var(--accent-primary)" }}
          >
            Operational Maturity
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Reliability in Production
          </h2>
          <p
            className="mt-4 text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Building systems that work under pressure requires the same care
            as building them in the first place.
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="rounded-lg border p-5 text-center"
              style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <div
                className="text-2xl sm:text-3xl font-semibold font-mono mb-1"
                style={{ color: s.color }}
              >
                {s.value}
              </div>
              <div
                className="text-xs leading-snug"
                style={{ color: "var(--text-muted)" }}
              >
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              className="rounded-lg border p-6"
              style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <h3
                className="text-sm font-semibold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
