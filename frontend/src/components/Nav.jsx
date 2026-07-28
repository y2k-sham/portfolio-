import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

const items = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Servers", href: "#servers" },
  { label: "Contact", href: "#contact" },
];

export default function Nav({ theme = "dark", onToggleTheme }) {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-40 glass-nav"
      data-testid="site-nav"
    >
      <div className="flex items-center justify-between px-6 md:px-10 py-5">
        <a
          href="#top"
          className="text-white text-xl tracking-tight px-4 py-2 border border-white/20 rounded-full backdrop-blur-md bg-white/5"
          data-testid="brand-mark"
        >
          sham<span className="text-white/60">?</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {items.map((it, i) => (
            <a
              key={it.label}
              href={it.href}
              data-testid={`nav-${it.label.toLowerCase()}`}
              className="relative text-[12px] uppercase tracking-[0.24em] text-white/70 hover:text-white"
            >
              <span className="text-white/40 mr-2">0{i + 1}</span>
              {it.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          className="theme-toggle"
          data-testid="theme-toggle"
          aria-label="Toggle light and dark theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </motion.header>
  );
}
