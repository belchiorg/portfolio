"use client";

import { motion } from "framer-motion";

const links = [
  { label: "GitHub", href: "https://github.com/belchiorg", icon: "↗" },
  { label: "LinkedIn", href: "https://linkedin.com/in/guilherme-belchior-52a248234", icon: "↗" },
  { label: "Email", href: "mailto:guilherme.belchior1@hotmail.com", icon: "→" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-xs font-mono tracking-widest uppercase mb-3"
            style={{ color: "var(--accent-primary)" }}
          >
            Contact
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Let&apos;s talk platforms
          </h2>
          <p
            className="text-base leading-relaxed mb-10"
            style={{ color: "var(--text-secondary)" }}
          >
            Interested in discussing data platform architecture, reliability
            engineering, or stream processing challenges? I&apos;m open to
            conversations about platform roles, consultancy, and
            collaboration.
          </p>

          <div className="flex flex-col gap-3">
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-5 py-3.5 rounded-lg border text-sm font-medium transition-colors duration-150 group"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--bg-card)",
                  color: "var(--text-secondary)",
                }}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                whileHover={{ borderColor: "var(--accent-primary)" }}
              >
                <span style={{ color: "var(--text-primary)" }}>{l.label}</span>
                <span
                  className="text-base transition-transform duration-150 group-hover:translate-x-0.5"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {l.icon}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-20 pt-8 border-t flex flex-wrap justify-between items-center gap-4"
          style={{ borderColor: "var(--border)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <span
            className="text-xs font-mono"
            style={{ color: "var(--text-muted)" }}
          >
            Guilherme Belchior — Platform Engineer
          </span>
          <span
            className="text-xs font-mono"
            style={{ color: "var(--text-muted)" }}
          >
            Built with Next.js + Three.js
          </span>
        </motion.div>
      </div>
    </section>
  );
}
