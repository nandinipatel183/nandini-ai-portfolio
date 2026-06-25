import { useEffect, useState } from "react";

const LINKS = [
  { id: "chapter-1", label: "About" },
  { id: "chapter-2", label: "Education" },
  { id: "chapter-3", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "academy", label: "Academy" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled ? "backdrop-blur-xl bg-background/60 border-b border-white/10" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-display text-lg font-bold tracking-tight"
        >
          <span className="text-gradient">Nandini</span>
          <span className="text-foreground">.</span>
        </button>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="rounded-full px-3 py-1.5 text-sm text-foreground/70 transition hover:bg-white/5 hover:text-[color:var(--cyan)]"
            >
              {l.label}
            </button>
          ))}
        </div>
        <select
          onChange={(e) => {
            if (e.target.value) go(e.target.value);
            e.currentTarget.selectedIndex = 0;
          }}
          className="md:hidden rounded-full border border-white/15 bg-background/80 px-3 py-1.5 text-sm"
        >
          <option value="">Menu</option>
          {LINKS.map((l) => (
            <option key={l.id} value={l.id}>
              {l.label}
            </option>
          ))}
        </select>
      </nav>
    </header>
  );
}