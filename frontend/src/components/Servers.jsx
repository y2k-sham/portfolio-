import { motion } from "framer-motion";
import { SERVERS } from "../lib/data";

export default function Servers() {
  return (
    <section id="servers" data-testid="servers-section" className="px-6 md:px-10 py-28 md:py-40 border-t border-[var(--line-strong)]">
      <div className="grid grid-cols-12 gap-6 md:gap-10 mb-14 md:mb-20">
        <div className="col-span-12 md:col-span-5">
          <p className="eyebrow">(04) Communities</p>
          <h2 className="mt-6 text-white text-4xl md:text-6xl leading-[0.92] tracking-tight">
            Rooms I&apos;ve
            <br />
            helped run.
          </h2>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7 md:pl-10">
          <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-md">
            Staffed & built. Five Discord communities across gaming, dev, and creative circles — and
            two Minecraft servers I architected from the block up.
          </p>
        </div>
      </div>

      <ul className="border-t border-white/10">
        {SERVERS.map((s, i) => (
          <motion.li
            key={s.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-12 items-center gap-4 py-6 md:py-8 border-b border-white/10 group"
            data-testid={`server-${s.id}`}
          >
            <span className="col-span-2 md:col-span-1 text-white/50 text-sm">{s.id}</span>
            <span className="col-span-10 md:col-span-4 text-white text-2xl md:text-4xl tracking-tight transition-transform duration-500 group-hover:translate-x-2">
              {s.name}
            </span>
            <span className="col-span-6 md:col-span-3 text-white/70 text-sm md:text-base">
              {s.role}
            </span>
            <span className="col-span-3 md:col-span-2 text-white/50 text-[11px] tracking-[0.22em] uppercase">
              {s.type}
            </span>
            <span className="col-span-3 md:col-span-2 text-right text-white/50 text-[11px] tracking-[0.22em] uppercase">
              {s.meta}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
