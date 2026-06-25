import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import mascot from "@/assets/nandi-ai.png";

const INTRO = [
   "Hi there! 👋",
  "I'm NandiAI, your guide to Nandini Patel's portfolio.",
  "From AI-powered applications to full-stack development,",
  "let's explore her journey together."
];

export function NandiAI({ onOpenChat }: { onOpenChat: () => void }) {
  const [line, setLine] = useState(0);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    if (line >= INTRO.length) { setDone(true); return; }
    const full = INTRO[line];
    setTyped("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(id);
        setTimeout(() => setLine((l) => l + 1), 1400);
      }
    }, 45);
    return () => clearInterval(id);
  }, [line]);

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className="fixed bottom-6 right-6 z-50 flex items-end gap-3 select-none"
    >
      <AnimatePresence>
        {!minimized && (!done || typed) && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="glass mb-2 max-w-[260px] rounded-2xl px-4 py-3 text-sm shadow-[var(--shadow-glow)]"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--cyan)]">
              NandiAI
            </div>
            <div className="mt-1 text-foreground">
              {typed}
              <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-[color:var(--cyan)] align-middle" />
            </div>
            {done && (
              <button
                onClick={onOpenChat}
                className="mt-3 w-full rounded-lg border border-[color:var(--cyan)]/40 bg-[color:var(--cyan)]/10 py-1.5 text-xs font-medium text-[color:var(--cyan)] transition hover:bg-[color:var(--cyan)]/20"
              >
                Ask me anything →
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setMinimized((m) => !m)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -8, 0] }}
        transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
        className="relative h-24 w-24 rounded-full"
        aria-label="NandiAI assistant"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[color:var(--cyan)] to-[color:var(--purple)] opacity-30 blur-xl animate-glow-pulse" />
        <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[color:var(--cyan)]/60 bg-[color:var(--midnight)] shadow-[var(--shadow-glow)]">
          <img src={mascot} alt="NandiAI" className="h-full w-full object-cover object-top" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--purple)]/30 to-transparent" />
        </div>
      </motion.button>
    </motion.div>
  );
}