import { projects } from "@/content/data";
import type { Content, ProjectId } from "@/content/types";
import { ProjectCard } from "./project-card";
import { Section } from "./section";

// Bigger blocks for the projects that say more (PLANO.md, section 4: "Forma").
const LAYOUT: Record<string, { span: string; wide?: boolean }> = {
  monorepo: { span: "lg:col-span-4", wide: true },
  yourview: { span: "lg:col-span-2" },
  android: { span: "lg:col-span-3" },
  "tower-defense": { span: "lg:col-span-3" },
};

export function Projects({ content }: { content: Content }) {
  const others = projects.filter((p) => p.id !== ("easyboardgame" satisfies ProjectId));
  return (
    <Section id="projects" title={content.projects.heading}>
      <div className="grid gap-6 lg:grid-cols-6">
        {others.map((p) => (
          <div key={p.id} className={`project-cell grid ${LAYOUT[p.id].span}`}>
            <ProjectCard project={p} content={content} wide={LAYOUT[p.id].wide} />
          </div>
        ))}
      </div>
    </Section>
  );
}
