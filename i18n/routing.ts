import { defineRouting } from "next-intl/routing";
import { defaultLocale, locales } from "@/content";

export const routing = defineRouting({
  locales: [...locales],
  defaultLocale,
  // English at /, Portuguese at /pt. No automatic redirect by browser language.
  localePrefix: "as-needed",
  localeDetection: false,
});
