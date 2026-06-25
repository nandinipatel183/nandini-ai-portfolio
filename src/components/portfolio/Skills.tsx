import { motion } from "framer-motion";

const GROUPS = [
  {
    name: "Languages",
    dot: "var(--cyan)",
    items: ["Java", "Python", "C++", "JavaScript"],
  },
  {
    name: "Core CS",
    dot: "var(--purple)",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    name: "Frameworks & Libraries",
    dot: "var(--magenta)",
    items: [
      "Spring Boot",
      "FastAPI",
      "Flask",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "LangChain",
      "LangGraph",
    ],
  },
  {
    name: "Databases",
    dot: "var(--cyan)",
    items: ["MySQL", "PostgreSQL", "Oracle", "Supabase"],
  },
  {
    name: "Tools & Technologies",
    dot: "var(--purple)",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Docker",
      "REST APIs",
      "IoT",
    ],
  },
];

export function Skills() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {GROUPS.map((g, gi) => (
        <motion.div
          key={g.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: gi * 0.1 }}
          className="glass rounded-3xl p-6"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-2 w-2 rounded-full" style={{ background: `oklch(${g.dot === "var(--cyan)" ? "0.85 0.18 210" : g.dot === "var(--purple)" ? "0.65 0.25 300" : "0.7 0.25 330"})` }} />
            <h3 className="font-display text-xl font-semibold">{g.name}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {g.items.map((s) => (
              <motion.span
                key={s}
                whileHover={{ scale: 1.08, y: -2 }}
                className="cursor-default rounded-xl border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-sm transition hover:border-[color:var(--cyan)]/50 hover:bg-[color:var(--cyan)]/10 hover:text-[color:var(--cyan)] hover:shadow-[0_0_20px_oklch(0.85_0.18_210/0.4)]"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}