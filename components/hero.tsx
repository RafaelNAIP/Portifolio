import { links } from "@/content/data";
import type { Content, Locale } from "@/content/types";
import { Board } from "./board";
import { DownloadIcon } from "./icons";
import { buttonPrimary, buttonSecondary } from "./ui";

export function Hero({ content, locale }: { content: Content; locale: Locale }) {
  const { hero } = content;
  return (
    <section id="home" aria-labelledby="home-title" className="scroll-mt-4 pb-(--space-section) pt-10 md:pt-16">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-(--space-gutter) lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h1 id="home-title" className="max-w-[18ch] text-6xl text-ink">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[65ch] text-base text-muted">{hero.support}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#easyboardgame" className={buttonPrimary}>
              {hero.projectsCta}
            </a>
            <a href={links.resume[locale]} download={links.resume[locale].slice(1)} className={buttonSecondary}>
              <DownloadIcon className="size-5" />
              {hero.resumeCta}
            </a>
          </div>
        </div>
        <Board className="mx-auto max-w-md lg:max-w-none" />
      </div>
    </section>
  );
}
