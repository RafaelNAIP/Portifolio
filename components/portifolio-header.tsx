import { links, siteName } from "@/content/data";
import { localeInfo } from "@/content";
import type { Content, Locale } from "@/content/types";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "./icons";

const iconLink =
  "grid size-11 place-items-center rounded-md text-ink transition-transform duration-300 hover:-translate-y-1 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none";

export function PortifolioHeader({ locale, content }: { locale: Locale; content: Content }) {
  const other: Locale = locale === "en" ? "pt" : "en";
  const { header } = content;

  return (
    <header className="flex h-18 w-full items-center justify-between border-b border-line px-4 lg:px-10">
      <h1 className="text-xl font-display text-ink">{siteName}</h1>
      <div className="flex items-center gap-1 lg:gap-3">
        <a
          href={localeInfo[other].path}
          hrefLang={localeInfo[other].htmlLang}
          lang={localeInfo[other].htmlLang}
          aria-label={header.otherLanguageName}
          className="grid h-11 min-w-11 place-items-center rounded-md px-2 text-sm font-semibold text-ink underline decoration-2 underline-offset-4"
        >
          {header.otherLanguageShort}
        </a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label={header.linkedinLabel} className={iconLink}>
          <LinkedInIcon className="size-7" />
        </a>
        <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label={header.githubLabel} className={iconLink}>
          <GitHubIcon className="size-7" />
        </a>
        <a
          href={links.resume}
          download="CV_Rafael_Mesquita.pdf"
          className="flex min-h-11 items-center gap-2 rounded-md bg-action px-3 text-sm font-semibold text-on-action transition-transform duration-300 hover:-translate-y-1 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none lg:px-5"
        >
          <DownloadIcon className="size-5" />
          {header.resume}
        </a>
      </div>
    </header>
  );
}
