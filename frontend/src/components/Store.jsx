import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const PRODUCTS = [
  { id: "01", name: "Mono Tee", price: "$48", cat: "Apparel" },
  { id: "02", name: "Grid Cap", price: "$32", cat: "Headwear" },
  { id: "03", name: "Noir Hoodie", price: "$96", cat: "Apparel" },
  { id: "04", name: "Ink Tote", price: "$28", cat: "Accessories" },
  { id: "05", name: "Static Socks", price: "$14", cat: "Accessories" },
  { id: "06", name: "Blank Poster", price: "$22", cat: "Print" },
];

export default function Store() {
  return (
    <main data-testid="store-page" className="relative min-h-screen">
      {/* Top bar */}
      <header className="glass-nav fixed top-0 inset-x-0 z-40">
        <div className="flex items-center justify-between px-6 md:px-10 py-5">
          <span className="text-white text-xl tracking-tight px-4 py-2 border border-white/20 rounded-full bg-white/5">
            MONO<span className="text-white/50">/</span>STORE
          </span>
          <nav className="hidden md:flex items-center gap-8 text-[12px] uppercase tracking-[0.24em] text-white/70">
            <span>New</span>
            <span>Apparel</span>
            <span>Prints</span>
            <span>About</span>
          </nav>
          <Link to="/" data-testid="store-back" className="btn-sharp">
            ← Portfolio
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 md:px-10 pt-36 md:pt-44 pb-16">
        <p className="eyebrow">Concept · SS25</p>
        <h1 className="mt-6 text-white text-6xl md:text-[10vw] leading-[0.85] tracking-tight">
          Wear the
          <br />
          <span className="text-white/60 italic">absence of colour.</span>
        </h1>
        <div className="mt-10 flex items-center gap-6 flex-wrap">
          <button
            className="btn-sharp"
            data-testid="store-shop-cta"
            onClick={() => toast.success("Concept store — checkout is a mock.")}
          >
            Shop the drop <span className="arrow">→</span>
          </button>
          <span className="text-white/50 text-sm">Free shipping over $80</span>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="marquee">
        <div className="marquee-track">
          {[...Array(2)].map((_, k) => (
            <span key={k} className="flex items-center gap-14">
              {["Black", "White", "Nothing else", "SS25"].map((w) => (
                <span key={w} className="flex items-center gap-14">
                  <span className="text-white text-[8vw] md:text-[5vw] leading-none">{w}</span>
                  <span className="text-white/40 text-[8vw] md:text-[5vw] leading-none">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Product grid */}
      <section className="px-6 md:px-10 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-white text-3xl md:text-5xl tracking-tight">The collection.</h2>
          <span className="text-white/50 text-[11px] tracking-[0.24em] uppercase">6 pieces</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {PRODUCTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group border border-[var(--line-strong)] hover:border-white transition-colors"
              data-testid={`store-product-${p.id}`}
            >
              <div className="aspect-[3/4] relative overflow-hidden flex items-center justify-center bg-[#070707]">
                <span className="text-white/10 text-[9vw] md:text-[6vw] leading-none select-none transition-transform duration-700 group-hover:scale-110">
                  {p.id}
                </span>
                <span className="absolute top-4 left-4 text-[10px] tracking-[0.24em] uppercase text-white/50">
                  {p.cat}
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-4 border-t border-[var(--line-strong)]">
                <div>
                  <p className="text-white text-lg leading-none">{p.name}</p>
                  <p className="text-white/50 text-sm mt-1">{p.price}</p>
                </div>
                <button
                  className="w-9 h-9 border border-white/30 text-white hover:bg-white hover:text-black transition-colors"
                  data-testid={`store-add-${p.id}`}
                  onClick={() => toast.success(`${p.name} added to bag`)}
                  aria-label={`Add ${p.name}`}
                >
                  +
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <footer className="px-6 md:px-10 py-16 border-t border-[var(--line-strong)]">
        <h3 className="text-white text-[18vw] md:text-[12vw] leading-[0.82] tracking-tight">
          MONO<span className="text-white/40">/</span>
        </h3>
      </footer>
    </main>
  );
}
