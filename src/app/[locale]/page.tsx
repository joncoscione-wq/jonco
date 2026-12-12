"use client";
import { Hero } from "@/components/modules/Hero";
import { HistoriaSection } from "@/components/modules/HistoriaSection";
import { ExperienceGrid } from "@/components/modules/ExperienceGrid";
import { ClientFeedback } from "@/components/modules/ClientFeedback";
import { CustomExperience } from "@/components/modules/CustomExperience";
import { Reveal } from "@/components/motion/Reveal";
import { ExperienciasRealizadas } from "@/components/modules/ExperienciasRealizadas";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jonathan Coscione Seid (Jonco)",
  jobTitle: "Experiential Travel Curator & Tour Leader",
  description:
    "Tour leader y curador de experiencias de viaje grupales en Sudamérica, con base en Buenos Aires.",
  url: "https://jonco.pro",
  address: {
    "@type": "PostalAddress",
    addressCountry: "AR",
  },
};

export default function Home() {
  return (
    <div className="relative bg-zinc-900 min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Hero />
        <HistoriaSection />

        {/* SECCIÓN EXPERIENCIAS */}
        <section id="experiencias" className="relative z-10 bg-zinc-900 scroll-mt-32">
          <ExperienceGrid />
          <ExperienciasRealizadas />
          <section id="feedback" className="scroll-mt-32">
            <Reveal>
              <ClientFeedback />
            </Reveal>
          </section>
          <Reveal>
            <CustomExperience />
          </Reveal>
        </section>
      </main>
    </div>
  );
}
