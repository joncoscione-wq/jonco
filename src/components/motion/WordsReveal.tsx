"use client";
import { motion, useReducedMotion } from "framer-motion";

// Títulos que aparecen palabra por palabra subiendo desde una "máscara" (estilo white-desert.com).
export const WordsReveal = ({ text, delay = 0 }: { text?: string | null; delay?: number }) => {
  const reduce = useReducedMotion();
  if (!text) return null;
  const words = text.split(" ");
  return (
    <span aria-label={text} className="inline">
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%", rotate: 4 }}
            whileInView={{ y: "0%", rotate: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.07 }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
};
