import { motion } from "framer-motion";

export function Finale() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-32">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative"
      >
        <div className="absolute inset-0 -m-32 animate-glow-pulse rounded-full bg-gradient-to-br from-[color:var(--cyan)]/30 to-[color:var(--purple)]/30 blur-3xl" />
        <div
          className="relative h-40 w-40 rounded-full bg-gradient-to-br from-[color:var(--cyan)] to-[color:var(--purple)] shadow-[var(--shadow-glow)]"
          style={{ animation: "float 6s ease-in-out infinite" }}
        >
          <div className="absolute inset-3 rounded-full bg-[color:var(--deep)]" />
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[color:var(--cyan)] to-[color:var(--purple)] opacity-60 blur-sm" />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-20 left-0 right-0 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-[color:var(--cyan)]">NandiAI</p>
        <p className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
          "Thank you for exploring Nandini's universe."
        </p>
        <p className="mt-2 text-muted-foreground">See you in the future.</p>
      </motion.div>
    </section>
  );
}