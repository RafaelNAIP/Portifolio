import { en } from "./en";
import { pt } from "./pt";
import type { Content, Locale } from "./types";

export const locales = ["en", "pt"] as const satisfies readonly Locale[];
export const defaultLocale: Locale = "en";

/** `lang` attribute, Open Graph locale and the URL of each language. */
export const localeInfo: Record<Locale, { htmlLang: string; ogLocale: string; path: string }> = {
  en: { htmlLang: "en", ogLocale: "en_US", path: "/" },
  pt: { htmlLang: "pt-BR", ogLocale: "pt_BR", path: "/pt" },
};

const all: Record<Locale, Content> = { en, pt };

export function getContent(locale: Locale): Content {
  return all[locale];
}

export function formatMonthYear(content: Content, d: { year: number; month: number } | null) {
  return d ? `${content.months[d.month - 1]} ${d.year}` : content.present;
}
