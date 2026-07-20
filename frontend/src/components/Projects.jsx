import { motion } from "framer-motion";
import { PROJECTS } from "../lib/data";

function Card({ p, i }) {
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.1 }}
      onMouseMove={onMove}
      className="spot-card group"
      data-testid={`project-${p.id}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img src={p.image} alt={p.title} className="w-full h-full object-cover grayscale-img" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-70" />
        <div className="absolute top-4 left-4 right-4 flex justify-between text-[11px] tracking-[0.28em] uppercase text-white/70">
          <span>{p.id}</span>
          <span>{p.year}</span>
        </div>
        <div className="absolute bottom-6 left-6 right-6 z-[4]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className="text-white text-3xl md:text-4xl leading-none tracking-tight">
                {p.title}
              </h3>
              <p className="mt-2 text-white/70 text-[11px] tracking-[0.24em] uppercase">{p.tag}</p>
            </div>
            <span className="text-white text-2xl md:text-3xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2">
              ↗
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="work" data-testid="projects-section" className="px-6 md:px-10 py-28 md:py-40 border-t border-[var(--line-strong)]">
      <div className="flex items-end justify-between mb-14 md:mb-24 flex-wrap gap-6">
        <div>
          <p className="eyebrow">(03) Selected Work</p>
          <h2 className="mt-6 text-white text-4xl md:text-6xl leading-[0.92] tracking-tight">
            Selected work,
            <br />
            unfiltered.
          </h2>
        </div>
        <p className="max-w-sm text-white/60 text-sm md:text-base leading-relaxed">
          A rotating cut of projects across code, design, and moving image. No client logos, no vanity
          metrics — just the work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {PROJECTS.map((p, i) => (
          <Card p={p} i={i} key={p.id} />
        ))}
      </div>
    </section>
  );
}
