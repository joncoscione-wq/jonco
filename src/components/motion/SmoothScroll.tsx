"use client";
import { useEffect } from "react";
import Lenis from "lenis";

// Scroll con inercia (como white-desert.com). Se desactiva si el usuario pidió "reducir movimiento".
export const SmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Los modales, drawers y menús (position: fixed) scrollean normal.
      prevent: (node) => !!node.closest?.("[data-lenis-prevent], .fixed, [role='dialog']"),
    });
    window.__lenis = lenis;
    document.documentElement.classList.add("lenis");

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete window.__lenis;
      document.documentElement.classList.remove("lenis");
    };
  }, []);

  return null;
};
