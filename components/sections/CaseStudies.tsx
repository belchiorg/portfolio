"use client";

import { motion } from "framer-motion";

const cases = [
  {
    id: "realtime-events",
    tag: "Event Streaming",
    title: "Real-Time Event Platform",
    context:
      "A product team needed sub-second event delivery from mobile clients to downstream analytics and search systems, handling 80k events per second at peak.",
    architecture:
      "Kafka cluster with topic-per-domain partitioning, Spark Structured Streaming consumers writing to Elasticsearch and an internal data lake in Parquet.",
    decisions: [
      "Chose idempotent producers with exactly-once semantics to prevent duplicate analytics records.",
      "Adopted schema evolution through Avro + Schema Registry to decouple producers from consumers.",
      "Designed topic compaction for entity state topics to bound storage growth.",
    ],
    challenges:
      "Consumer lag spikes during schema migrations caused downstream staleness. Resolved by blue-green consumer deployments and lag-based alerting with auto-scaling.",
    outcome:
      "P99 end-to-end latency under 800ms. Zero data loss over 14 months of production operation.",
    color: "var(--accent-primary)",
    accent: "#4f9cf9",
  },
  {
    id: "self-service-platform",
    tag: "Platform Enablement",
    title: "Self-Service Data Publishing Platform",
    context:
      "Engineering teams were bypassing platform tooling and writing ad-hoc Kafka producers, creating schema inconsistency and operational blind spots.",
    architecture:
      "Internal SDK wrapping the Kafka producer with schema registration, structured logging, and built-in DLQ routing. Backed by a Terraform module for topic provisioning.",
    decisions: [
      "Made schema registration mandatory at SDK init time — no topic write without a registered schema.",
      "Surfaced producer health metrics automatically to a Grafana template so teams got observability by default.",
      "Provided a CLI for local development that pointed to a sandbox cluster.",
    ],
    challenges:
      "Adoption required trust. Ran workshops, wrote runbooks, and shipped an escape hatch for advanced cases without breaking the default contract.",
    outcome:
      "Adopted by 12 product teams within 3 months. Reduced schema incidents by 70% in the first quarter.",
    color: "var(--accent-secondary)",
    accent: "#7c6af4",
  },
  {
    id: "search-system",
    tag: "Search & Observability",
    title: "Operational Search System",
    context:
      "Support and operations teams were querying the production database directly for incident investigation, creating performance risk and access control gaps.",
    architecture:
      "Kafka → Spark → Elasticsearch pipeline ingesting operational events. Kibana dashboards with saved queries for common investigation patterns.",
    decisions: [
      "Designed index mappings with explicit field types and date math to support efficient time-range queries.",
      "Used ILM policies to tier hot/warm/cold index allocation based on query recency.",
      "Implemented field-level security in Elasticsearch to enforce access controls per team.",
    ],
    challenges:
      "Shard sizing was underestimated initially. Rolled out a reindex strategy using aliases to migrate without downtime.",
    outcome:
      "Mean time to investigate reduced from hours to minutes. Database query pressure eliminated during incidents.",
    color: "var(--accent-tertiary)",
    accent: "#2dd4bf",
  },
  {
    id: "observability-layer",
    tag: "Reliability",
    title: "Platform Observability Layer",
    context:
      "Data platform health was opaque. Teams discovered failures from user complaints rather than instrumentation.",
    architecture:
      "Kafka consumer lag exporter feeding Prometheus, with Grafana dashboards templated per team. Alertmanager routing to PagerDuty and Slack.",
    decisions: [
      "Defined SLOs for consumer lag thresholds per topic criticality tier — not one-size-fits-all.",
      "Built reusable Grafana dashboard templates as code so new pipelines inherited observability automatically.",
      "Added dead letter queue monitoring as a first-class metric alongside throughput.",
    ],
    challenges:
      "Alert fatigue from mis-tuned lag thresholds in the first two weeks. Introduced 5-minute sustained-breach rules before firing.",
    outcome:
      "MTTD dropped from 40 minutes to under 4 minutes. On-call burden reduced by 60% over the following quarter.",
    color: "#facc15",
    accent: "#facc15",
  },
];

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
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
            Selected Work
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Case Studies
          </h2>
          <p
            className="mt-4 text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Detailed breakdowns of platform problems, the architecture
            decisions behind them, and what I learned from operating them in
            production.
          </p>
        </motion.div>

        <div className="space-y-6">
          {cases.map((c, i) => (
            <motion.article
              key={c.id}
              className="rounded-xl border p-7 sm:p-8"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-card)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span
                  className="text-xs font-mono px-2.5 py-1 rounded"
                  style={{
                    background: `${c.accent}18`,
                    color: c.accent,
                    border: `1px solid ${c.accent}30`,
                  }}
                >
                  {c.tag}
                </span>
              </div>

              <h3
                className="text-xl sm:text-2xl font-semibold mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                {c.title}
              </h3>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-5">
                  <div>
                    <p
                      className="text-xs font-mono uppercase tracking-wider mb-1.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Context
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {c.context}
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-xs font-mono uppercase tracking-wider mb-1.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Architecture
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {c.architecture}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <p
                      className="text-xs font-mono uppercase tracking-wider mb-1.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Key Decisions
                    </p>
                    <ul className="space-y-2">
                      {c.decisions.map((d, j) => (
                        <li key={j} className="flex gap-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          <span style={{ color: c.accent }} className="flex-shrink-0 mt-0.5">—</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p
                      className="text-xs font-mono uppercase tracking-wider mb-1.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Outcome
                    </p>
                    <p className="text-sm leading-relaxed font-medium" style={{ color: "var(--text-primary)" }}>
                      {c.outcome}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
