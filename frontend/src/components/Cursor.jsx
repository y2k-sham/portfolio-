import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 3}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${e.clientX - 18}px, ${e.clientY - 18}px, 0)`;
      }
    };
    window.addEventListener("mousemove", move);

    const enter = () => setHovering(true);
    const leave = () => setHovering(false);
    const targets = document.querySelectorAll("a, button, [data-cursor='hover']");
    targets.forEach((t) => {
      t.addEventListener("mouseenter", enter);
      t.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      targets.forEach((t) => {
        t.removeEventListener("mouseenter", enter);
        t.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <>
      <motion.div
        ref={ringRef}
        animate={{ scale: hovering ? 2.2 : 1, opacity: hovering ? 0.6 : 0.9 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          border: "1px solid #ffffff",
          borderRadius: 999,
          pointerEvents: "none",
          zIndex: 100,
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          background: "#ffffff",
          borderRadius: 999,
          pointerEvents: "none",
          zIndex: 101,
          mixBlendMode: "difference",
        }}
      />
    </>
  );
}
