import { motion } from "framer-motion";
import { Github } from "lucide-react";

const PROJECTS = [
  {
    name: "Snap-Class",
    tagline: "AI Smart Classroom Assistant",
    features: ["Face Recognition", "Voice Recognition", "Attendance Automation", "Cloud Integration"],
    glow: "0.85 0.18 210",
    icon: "🎓",
  },
  {
    name: "SahaYatri",
    tagline: "AI Lost & Found Platform",
    features: ["Image Similarity Search", "Automated Notifications", "Backend Reporting"],
    glow: "0.65 0.25 300",
    icon: "🧭",
  },
  {
    name: "DAVV Saarthi",
    tagline: "AI Admission Guidance System",
    features: ["Eligibility Prediction", "College Recommendation", "ML Integration", "Role-Based System"],
    glow: "0.7 0.25 330",
    icon: "🎯",
  },
];

export function Projects() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PROJECTS.map((p, i) => (
        <motion.div
          key={p.name}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -8 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.6 }}
          className="group relative"
        >
          <div className="glass relative h-full overflow-hidden rounded-3xl p-7">
            <div
              className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition group-hover:opacity-100"
              style={{ background: `radial-gradient(circle at 50% 0%, oklch(${p.glow} / 0.25), transparent 60%)` }}
            />
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-2xl">
              {p.icon}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--cyan)]">
              Memory Capsule {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-1 font-display text-2xl font-semibold">{p.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
            <ul className="mt-5 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <span className="h-1 w-1 rounded-full bg-[color:var(--cyan)]" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-2 opacity-0 transition group-hover:opacity-100">
              <a
                href="https://github.com/nandinipatel183"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-xs hover:border-[color:var(--cyan)]/50"
              >
                <Github className="h-3 w-3" /> View on GitHub
              </a>
            </div>
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-30 blur-2xl"
              style={{ background: `oklch(${p.glow})` }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}