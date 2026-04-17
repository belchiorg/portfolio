"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const DataPlatformScene = dynamic(() => import("./DataPlatformScene"), {
  ssr: false,
  loading: () => null,
});

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.2 + i * 0.13, duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Three.js — right half only, hidden on mobile */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to right, var(--bg-primary) 60%, transparent 85%)",
            pointerEvents: "none",
          }}
        />
        <div
          className="absolute inset-0 z-10 sm:hidden"
          style={{
            background: "var(--bg-primary)",
            pointerEvents: "none",
          }}
        />
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to top, var(--bg-primary) 0%, transparent 20%)",
            pointerEvents: "none",
          }}
        />
        <DataPlatformScene />
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="max-w-2xl">
          <motion.div
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div custom={0} variants={fadeUp} className="flex items-center gap-3">
              <div
                className="w-5 h-px"
                style={{ background: "var(--accent-primary)" }}
              />
              <span
                className="text-xs font-mono tracking-widest uppercase"
                style={{ color: "var(--accent-primary)" }}
              >
                Platform Engineer
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight"
              style={{ color: "var(--text-primary)", lineHeight: 1.05 }}
            >
              Guilherme
              <br />
              <span style={{ color: "var(--text-secondary)" }}>Belchior</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              className="text-base sm:text-lg leading-relaxed max-w-md"
              style={{ color: "var(--text-secondary)" }}
            >
              Building reliable data platforms and developer-facing
              infrastructure. Kafka, Spark, Elasticsearch — at scale and in
              production.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#case-studies"
                className="px-5 py-2.5 rounded text-sm font-medium transition-opacity duration-200 hover:opacity-90"
                style={{
                  background: "var(--accent-primary)",
                  color: "#0a0a0f",
                }}
              >
                View case studies
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded text-sm font-medium border transition-colors duration-200"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    "var(--text-muted)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border)")
                }
              >
                Get in touch
              </a>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              className="flex flex-wrap gap-4 pt-2"
            >
              {["Apache Kafka", "Apache Spark", "Elasticsearch", "Terraform"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {tech}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--bg-surface))",
        }}
      />
    </section>
  );
}
