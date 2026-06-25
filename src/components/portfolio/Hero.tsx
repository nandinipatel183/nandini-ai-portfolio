import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, MessageSquare, FolderGit2 } from "lucide-react";

const TAGLINE = "Building intelligent systems with AI, Machine Learning, Java and Python.";

export function Hero({ onChat }: { onChat: () => void }) {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(TAGLINE.slice(0, i));
      if (i >= TAGLINE.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 neural-grid opacity-30" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--cyan)] to-transparent opacity-50" />
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-[color:var(--cyan)]/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[10%] bottom-[15%] h-96 w-96 rounded-full bg-[color:var(--purple)]/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[color:var(--cyan)]/30 bg-[color:var(--cyan)]/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-[color:var(--cyan)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--cyan)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--cyan)]" />
          </span>
          NandiAI System Online
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="font-display text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
        >
          <span className="text-gradient">Nandini</span>
          <br />
          <span className="text-foreground">Patel</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 font-mono text-sm uppercase tracking-[0.4em] text-muted-foreground sm:text-base"
        >
          AI Engineer · Software Developer · Problem Solver
        </motion.div>

        <p className="mx-auto mt-8 min-h-[3rem] max-w-2xl text-base text-foreground/80 sm:text-lg">
          {typed}
          <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-[color:var(--cyan)] align-middle" />
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => scrollTo("chapter-1")}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--cyan)] to-[color:var(--purple)] px-7 py-3 font-medium text-[color:var(--deep)] shadow-[var(--shadow-glow)] transition hover:scale-105"
          >
            Explore My Journey
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
          <button
            onClick={onChat}
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--cyan)]/40 bg-white/5 px-7 py-3 font-medium text-foreground backdrop-blur transition hover:border-[color:var(--cyan)] hover:bg-[color:var(--cyan)]/10"
          >
            <MessageSquare className="h-4 w-4" />
            Talk to NandiAI
          </button>
          <button
            onClick={() => scrollTo("projects")}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 font-medium text-foreground/80 transition hover:border-white/40"
          >
            <FolderGit2 className="h-4 w-4" />
            View Projects
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
      >
        scroll ↓ to begin
      </motion.div>
    </section>
  );
}