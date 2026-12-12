"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { ScrollExpand } from "@/components/motion/ScrollExpand";
import { WordsReveal } from "@/components/motion/WordsReveal";
import { EXPERIENCIAS_REALIZADAS } from "@/lib/experiencias-realizadas";

// Galería tipo "acordeón" (inspirada en "Our Trips" de White Desert):
// una experiencia abierta grande y el resto como franjas desenfocadas que se abren al pasar el mouse o tocar.
const EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

export const ExperienciasRealizadas = () => {
  const t = useTranslations("done");
  const raw = useLocale();
  const locale = (raw === "en" || raw === "it" ? raw : "es") as "es" | "en" | "it";
  const [active, setActive] = useState(0);
  const items = EXPERIENCIAS_REALIZADAS;

  return (
    <section id="realizadas" className="relative z-10 bg-zinc-900 py-20 sm:py-24 scroll-mt-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12 space-y-4 px-6"
      >
        <span className="text-gold-light text-[8px] sm:text-[10px] font-black uppercase tracking-[0.5em] block opacity-70">
          {t("label")}
        </span>
        <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-white leading-tight uppercase tracking-wide">
          <WordsReveal text={t("title")} />
        </h2>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">{t("subtitle")}</p>
      </motion.div>

      {/* Escritorio: franjas horizontales */}
      <ScrollExpand className="hidden md:block max-w-[1400px] mx-auto px-6">
      <div className="flex h-[560px] lg:h-[620px] gap-2">
        {items.map((exp, i) => {
          const isActive = i === active;
          return (
            <button
              key={exp.id}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-expanded={isActive}
              aria-label={exp.titulo[locale]}
              className="relative overflow-hidden rounded-[1.25rem] text-left outline-none focus-visible:ring-2 focus-visible:ring-gold"
              style={{ flex: isActive ? 6 : 1, transition: `flex 900ms ${EASE}` }}
            >
              <Bg image={exp.image} active={isActive} alt={exp.titulo[locale]} />

              {/* Contenido de la franja abierta */}
              <div
                className="absolute inset-0 flex flex-col justify-between p-8 lg:p-10"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateY(0)" : "translateY(16px)",
                  transition: `opacity 500ms ease ${isActive ? "350ms" : "0ms"}, transform 700ms ${EASE} ${isActive ? "300ms" : "0ms"}`,
                }}
              >
                <h3 className="font-cormorant italic text-white text-4xl lg:text-5xl leading-[1.05] max-w-md drop-shadow-lg">
                  {exp.titulo[locale]}
                </h3>
                <div className="space-y-3">
                  <p className="text-white/85 text-sm font-light max-w-lg leading-relaxed drop-shadow">
                    {exp.ruta[locale]}
                  </p>
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] font-black">
                    <span className="text-white">{exp.fecha[locale]}</span>
                    <span className="w-px h-3 bg-white/40" />
                    <span className="text-gold">{t(exp.tipo)}</span>
                  </div>
                </div>
              </div>

              {/* Rótulo vertical en las franjas cerradas */}
              <span
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 text-[10px] uppercase tracking-[0.3em] font-black whitespace-nowrap [writing-mode:vertical-rl] rotate-180"
                style={{ opacity: isActive ? 0 : 1, transition: "opacity 400ms ease" }}
              >
                {exp.titulo[locale]}
              </span>
            </button>
          );
        })}
      </div>
      </ScrollExpand>

      {/* Celular: franjas verticales */}
      <div className="md:hidden flex flex-col gap-2 px-4">
        {items.map((exp, i) => {
          const isActive = i === active;
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => setActive(i)}
              aria-expanded={isActive}
              className="relative overflow-hidden rounded-2xl text-left"
              style={{ height: isActive ? 420 : 72, transition: `height 800ms ${EASE}` }}
            >
              <Bg image={exp.image} active={isActive} alt={exp.titulo[locale]} />
              <div className="absolute inset-x-0 bottom-0 p-5 space-y-2">
                <h3
                  className="font-cormorant italic text-white leading-tight drop-shadow-lg"
                  style={{ fontSize: isActive ? 32 : 20, transition: `font-size 600ms ${EASE}` }}
                >
                  {exp.titulo[locale]}
                </h3>
                <div style={{ opacity: isActive ? 1 : 0, maxHeight: isActive ? 200 : 0, transition: "opacity 500ms ease, max-height 600ms ease", overflow: "hidden" }}>
                  <p className="text-white/85 text-sm font-light leading-relaxed mb-2">{exp.ruta[locale]}</p>
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] font-black">
                    <span className="text-white">{exp.fecha[locale]}</span>
                    <span className="w-px h-3 bg-white/40" />
                    <span className="text-gold">{t(exp.tipo)}</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

const Bg = ({ image, active, alt }: { image?: string; active: boolean; alt: string }) => (
  <>
    {image ? (
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          filter: active ? "blur(0px) saturate(1)" : "blur(10px) saturate(0.8)",
          transform: active ? "scale(1)" : "scale(1.15)",
          transition: `filter 900ms ${EASE}, transform 1200ms ${EASE}`,
        }}
      />
    ) : (
      <div className="absolute inset-0 bg-zinc-800" />
    )}
    <div
      className="absolute inset-0"
      style={{
        background: active
          ? "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.7) 100%)"
          : "rgba(0,0,0,0.35)",
        transition: "background 700ms ease",
      }}
    />
  </>
);
