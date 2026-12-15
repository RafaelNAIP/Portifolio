import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { getContent, localeInfo, locales } from "@/content";
import { links } from "@/content/data";
import type { Locale } from "@/content/types";
import { routing } from "@/i18n/routing";
import "../globals.css";

// Files from the official @fontsource packages (latin subset, which covers Portuguese), with their OFL
// licenses next to them. Local files: the build asks Google for nothing.
const chakraPetch = localFont({
  src: "../fonts/chakra-petch-latin-600.woff2",
  weight: "600",
  variable: "--font-chakra-petch",
  display: "swap",
});

const figtree = localFont({
  src: [
    { path: "../fonts/figtree-latin-400.woff2", weight: "400" },
    { path: "../fonts/figtree-latin-600.woff2", weight: "600" },
  ],
  variable: "--font-figtree",
  display: "swap",
});

/** Applies the saved theme before the first paint (no flash). Without a choice the site is Noite. */
const themeScript =
  '(function(){document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { meta } = getContent(locale);
  return {
    // Canonical, language alternates and share images must be absolute URLs of the public site.
    metadataBase: new URL(links.site),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localeInfo[locale].path,
      languages: { en: localeInfo.en.path, "pt-BR": localeInfo.pt.path, "x-default": localeInfo.en.path },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
      locale: localeInfo[locale].ogLocale,
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={localeInfo[locale as Locale].htmlLang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${chakraPetch.variable} ${figtree.variable} antialiased`}>{children}</body>
    </html>
  );
}
