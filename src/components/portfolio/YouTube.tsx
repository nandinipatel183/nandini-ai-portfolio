import { motion } from "framer-motion";
import { Youtube, Play } from "lucide-react";

const BADGES = ["🏆 Technology Educator", "🎥 Content Creator", "👩‍💻 Software Engineer", "🤖 AI Enthusiast", "📚 Mentor"];

const CHANNEL_URL = "https://www.youtube.com/@nandinipatel7403";
const VIDEO_IDS = [
  "5z1v3zZptTw", "2J1YvSraAcM", "mQxrGcR5SnI", "eMgozQ8PzOg",
  "ZfX2bvciOsc", "JuX9M6NMzto", "wo_-p_tSYuc", "yzFJUs8wyXI",
  "KMYPZydN_o8", "-a8KV8YVsUs", "CKtPGiXGDsY", "S1t5HgAwjSI",
  "TunAqQMVEH8", "8FZ1YMOzykI", "1eYKa0l5dEw", "Bre_AMRtCgE",
  "xw8kr3EQgzQ", "vk_Etttzyms", "Mru05PhvQRI", "xhNgA7b6wXI",
  "_Bj95pQlWNU",
];

export function YouTubeSection() {
  return (
    <div className="space-y-10">
      <motion.a
        href={CHANNEL_URL}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.01 }}
        className="glass group relative block overflow-hidden rounded-3xl p-8 md:p-12"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 30% 50%, oklch(0.65 0.28 25 / 0.5), transparent 60%), radial-gradient(circle at 80% 50%, oklch(0.85 0.18 210 / 0.5), transparent 60%)",
          }}
        />
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[color:var(--cyan)]">
              <Youtube className="h-4 w-4 text-red-500" /> Nandini Academy
            </div>
            <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Learn With Nandini</h3>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Beyond building intelligent systems, Nandini teaches technology — turning complex concepts into shareable knowledge.
            </p>
          </div>
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500/20 ring-2 ring-red-500/40 transition group-hover:scale-110">
            <Play className="h-8 w-8 fill-red-500 text-red-500" />
          </div>
        </div>
      </motion.a>

      <div>
        <div className="mb-5 flex items-end justify-between">
          <h3 className="font-display text-xl font-semibold">Latest Videos</h3>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[color:var(--cyan)] hover:underline"
          >
            View all →
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_IDS.map((id, i) => (
            <motion.a
              key={id}
              href={`https://www.youtube.com/watch?v=${id}`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 6) * 0.05 }}
              whileHover={{ y: -4 }}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition hover:border-[color:var(--cyan)]/40"
            >
              <div className="relative aspect-video overflow-hidden bg-black">
                <img
                  src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                  alt="Video thumbnail"
                  loading="lazy"
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition group-hover:opacity-100">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600">
                    <Play className="h-6 w-6 fill-white text-white" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 text-xs text-muted-foreground">
                <Youtube className="h-3.5 w-3.5 text-red-500" />
                <span>Nandini Patel</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {BADGES.map((b, i) => (
          <motion.div
            key={b}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring" }}
            className="rounded-full border border-[color:var(--purple)]/40 bg-[color:var(--purple)]/10 px-4 py-2 text-sm font-medium"
          >
            {b}
          </motion.div>
        ))}
      </div>
    </div>
  );
}