import type { Metadata } from "next";
import { Geist, Literata, Poppins } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import "../globals.css";
import { Cursor } from "@/components/cursor";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SmoothScroll } from "@/components/smooth-scroll";
import { themeScript } from "@/components/theme";
import { site } from "@/content/site";
import { hasLocale, locales } from "@/lib/i18n";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "cyrillic"],
});

/** Запасной шрифт для заголовков: используется, пока грузится Season Mix, и для его начертаний, которых нет в public/fonts. */
const display = Literata({
  variable: "--font-display-fallback",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  preload: false,
});

const poppins = Poppins({
  variable: "--font-poppins-var",
  subsets: ["latin"],
  weight: ["600"],
  preload: false,
});

/** Подключаем одно начертание напрямую: общий модуль geist/font/pixel заставляет страницу грузить все пять. */
const pixel = localFont({
  src: "../../../node_modules/geist/dist/fonts/geist-pixel/GeistPixel-Square.woff2",
  variable: "--font-geist-pixel-square",
  weight: "500",
  adjustFontFallback: false,
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "ru";
  return {
    title: site.title[locale],
    description: site.description[locale],
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  // Шрифт заголовков виден сразу на первом экране.
  preload("/fonts/SeasonMix-Medium.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html
      lang={lang}
      // Новая страница открывается сразу сверху, а не проезжает туда через всю высоту.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geist.variable} ${display.variable} ${poppins.variable} ${pixel.variable} h-full`}
    >
      <head>
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Header locale={lang} />
        <main className="flex-1">{children}</main>
        <Footer locale={lang} />
        <SmoothScroll />
        <ScrollReveal />
        <Cursor />
      </body>
    </html>
  );
}
