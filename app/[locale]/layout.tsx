import type { Metadata } from "next";
import { Chakra_Petch, Figtree } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { getContent, localeInfo, locales } from "@/content";
import type { Locale } from "@/content/types";
import { routing } from "@/i18n/routing";
import "../globals.css";

const chakraPetch = Chakra_Petch({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-chakra-petch",
  display: "swap",
});

const figtree = Figtree({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

/** Applies the saved theme before the first paint (no flash). Without a choice the system decides. */
const themeScript =
  '(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { meta } = getContent(locale);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localeInfo[locale].path,
      languages: { en: localeInfo.en.path, "pt-BR": localeInfo.pt.path },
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
