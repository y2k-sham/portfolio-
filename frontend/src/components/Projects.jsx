import { motion } from "framer-motion";
import { PROJECTS } from "../lib/data";

export default function Projects() {
  return (
    <section
      id="work"
      data-testid="projects-section"
      className="px-6 md:px-10 py-28 md:py-40 border-t border-[var(--line-strong)]"
    >
      <div className="flex items-end justify-between mb-14 md:mb-24 flex-wrap gap-6">
        <div>
          <p className="eyebrow">(02) Selected Work</p>
          <h2 className="mt-6 text-white text-4xl md:text-6xl leading-[0.92] tracking-tight">
            Projects.
          </h2>
        </div>
        <p className="max-w-sm text-white/60 text-sm md:text-base leading-relaxed">
          A rotating cut of projects across code, design, and moving image.
        </p>
      </div>

      {PROJECTS.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="border border-[var(--line-strong)] py-24 md:py-32 flex flex-col items-center justify-center text-center"
          data-testid="projects-empty"
        >
          <span className="eyebrow">Coming soon</span>
          <p className="mt-5 text-white text-3xl md:text-5xl tracking-tight">
            New work in progress.
          </p>
          <p className="mt-4 max-w-md text-white/50 text-sm md:text-base leading-relaxed">
            Projects are being polished. Check back shortly — or reach out and I&apos;ll share what
            I&apos;m building.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.1 }}
              className="border border-[var(--line-strong)] p-8 group hover:border-white transition-colors"
              data-testid={`project-${p.id}`}
            >
              <div className="flex justify-between text-[11px] tracking-[0.28em] uppercase text-white/60">
                <span>{p.id}</span>
                <span>{p.year}</span>
              </div>
              <h3 className="mt-10 text-white text-3xl md:text-4xl leading-none tracking-tight">
                {p.title}
              </h3>
              <p className="mt-2 text-white/70 text-[11px] tracking-[0.24em] uppercase">{p.tag}</p>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
