import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const line = {
  hidden: { y: "110%" },
  show: (i = 0) => ({
    y: "0%",
    transition: { duration: 1.05, ease: [0.16, 1, 0.3, 1], delay: 0.35 + i * 0.12 },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full pt-28 md:pt-32 pb-16 px-6 md:px-10 overflow-hidden"
    >
      {/* Meta strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.8 }}
        className="flex justify-between items-center text-[11px] tracking-[0.28em] uppercase text-white/60"
      >
        <span data-testid="hero-meta-role">A young developer & web designer</span>
        <span className="hidden md:inline">India · Available 2025</span>
      </motion.div>

      {/* Main kinetic title */}
      <motion.div style={{ y: yText }} className="mt-10 md:mt-16">
        <h1 className="leading-[0.86] tracking-[-0.03em] text-white select-none">
          <span className="mask-line">
            <motion.span
              className="block text-[24vw] md:text-[18vw]"
              variants={line}
              initial="hidden"
              animate="show"
              custom={0}
              data-testid="hero-line-1"
            >
              sham<span className="text-white/70">?</span>
            </motion.span>
          </span>

          <div className="flex items-end justify-between gap-6 flex-wrap mt-2 md:mt-4">
            <span className="mask-line">
              <motion.span
                className="block text-[10vw] md:text-[7.5vw]"
                variants={line}
                initial="hidden"
                animate="show"
                custom={1}
                data-testid="hero-line-2"
              >
                builds
              </motion.span>
            </span>
            <span className="mask-line">
              <motion.span
                className="block text-[10vw] md:text-[7.5vw] text-white/70 italic"
                style={{ fontStyle: "italic" }}
                variants={line}
                initial="hidden"
                animate="show"
                custom={2}
                data-testid="hero-line-3"
              >
                small worlds.
              </motion.span>
            </span>
          </div>
        </h1>
      </motion.div>

      {/* Bottom row */}
      <div className="absolute inset-x-0 bottom-6 md:bottom-10 px-6 md:px-10">
        <div className="hair-x mb-6" />
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="max-w-md text-white/70 text-sm md:text-base leading-relaxed"
            data-testid="hero-desc"
          >
            Web design & development, Minecraft plugins in Java, JSON UI for Bedrock, realtime rigs
            with Mediapipe + TouchDesigner, UI/UX systems, and documentary editing. One-person studio,
            zero noise.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.8 }}
            className="flex items-center gap-6 text-[11px] tracking-[0.28em] uppercase text-white/60"
          >
            <span data-testid="hero-scroll-hint">Scroll ↓</span>
            <span>Reel 001</span>
            <span>MMXXV</span>
          </motion.div>
        </div>
      </div>

      {/* Parallax framed photo — spotlight/clipped */}
      <motion.div
        style={{ y: yImg, opacity }}
        className="pointer-events-none absolute -right-6 top-24 md:top-32 w-[38vw] max-w-[440px] aspect-[3/4] hidden md:block"
      >
        <div className="relative w-full h-full">
          <div className="absolute -inset-2 border border-white/20" />
          <img
            src="https://images.unsplash.com/photo-1527576539890-dfa815648363?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG1pbmltYWxpc3QlMjBhcmNoaXRlY3R1cmV8ZW58MHx8fGJsYWNrX2FuZF93aGl0ZXwxNzg0NTUyNjE5fDA&ixlib=rb-4.1.0&q=85"
            alt="architecture"
            className="w-full h-full object-cover grayscale-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex justify-between text-[10px] tracking-[0.28em] uppercase text-white/80">
            <span>Frame 01</span>
            <span>35mm · b/w</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
