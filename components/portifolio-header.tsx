import { links, siteName } from "@/content/data";
import { localeInfo } from "@/content";
import type { Content, Locale } from "@/content/types";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

const iconLink = "hidden size-11 place-items-center rounded-md text-ink md:grid";

export function PortifolioHeader({ locale, content }: { locale: Locale; content: Content }) {
  const other: Locale = locale === "en" ? "pt" : "en";
  const { header } = content;

  return (
    <header className="border-b border-line">
      <a
        href="#content"
        data-skip
        className="sr-only rounded-md bg-action px-4 py-3 text-sm font-semibold text-on-action focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
      >
        {header.skipLink}
      </a>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-(--space-gutter) py-3">
        <a href="#home" className="flex min-h-11 items-center font-display text-xl text-ink">
          {siteName}
        </a>
        <div className="flex items-center gap-1">
          <a
            href={localeInfo[other].path}
            hrefLang={localeInfo[other].htmlLang}
            lang={localeInfo[other].htmlLang}
            aria-label={`${header.otherLanguageShort}, ${header.otherLanguageName}`}
            className="grid min-h-11 min-w-11 place-items-center rounded-md px-2 text-sm font-semibold text-ink underline decoration-2 underline-offset-4"
          >
            {header.otherLanguageShort}
          </a>
          <ThemeToggle label={header.themeLabel} />
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label={header.linkedinLabel} className={iconLink}>
            <LinkedInIcon className="size-7" />
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label={header.githubLabel} className={iconLink}>
            <GitHubIcon className="size-7" />
          </a>
        </div>
      </div>
    </header>
  );
}
