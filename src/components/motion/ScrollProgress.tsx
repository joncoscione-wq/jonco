"use client";
import { motion, useScroll, useSpring } from "framer-motion";

// Línea dorada finita arriba que avanza a medida que se scrollea.
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2px] bg-gold origin-left z-[100] pointer-events-none"
      style={{ scaleX }}
    />
  );
};
