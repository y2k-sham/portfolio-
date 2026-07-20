import { motion } from "framer-motion";
import { MANIFESTO } from "../lib/data";

export default function Manifesto() {
  return (
    <section id="manifesto" data-testid="manifesto-section" className="px-6 md:px-10 py-28 md:py-40">
      <div className="grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-4">
          <p className="eyebrow" data-testid="manifesto-eyebrow">
            (01) Manifesto
          </p>
          <h2 className="mt-6 text-white text-4xl md:text-6xl leading-[0.92] tracking-tight">
            Four rules I
            <br />
            actually follow.
          </h2>
        </div>

        <div className="col-span-12 md:col-span-8 md:pl-10">
          <div className="space-y-14 md:space-y-20">
            {MANIFESTO.map((m, i) => (
              <motion.div
                key={m.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                data-testid={`manifesto-chapter-${m.n}`}
              >
                <div className="flex items-start gap-6 md:gap-10">
                  <div className="text-white/50 text-sm md:text-base pt-2">CH. {m.n}</div>
                  <div className="flex-1">
                    <h3 className="text-white text-3xl md:text-5xl leading-[0.98] tracking-tight">
                      {m.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-white/60 text-sm md:text-base leading-relaxed">
                      {m.body}
                    </p>
                  </div>
                </div>
                <div className="hair-x mt-10 md:mt-14" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
