import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass relative mx-auto max-w-3xl overflow-hidden rounded-3xl p-10"
    >
      <div className="absolute inset-0 neural-grid opacity-20" />
      <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[color:var(--cyan)]/40 bg-[color:var(--cyan)]/10 shadow-[var(--shadow-glow)]">
          <GraduationCap className="h-10 w-10 text-[color:var(--cyan)]" />
        </div>
        <div className="flex-1">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--purple)]">Holographic University Card</div>
          <h3 className="mt-1 font-display text-2xl font-semibold">M.Tech IT — Integrated 5-Year Program</h3>
          <p className="text-muted-foreground">International Institute of Professional Studies (IIPS), DAVV Indore</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Stat label="CGPA" value="8.78" />
            <Stat label="Expected Graduation" value="2027" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-2">
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="font-display text-xl font-semibold text-[color:var(--cyan)]">{value}</div>
    </div>
  );
}