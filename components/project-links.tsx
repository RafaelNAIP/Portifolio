import type { Content, ProjectData } from "@/content/types";
import { ExternalLinkIcon, GitHubIcon } from "./icons";
import { buttonPrimary, buttonSecondary } from "./ui";

/** Live and code links. A project with no site or with a private repository simply has fewer. */
export function ProjectLinks({
  project,
  content,
  className = "mt-6",
}: {
  project: ProjectData;
  content: Content;
  className?: string;
}) {
  const { liveLabel, codeLabel } = content.projects;
  if (!project.live && !project.code) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title}: ${liveLabel.toLowerCase()}`}
          className={buttonPrimary}
        >
          <ExternalLinkIcon className="size-5" />
          {liveLabel}
        </a>
      )}
      {project.code && (
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title}: ${codeLabel.toLowerCase()}`}
          className={buttonSecondary}
        >
          <GitHubIcon className="size-5" />
          {codeLabel}
        </a>
      )}
    </div>
  );
}
