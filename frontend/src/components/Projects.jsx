import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PROJECTS } from "../lib/data";

/* CSS browser-frame mockups (no external images — stays crisp & on-theme) */
function BrowserFrame({ children, url }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#070707]">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--line-strong)]">
        <span className="w-2.5 h-2.5 rounded-full border border-white/40" />
        <span className="w-2.5 h-2.5 rounded-full border border-white/40" />
        <span className="w-2.5 h-2.5 rounded-full border border-white/40" />
        <span className="ml-3 text-white/40 text-[10px] tracking-[0.18em] uppercase truncate">
          {url}
        </span>
      </div>
      <div className="flex-1 relative overflow-hidden">{children}</div>
    </div>
  );
}

function PortfolioMock() {
  return (
    <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between">
      <div className="flex justify-between text-white/40 text-[10px] tracking-[0.24em] uppercase">
        <span>A young developer &amp; web designer</span>
        <span className="hidden md:inline">India · 2025</span>
      </div>
      <div className="leading-[0.82] tracking-tight text-white">
        <div className="text-[14vw] md:text-[9vw]">
          sham<span className="text-white/50">?</span>
        </div>
        <div className="text-[6vw] md:text-[4vw] text-white/80">builds</div>
      </div>
      <div className="flex justify-between text-white/40 text-[10px] tracking-[0.24em] uppercase">
        <span>Scroll ↓</span>
        <span>Reel 001</span>
      </div>
    </div>
  );
}

function StoreMock() {
  return (
    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
      <div className="text-white/50 text-[10px] tracking-[0.24em] uppercase">MONO/STORE · SS25</div>
      <div className="text-white leading-[0.85] tracking-tight text-[7vw] md:text-[4vw]">
        Wear the
        <br />
        <span className="text-white/60 italic">absence of colour.</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="aspect-[3/4] border border-[var(--line-strong)] flex items-center justify-center"
          >
            <span className="text-white/10 text-3xl">0{n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const MOCKS = {
  P01: { node: <PortfolioMock />, url: "sham.dev" },
  P02: { node: <StoreMock />, url: "mono.store" },
};

export default function Projects() {
  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="work"
      data-testid="projects-section"
      className="px-6 md:px-10 py-28 md:py-40 border-t border-[var(--line-strong)]"
    >
      <div className="flex items-end justify-between mb-14 md:mb-20 flex-wrap gap-6">
        <div>
          <p className="eyebrow">(02) Selected Work</p>
          <h2 className="mt-6 text-white text-4xl md:text-6xl leading-[0.92] tracking-tight">
            Projects.
          </h2>
        </div>
        <p className="max-w-sm text-white/60 text-sm md:text-base leading-relaxed">
          A rotating cut of things I&apos;ve designed and shipped.
        </p>
      </div>

      {/* Featured — big */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="group mb-6 md:mb-10"
          data-testid={`project-${featured.id}`}
        >
          <Link to={featured.href} className="block">
            <div className="border border-[var(--line-strong)] group-hover:border-white transition-colors aspect-[16/10] md:aspect-[16/6]">
              <BrowserFrame url={MOCKS[featured.id]?.url}>{MOCKS[featured.id]?.node}</BrowserFrame>
            </div>
          </Link>

          <div className="grid grid-cols-12 gap-6 mt-6 md:mt-8">
            <div className="col-span-12 md:col-span-5">
              <div className="flex items-baseline gap-3">
                <span className="text-white/50 text-[11px] tracking-[0.24em] uppercase">
                  {featured.id} · Featured
                </span>
              </div>
              <h3 className="mt-2 text-white text-4xl md:text-6xl leading-none tracking-tight">
                {featured.title}
              </h3>
              <p className="mt-3 text-white/60 text-[11px] tracking-[0.24em] uppercase">
                {featured.tag}
              </p>
            </div>
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <p className="text-white/70 text-sm md:text-base leading-relaxed">{featured.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featured.stack?.map((t) => (
                  <span
                    key={t}
                    className="border border-white/20 px-3 py-1 text-[11px] tracking-[0.14em] uppercase text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <Link
                to={featured.href}
                data-testid={`project-visit-${featured.id}`}
                className="btn-sharp mt-6"
              >
                View live <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      {/* Rest grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mt-10 md:mt-16">
        {rest.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.1 }}
            className="group"
            data-testid={`project-${p.id}`}
          >
            <Link to={p.href} className="block">
              <div className="border border-[var(--line-strong)] group-hover:border-white transition-colors aspect-[4/3]">
                <BrowserFrame url={MOCKS[p.id]?.url}>{MOCKS[p.id]?.node}</BrowserFrame>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <h3 className="text-white text-2xl md:text-3xl leading-none tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-white/60 text-[11px] tracking-[0.24em] uppercase">
                    {p.tag}
                  </p>
                </div>
                <span className="text-white text-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
