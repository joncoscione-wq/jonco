"use client";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { EXPERIENCIAS_REALIZADAS } from "@/lib/experiencias-realizadas";

export const ExperienciasRealizadas = () => {
  const t = useTranslations("done");
  const raw = useLocale();
  const locale = (raw === "en" || raw === "it" ? raw : "es") as "es" | "en" | "it";

  return (
    <section id="realizadas" className="relative z-10 bg-zinc-900 py-20 sm:py-24 px-6 scroll-mt-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 space-y-4"
        >
          <span className="text-gold-light text-[8px] sm:text-[10px] font-black uppercase tracking-[0.5em] block opacity-70">
            {t("label")}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-tight">
            {t("title")}
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">{t("subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXPERIENCIAS_REALIZADAS.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative overflow-hidden rounded-[1.5rem] border border-white/5 bg-[#0d0d0d]"
            >
              <div className="relative aspect-[16/10] bg-zinc-800/60">
                {exp.image ? (
                  <img src={exp.image} alt={exp.titulo[locale]} className="w-full h-full object-cover opacity-90" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-600 text-[10px] uppercase tracking-[0.3em] font-black">
                    {t("photos_soon")}
                  </div>
                )}
                <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-gold text-[9px] px-3 py-1 rounded-full border border-white/10 font-black uppercase tracking-widest">
                  {t(exp.tipo)}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <span className="text-zinc-500 text-[10px] uppercase tracking-[0.3em] font-black block">
                  {exp.fecha[locale]}
                </span>
                <h3 className="text-white text-xl font-black uppercase tracking-tight leading-snug">
                  {exp.titulo[locale]}
                </h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">{exp.ruta[locale]}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
