import type { Metadata } from "next";
import "../globals.css";
import { RootShell } from "@/components/shared/RootShell";
import { ScrollToTop } from "@/components/shared/ScrollToTop";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

const META = {
  es: {
    title: "Jonco | Experiential Travel Curator — Experiencias grupales en Sudamérica",
    description: "Jonco, tour leader con base en Buenos Aires: diseño y lidero experiencias grupales en Argentina y Sudamérica. Próxima expedición: Delta Adentro, day tour en el Delta de Tigre.",
    ogLocale: "es_AR",
  },
  en: {
    title: "Jonco | Experiential Travel Curator — Group experiences in South America",
    description: "Jonco, tour leader based in Buenos Aires: I design and lead group experiences across Argentina and South America. Next expedition: Delta Adentro, a day tour in the Tigre Delta.",
    ogLocale: "en_US",
  },
  it: {
    title: "Jonco | Experiential Travel Curator — Esperienze di gruppo in Sudamerica",
    description: "Jonco, tour leader con base a Buenos Aires: progetto e guido esperienze di gruppo in Argentina e Sudamerica. Prossima spedizione: Delta Adentro, day tour nel Delta del Tigre.",
    ogLocale: "it_IT",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = META[(locale in META ? locale : "es") as keyof typeof META];
  const url = locale === "es" ? "https://jonco.pro" : `https://jonco.pro/${locale}`;
  return {
    title: m.title,
    description: m.description,
    keywords: [
      "tour leader buenos aires",
      "experiential travel curator",
      "viajes grupales sudamérica",
      "day tour delta tigre",
      "kayak delta tigre",
      "monte blanco rama negra",
      "jonco",
    ],
    authors: [{ name: "Jonathan Coscione Seid (Jonco)" }],
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: { es: "https://jonco.pro", en: "https://jonco.pro/en", it: "https://jonco.pro/it" },
    },
    openGraph: {
      type: "website",
      url,
      title: m.title,
      description: m.description,
      locale: m.ogLocale,
      siteName: "Jonco",
      images: [{ url: "https://jonco.pro/og-image.jpg", width: 1200, height: 630, alt: "Jonco — Experiential Travel Curator" }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["https://jonco.pro/og-image.jpg"] },
    icons: {
      icon: [{ url: "/branding/jonco-logo.svg", type: "image/svg+xml" }],
      shortcut: "/branding/jonco-logo.svg",
      apple: "/branding/jonco-logo.svg",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Immediately scroll to top on page load
              if (typeof window !== 'undefined') {
                window.addEventListener('load', function() {
                  window.scrollTo(0, 0);
                  history.scrollRestoration = 'manual';
                });
                // Prevent scroll restoration on browser back/forward
                history.scrollRestoration = 'manual';
              }
            `,
          }}
        />
      </head>
      <body className="antialiased bg-zinc-900 text-white flex flex-col min-h-screen">
        <ScrollToTop />
        <NextIntlClientProvider messages={messages}>
          <RootShell>{children}</RootShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
