import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
}
interface User {
  public_repos: number;
  followers: number;
  following: number;
}

export function GitHubPanel() {
  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    fetch("https://api.github.com/users/nandinipatel183")
      .then((r) => r.json())
      .then(setUser)
      .catch(() => {});
    fetch("https://api.github.com/users/nandinipatel183/repos?sort=updated&per_page=6")
      .then((r) => r.json())
      .then((d) => Array.isArray(d) && setRepos(d))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Counter label="Public Repos" value={user?.public_repos ?? "—"} />
        <Counter label="Followers" value={user?.followers ?? "—"} />
        <Counter label="Following" value={user?.following ?? "—"} />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {repos.length === 0 &&
          Array.from({ length: 6 }).map((_, i) => <div key={i} className="glass h-32 animate-pulse rounded-2xl" />)}
        {repos.map((r, i) => (
          <motion.a
            key={r.id}
            href={r.html_url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass group block rounded-2xl p-5 transition hover:border-[color:var(--cyan)]/50"
          >
            <div className="flex items-center gap-2 font-display font-semibold">
              <Github className="h-4 w-4 text-[color:var(--cyan)]" />
              {r.name}
            </div>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{r.description || "No description."}</p>
            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
              {r.language && <span className="font-mono text-[color:var(--purple)]">{r.language}</span>}
              <span className="flex items-center gap-1"><Star className="h-3 w-3" />{r.stargazers_count}</span>
              <span className="flex items-center gap-1"><GitFork className="h-3 w-3" />{r.forks_count}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}

function Counter({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="glass rounded-2xl p-5 text-center">
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="text-gradient mt-1 font-display text-4xl font-bold">{value}</div>
    </div>
  );
}