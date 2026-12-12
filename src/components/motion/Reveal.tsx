"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

// Bloque que sube y aparece al entrar en pantalla.
export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 60,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.2, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
};

// Bloque que se "destapa" de abajo hacia arriba (cortina), con leve zoom de salida.
export const CurtainReveal = ({ children, className }: { children: ReactNode; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: "inset(18% 6% 0% 6% round 1.5rem)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0rem)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.6, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
};
