import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import "../globals.css";
import { dictionaries, hasLocale, locales } from "./content";

// Fuentes servidas desde el propio sitio (archivos en src/app/fonts, licencia OFL).
const serif = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "../fonts/cormorant-garamond-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const sans = localFont({
  src: "../fonts/nunito-latin-wght-normal.woff2",
  weight: "200 1000",
  variable: "--font-sans",
  display: "swap",
});

const label = localFont({
  src: "../fonts/montserrat-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-label",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = dictionaries[lang];
  return {
    metadataBase: new URL("https://www.agencyastra.com"),
    title: d.meta.title,
    description: d.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", es: "/es", "x-default": "/en" },
    },
    icons: { icon: "/icon.png", apple: "/icon.png" },
    openGraph: { title: d.meta.title, description: d.meta.description, locale: lang === "es" ? "es_ES" : "en_US", images: ["/og.png"] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} data-act="hero" className={`${serif.variable} ${sans.variable} ${label.variable}`}>
      <body>{children}</body>
    </html>
  );
}
