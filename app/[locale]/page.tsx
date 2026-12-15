import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { CaseStudy } from "@/components/case-study";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { PortifolioHeader } from "@/components/portifolio-header";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Trail } from "@/components/trail";
import { getContent } from "@/content";
import { projects } from "@/content/data";
import { routing } from "@/i18n/routing";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const content = getContent(locale);
  const sections = [
    { id: "home", name: content.trail.home },
    { id: "easyboardgame", name: projects[0].title },
    { id: "projects", name: content.projects.heading },
    { id: "experience", name: content.experience.heading },
    { id: "skills", name: content.skills.heading },
    { id: "education", name: content.education.heading },
    { id: "contact", name: content.contact.heading },
  ];

  return (
    <div className="min-h-screen">
      <PortifolioHeader locale={locale} content={content} />
      <Trail label={content.trail.label} sections={sections} />

      <main id="content" tabIndex={-1} className="outline-none">
        <Hero content={content} locale={locale} />
        <CaseStudy locale={locale} content={content} />
        <Projects content={content} />
        <Experience content={content} />
        <Skills content={content} />
        <Education content={content} />
        <Contact content={content} />
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-(--space-gutter) py-8 text-sm text-muted">{content.footer}</p>
      </footer>
    </div>
  );
}
