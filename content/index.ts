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

const intl: Record<Locale, string> = { en: "en-US", pt: "pt-BR" };

/** 48800 -> "48.8k" (en) or "48,8 mil" (pt). */
export function formatThousands(locale: Locale, n: number) {
  const v = (n / 1000).toLocaleString(intl[locale], { maximumFractionDigits: 1 });
  return locale === "pt" ? `${v} mil` : `${v}k`;
}

/** 0.046 -> "$0.046" (en) or "US$ 0,046" (pt). */
export function formatUsd(locale: Locale, n: number) {
  const v = n.toLocaleString(intl[locale], { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  return locale === "pt" ? `US$ ${v}` : `$${v}`;
}
