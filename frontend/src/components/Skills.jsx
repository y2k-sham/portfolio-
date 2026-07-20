import { motion } from "framer-motion";
import { SKILLS } from "../lib/data";

export default function Skills() {
  return (
    <section id="skills" data-testid="skills-section" className="px-6 md:px-10 py-28 md:py-40 border-t border-[var(--line-strong)]">
      <div className="flex items-end justify-between mb-14 md:mb-24">
        <div>
          <p className="eyebrow">(02) Disciplines</p>
          <h2 className="mt-6 text-white text-4xl md:text-6xl leading-[0.92] tracking-tight">
            Six ways I
            <br />
            get things made.
          </h2>
        </div>
        <span className="hidden md:block text-white/40 text-[11px] tracking-[0.28em] uppercase">
          Ø 2019 — Now
        </span>
      </div>

      <ul className="divide-y divide-white/10 border-y border-white/10">
        {SKILLS.map((s, i) => (
          <motion.li
            key={s.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="group flex items-center gap-6 py-6 md:py-8 cursor-none"
            data-testid={`skill-${s.id}`}
          >
            <span className="text-white/50 text-sm w-10">{s.id}</span>
            <span className="flex-1 text-white text-2xl md:text-5xl tracking-tight transition-transform duration-500 group-hover:translate-x-3">
              {s.label}
            </span>
            <span className="hidden md:block text-white/50 text-sm tracking-[0.2em] uppercase">
              {s.meta}
            </span>
            <span className="text-white/60 text-2xl md:text-3xl transition-transform duration-500 group-hover:translate-x-2 group-hover:text-white">
              →
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
