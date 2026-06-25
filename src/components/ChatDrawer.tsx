import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { X, Send } from "lucide-react";

interface Msg { role: "user" | "ai"; text: string; }

const KB: { keywords: string[]; answer: string }[] = [
  { keywords: ["who", "nandini", "about"], answer: "Nandini Patel is an M.Tech IT (Integrated 5-yr) student at IIPS, DAVV Indore with an 8.78 CGPA, passionate about AI, ML, and scalable software systems. She's also an educator on YouTube." },
  { keywords: ["project", "build", "snap", "sahayatri", "saarthi"], answer: "Her flagship projects: Snap-Class (AI smart classroom with face & voice recognition), SahaYatri (AI lost & found with image similarity search), and DAVV Saarthi (ML-based admission guidance system)." },
  { keywords: ["tech", "stack", "language", "skill", "framework"], answer: "Languages: Java, Python, C++, JavaScript. Frameworks: Spring Boot, PyTorch, Scikit-learn, Pandas, NumPy. Databases: MySQL, PostgreSQL, Oracle, Supabase. Tools: Git, GitHub, VS Code." },
  { keywords: ["contact", "email", "reach", "hire"], answer: "Reach out via email at nandinipatelnp18@gmail.com, or connect on LinkedIn (in/nandinipatelnp18) and GitHub (nandinipatel183)." },
  { keywords: ["achievement", "certif", "award"], answer: "Certifications: AI-ML (Applied School & DebugShala), Java (QSpiders), IoT Product Development (IIPS DAVV + UPSYS). Plus leadership at Datacode.in, FeedBox, NCC Air Wing." },
  { keywords: ["youtube", "teach", "tutorial", "video", "academy"], answer: "Nandini runs the 'Nandini Academy' YouTube channel teaching Python, Java, AI/ML concepts, DSA, and interview prep. Check @nandinipatel7403." },
  { keywords: ["education", "study", "college", "university"], answer: "M.Tech IT (Integrated 5-Year) at International Institute of Professional Studies (IIPS), DAVV Indore. CGPA 8.78. Expected graduation: 2027." },
  { keywords: ["leetcode", "dsa", "problem"], answer: "She actively solves DSA problems on LeetCode (u/nandinipatel183) building strong algorithmic foundations." },
];

function answer(q: string): string {
  const lower = q.toLowerCase();
  let best = { score: 0, ans: "I'm still learning! Try asking about her projects, skills, education, YouTube channel, or how to contact her." };
  for (const item of KB) {
    const score = item.keywords.filter((k) => lower.includes(k)).length;
    if (score > best.score) best = { score, ans: item.answer };
  }
  return best.ans;
}

export function ChatDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ai", text: "Hi! I'm NandiAI. Ask me anything about Nandini — her projects, skills, journey, or how to get in touch." },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = () => {
    const q = input.trim();
    if (!q) return;
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { role: "ai", text: answer(q) }]), 500);
  };

  const suggestions = ["Who is Nandini?", "What projects has she built?", "What tech does she use?", "How can I contact her?"];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="glass fixed right-0 top-0 z-[61] flex h-full w-full max-w-md flex-col border-l border-[color:var(--cyan)]/30"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--cyan)]">Online</div>
                <h3 className="font-display text-lg font-semibold">NandiAI Assistant</h3>
              </div>
              <button onClick={onClose} className="rounded-full p-2 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </header>
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.role === "user"
                      ? "bg-[color:var(--cyan)] text-[color:var(--deep)]"
                      : "glass border border-[color:var(--purple)]/30"
                  }`}>{m.text}</div>
                </motion.div>
              ))}
              <div ref={endRef} />
            </div>
            <div className="flex flex-wrap gap-2 px-5 pb-2">
              {suggestions.map((s) => (
                <button key={s} onClick={() => { setInput(s); setTimeout(send, 50); }}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-muted-foreground hover:border-[color:var(--cyan)]/50 hover:text-[color:var(--cyan)]">
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); send(); }}
              className="flex gap-2 border-t border-white/10 p-4"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask NandiAI…"
                className="flex-1 rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-[color:var(--cyan)]/60"
              />
              <button type="submit" className="rounded-xl bg-gradient-to-br from-[color:var(--cyan)] to-[color:var(--purple)] px-4 text-[color:var(--deep)] transition hover:opacity-90">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}