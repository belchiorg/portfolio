"use client";

import { motion } from "framer-motion";

const navLinks = [
  { label: "Platform", href: "#systems-map" },
  { label: "Work", href: "#case-studies" },
  { label: "Reliability", href: "#reliability" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        borderBottom: "1px solid transparent",
        background: "rgba(10,10,15,0.7)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderColor: "var(--border)",
      }}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <a
        href="#hero"
        className="text-sm font-mono font-medium"
        style={{ color: "var(--text-primary)" }}
      >
        gb<span style={{ color: "var(--accent-primary)" }}>.</span>
      </a>

      <div className="hidden sm:flex items-center gap-6">
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-xs font-mono transition-colors duration-150"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-primary)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-muted)")
            }
          >
            {l.label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
