// Experiencias que Jonco ya lideró o coordinó.
// Para sumar fotos: completar `image` con la URL pública (por ejemplo, del bucket jonco-photos de Supabase).

export type TipoExperiencia = "own" | "leader" | "coord";
type Texto = { es: string; en: string; it: string };

export type ExperienciaRealizada = {
  id: string;
  tipo: TipoExperiencia;
  fecha: Texto;
  titulo: Texto;
  ruta: Texto;
  image?: string;
};

export const EXPERIENCIAS_REALIZADAS: ExperienciaRealizada[] = [
  {
    id: "mendoza-2026",
    image: "/experiencias/mendoza.jpg",
    tipo: "own",
    fecha: { es: "Diciembre 2026", en: "December 2026", it: "Dicembre 2026" },
    titulo: { es: "Mendoza: vino y montaña", en: "Mendoza: wine and mountains", it: "Mendoza: vino e montagna" },
    ruta: {
      es: "Bodegas de Agrelo y Luján de Cuyo, cata de aceite de oliva y Potrerillos",
      en: "Wineries in Agrelo and Luján de Cuyo, olive oil tasting and Potrerillos",
      it: "Cantine di Agrelo e Luján de Cuyo, degustazione di olio d'oliva e Potrerillos",
    },
  },
  {
    id: "patagonia-2026",
    image: "/experiencias/patagonia.jpg",
    tipo: "leader",
    fecha: { es: "Noviembre 2026 · 14 días", en: "November 2026 · 14 days", it: "Novembre 2026 · 14 giorni" },
    titulo: { es: "Aventuras en la Patagonia", en: "Adventures in Patagonia", it: "Avventure in Patagonia" },
    ruta: {
      es: "Argentina y Chile: glaciares, Torres del Paine y el fin del mundo",
      en: "Argentina and Chile: glaciers, Torres del Paine and the end of the world",
      it: "Argentina e Cile: ghiacciai, Torres del Paine e la fine del mondo",
    },
  },
  {
    id: "sudamerica-2026",
    image: "/experiencias/sudamerica.jpg",
    tipo: "leader",
    fecha: { es: "Octubre–Noviembre 2026 · 18 días", en: "October–November 2026 · 18 days", it: "Ottobre–Novembre 2026 · 18 giorni" },
    titulo: { es: "Brasil, Perú y Chile", en: "Brazil, Peru and Chile", it: "Brasile, Perù e Cile" },
    ruta: {
      es: "São Paulo, Lima, Cusco, Valle Sagrado, Machu Picchu, Santiago, Torres del Paine y Río de Janeiro",
      en: "São Paulo, Lima, Cusco, Sacred Valley, Machu Picchu, Santiago, Torres del Paine and Rio de Janeiro",
      it: "San Paolo, Lima, Cusco, Valle Sacra, Machu Picchu, Santiago, Torres del Paine e Rio de Janeiro",
    },
  },
  {
    id: "argentina-brasil",
    image: "/experiencias/argentina-brasil.jpg",
    tipo: "leader",
    fecha: { es: "2024–2025 · 10 días", en: "2024–2025 · 10 days", it: "2024–2025 · 10 giorni" },
    titulo: { es: "Argentina y Brasil", en: "Argentina and Brazil", it: "Argentina e Brasile" },
    ruta: {
      es: "Buenos Aires, Esteros del Iberá, Cataratas del Iguazú y Río de Janeiro",
      en: "Buenos Aires, Iberá Wetlands, Iguazú Falls and Rio de Janeiro",
      it: "Buenos Aires, Esteros del Iberá, Cascate dell'Iguazú e Rio de Janeiro",
    },
  },
  {
    id: "programas-universitarios",
    image: "/experiencias/universitarios.jpg",
    tipo: "coord",
    fecha: { es: "2017 a hoy", en: "2017 to date", it: "Dal 2017 a oggi" },
    titulo: { es: "Programas universitarios internacionales", en: "International university programs", it: "Programmi universitari internazionali" },
    ruta: {
      es: "Coordinación en Buenos Aires de programas de estudio en el exterior",
      en: "Coordination of study abroad programs in Buenos Aires",
      it: "Coordinamento a Buenos Aires di programmi di studio all'estero",
    },
  },
  {
    id: "tres-nortes-2017",
    image: "/experiencias/tres-nortes.jpg",
    tipo: "own",
    fecha: { es: "Noviembre 2017", en: "November 2017", it: "Novembre 2017" },
    titulo: { es: "Tres Nortes", en: "Tres Nortes", it: "Tres Nortes" },
    ruta: {
      es: "Salta, Quebrada de Humahuaca, Salar de Uyuni, lagunas altiplánicas y San Pedro de Atacama",
      en: "Salta, Humahuaca Gorge, Uyuni Salt Flat, high Andean lagoons and San Pedro de Atacama",
      it: "Salta, Quebrada de Humahuaca, Salar de Uyuni, lagune andine e San Pedro de Atacama",
    },
  },
];
