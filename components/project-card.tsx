import type { Content, ProjectData } from "@/content/types";
import { ProjectLinks } from "./project-links";
import { ProjectMedia } from "./project-media";
import { tag } from "./ui";

/**
 * A card only when there is something to click. Yourview has no link yet, so it is an
 * outlined box with the "in construction" seal. The wide variant puts the links under the
 * image and the text beside them; on a phone it is the same stack as the others.
 */
export function ProjectCard({ project, content, wide = false }: { project: ProjectData; content: Content; wide?: boolean }) {
  const { description } = content.projects.items[project.id];
  const clickable = Boolean(project.live || project.code);
  const titleId = `project-${project.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className={`flex flex-col overflow-hidden rounded-xl border border-line ${clickable ? "bg-surface" : "border-dashed"} ${
        wide ? "lg:grid lg:grid-cols-[3fr_2fr] lg:grid-rows-[auto_1fr]" : ""
      }`}
    >
      <div className={wide ? "lg:col-start-1 lg:row-start-1" : ""}>
        <ProjectMedia project={project} sizes={wide ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"} />
      </div>
      <div className={`p-5 md:p-6 ${wide ? "lg:col-start-2 lg:row-span-2 lg:row-start-1" : ""}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 id={titleId} className="text-xl text-ink">
            {project.title}
          </h3>
          {project.status === "building" && (
            <span className="rounded-md border border-dashed border-line px-2 py-0.5 text-sm font-semibold text-ink">
              {content.projects.buildingLabel}
            </span>
          )}
        </div>
        <p className="mt-3 max-w-[65ch] text-base text-muted">{description}</p>
        <ul aria-label={content.projects.techLabel} className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className={tag}>
              {t}
            </li>
          ))}
        </ul>
      </div>
      {clickable && (
        <div className={`px-5 pb-5 md:px-6 md:pb-6 ${wide ? "lg:col-start-1 lg:row-start-2 lg:self-start" : "mt-auto"}`}>
          <ProjectLinks project={project} content={content} className="" />
        </div>
      )}
    </article>
  );
}
