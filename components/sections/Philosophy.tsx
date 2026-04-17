"use client";

import { motion } from "framer-motion";

const beliefs = [
  {
    n: "01",
    title: "Reduce cognitive load for other engineers",
    desc: "A good platform makes the right thing the easy thing. If using the platform correctly requires deep expertise, the platform has failed.",
  },
  {
    n: "02",
    title: "Make the safe path the default path",
    desc: "Schema validation, DLQ routing, and structured logging should come for free. Safety through convention, not enforcement.",
  },
  {
    n: "03",
    title: "Observability is part of the product",
    desc: "Systems that can't be observed can't be trusted in production. Instrumentation is a design decision, not an afterthought.",
  },
  {
    n: "04",
    title: "Understandability scales better than complexity",
    desc: "A system that every on-call engineer can reason about under pressure is more reliable than one optimised for elegance.",
  },
  {
    n: "05",
    title: "Reliability and developer experience are linked",
    desc: "Teams that struggle to use a platform work around it. Adoption is the first step to operational consistency.",
  },
];

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="py-28 px-6"
      style={{ background: "var(--bg-primary)" }}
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
            Engineering Philosophy
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            How I think about platforms
          </h2>
          <p
            className="mt-4 text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Platform decisions compound. The tradeoffs you make early
            determine what future teams can and cannot do.
          </p>
        </motion.div>

        <div className="space-y-px">
          {beliefs.map((b, i) => (
            <motion.div
              key={b.n}
              className="flex gap-8 py-7 border-t"
              style={{ borderColor: "var(--border)" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
            >
              <span
                className="text-xs font-mono pt-0.5 flex-shrink-0 w-6"
                style={{ color: "var(--text-muted)" }}
              >
                {b.n}
              </span>
              <div>
                <h3
                  className="text-base font-medium mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {b.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {b.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
