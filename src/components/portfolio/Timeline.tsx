import { motion } from "framer-motion";

export function Timeline({ items }: { items: { title: string; org: string; meta?: string }[] }) {
  return (
    <div className="relative pl-8 before:absolute before:left-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-[color:var(--cyan)] before:via-[color:var(--purple)] before:to-transparent">
      {items.map((it, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="relative mb-7 last:mb-0"
        >
          <div className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full bg-[color:var(--cyan)] shadow-[0_0_15px_oklch(0.85_0.18_210/0.8)]" />
          <div className="glass rounded-2xl px-5 py-4">
            <div className="font-display text-base font-semibold">{it.title}</div>
            <div className="text-sm text-muted-foreground">{it.org}</div>
            {it.meta && (
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[color:var(--purple)]">{it.meta}</div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}