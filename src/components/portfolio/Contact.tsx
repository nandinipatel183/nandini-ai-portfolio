import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Code2, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const LINKS = [
  { Icon: Mail, label: "Email", value: "nandinipatelnp18@gmail.com", href: "mailto:nandinipatelnp18@gmail.com" },
  { Icon: Linkedin, label: "LinkedIn", value: "in/nandinipatelnp18", href: "https://www.linkedin.com/in/nandinipatelnp18" },
  { Icon: Github, label: "GitHub", value: "nandinipatel183", href: "https://github.com/nandinipatel183" },
  { Icon: Code2, label: "LeetCode", value: "u/nandinipatel183", href: "https://leetcode.com/u/nandinipatel183/" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        {LINKS.map((l, i) => (
          <motion.a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 4 }}
            className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-[color:var(--cyan)]/50"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[color:var(--cyan)]/10 text-[color:var(--cyan)]">
              <l.Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{l.label}</div>
              <div className="font-medium">{l.value}</div>
            </div>
          </motion.a>
        ))}
      </div>

      <motion.form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
          setTimeout(() => setSent(false), 5000);
        }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass space-y-3 rounded-2xl p-6"
      >
        <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--cyan)]">Communication Terminal</div>
        <h3 className="font-display text-xl font-semibold">Send a message</h3>
        <input required placeholder="Your name" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 outline-none transition focus:border-[color:var(--cyan)]/60" />
        <input required type="email" placeholder="Email" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 outline-none transition focus:border-[color:var(--cyan)]/60" />
        <textarea required placeholder="Your message" rows={4} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 outline-none transition focus:border-[color:var(--cyan)]/60" />
        <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[color:var(--cyan)] to-[color:var(--purple)] py-3 font-medium text-[color:var(--deep)] shadow-[var(--shadow-glow)] transition hover:scale-[1.02]">
          {sent ? (<><CheckCircle2 className="h-4 w-4" /> Message received</>) : (<><Send className="h-4 w-4" /> Transmit</>)}
        </button>
        {sent && (
          <p className="text-center text-sm text-[color:var(--cyan)]">
            NandiAI: "Message received. Nandini will get back to you soon."
          </p>
        )}
      </motion.form>
    </div>
  );
}