import { motion } from "framer-motion";
import { ReactNode } from "react";

export function Section({
  id,
  chapter,
  title,
  narration,
  children,
}: {
  id: string;
  chapter?: string;
  title: string;
  narration?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-7xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="mb-14"
      >
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-gradient">{title}</span>
        </h2>
        {narration && (
          <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            <span className="font-mono text-xs text-[color:var(--purple)]">NandiAI ▸ </span>
            {narration}
          </p>
        )}
      </motion.div>
      {children}
    </section>
  );
}