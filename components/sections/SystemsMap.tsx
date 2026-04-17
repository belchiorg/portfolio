"use client";

import { motion } from "framer-motion";

const layers = [
  {
    id: "ingestion",
    label: "01 — Ingestion",
    title: "Event Ingestion",
    desc: "Designing entry points that accept high-throughput event streams without data loss. Kafka topics, schema registries, and producer contracts.",
    color: "var(--accent-primary)",
    tech: ["Apache Kafka", "Schema Registry", "Kafka Connect"],
  },
  {
    id: "processing",
    label: "02 — Processing",
    title: "Stream & Batch Processing",
    desc: "Transforming raw events into clean, enriched datasets at scale. Stateful aggregations, windowed joins, and fault-tolerant pipelines.",
    color: "#f97316",
    tech: ["Apache Spark", "PySpark", "Structured Streaming"],
  },
  {
    id: "search",
    label: "03 — Search & Analytics",
    title: "Search & Indexing",
    desc: "Making operational data explorable. Index design, query performance, relevance tuning, and cluster operations.",
    color: "var(--accent-tertiary)",
    tech: ["Elasticsearch", "Kibana", "OpenSearch"],
  },
  {
    id: "observability",
    label: "04 — Observability",
    title: "Reliability & Observability",
    desc: "Instrumenting systems to understand their health. Consumer lag, throughput dashboards, alerting rules, and incident response runbooks.",
    color: "#facc15",
    tech: ["Prometheus", "Grafana", "OpenTelemetry"],
  },
  {
    id: "enablement",
    label: "05 — Enablement",
    title: "Platform Enablement",
    desc: "Building self-service tooling so product teams can publish and consume data streams without deep infrastructure expertise.",
    color: "var(--accent-secondary)",
    tech: ["Internal SDKs", "CLI tooling", "IaC (Terraform)"],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function SystemsMap() {
  return (
    <section
      id="systems-map"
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
            Platform Layers
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Inside the Data Platform
          </h2>
          <p
            className="mt-4 text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Modern data platforms are layered systems. Each layer has distinct
            reliability characteristics, failure modes, and operational
            responsibilities.
          </p>
        </motion.div>

        <motion.div
          className="space-y-1"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
          variants={containerVariants}
        >
          {layers.map((layer) => (
            <motion.div
              key={layer.id}
              variants={itemVariants}
              className="group flex gap-4 sm:gap-6 p-4 sm:p-5 rounded-lg border transition-colors duration-200 cursor-default"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-card)",
              }}
            >
              <div
                className="w-0.5 rounded-full flex-shrink-0 transition-opacity duration-200 opacity-40 group-hover:opacity-100"
                style={{ background: layer.color }}
              />
              <div className="flex-1 min-w-0">
                <p
                  className="text-xs font-mono mb-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {layer.label}
                </p>
                <h3
                  className="text-base font-medium mb-1.5"
                  style={{ color: "var(--text-primary)" }}
                >
                  {layer.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {layer.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {layer.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded font-mono"
                      style={{
                        background: "var(--bg-surface)",
                        color: "var(--text-muted)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
