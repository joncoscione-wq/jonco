"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Imagen que se desplaza más lento que el scroll dentro de su marco (parallax).
export const ParallaxImg = ({
  src,
  alt,
  className = "",
  strength = 12,
}: {
  src: string;
  alt: string;
  className?: string;
  strength?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.img
        src={src}
        alt={alt}
        className={`absolute left-0 w-full object-cover ${className}`}
        style={{
          y: reduce ? 0 : y,
          top: `-${strength}%`,
          height: `${100 + strength * 2}%`,
        }}
      />
    </div>
  );
};
