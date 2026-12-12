"use client";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Bloque que se agranda mientras scrolleás hacia él (arranca chico y redondeado, termina a tamaño completo).
export const ScrollExpand = ({
  children,
  className,
  from = 0.78,
}: {
  children: ReactNode;
  className?: string;
  from?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const scale = useTransform(scrollYProgress, [0, 1], [from, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const opacity = useTransform(scale, [from, from + (1 - from) * 0.5], [0.25, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { scale, y, opacity }} className="origin-top will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};
