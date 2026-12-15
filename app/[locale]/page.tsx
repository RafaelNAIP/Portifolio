import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { AboutSection } from "@/components/about-section";
import { ExperienceCards } from "@/components/experience-cards";
import { PortifolioHeader } from "@/components/portifolio-header";
import { ProjectCard } from "@/components/project-card";
import { getContent } from "@/content";
import { experience, projects } from "@/content/data";
import { routing } from "@/i18n/routing";

const heading = "mb-8 text-center text-2xl text-ink lg:mb-12 lg:text-4xl";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const content = getContent(locale);

  return (
    <div className="min-h-screen">
      <PortifolioHeader locale={locale} content={content} />

      <main className="mt-10 flex h-full w-full flex-col items-center px-4 lg:mt-20 lg:px-0">
        <h2 className={heading}>{content.about.heading}</h2>
        <AboutSection content={content} />

        <h2 className={`${heading} mt-16 lg:mt-20`}>{content.experience.heading}</h2>
        {experience.map((item, i) => (
          <ExperienceCards key={item.id} spaced={i > 0} experience={item} content={content} />
        ))}

        <h2 className={`${heading} mt-20`}>{content.projects.heading}</h2>
        <div className="grid w-full grid-cols-1 items-start gap-6 px-4 lg:grid-cols-3 lg:pl-26">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} content={content} />
          ))}
        </div>
      </main>

      <footer className="mt-20 flex h-20 w-full items-center justify-center border-t border-line px-4 lg:mt-30 lg:h-25">
        <p className="text-center text-sm text-muted lg:text-base">{content.footer}</p>
      </footer>
    </div>
  );
}
