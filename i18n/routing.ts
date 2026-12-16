import { defineRouting } from "next-intl/routing";
import { defaultLocale, locales } from "@/content";

export const routing = defineRouting({
  locales: [...locales],
  defaultLocale,
  // English at /, Portuguese at /pt. No automatic redirect by browser language.
  localePrefix: "as-needed",
  localeDetection: false,
  // The page <head> declares the language alternates; a second set in the Link header would disagree with it.
  alternateLinks: false,
});
