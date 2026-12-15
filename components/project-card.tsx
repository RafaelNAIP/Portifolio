import Image from "next/image";
import type { Content, ProjectData } from "@/content/types";
import { ExternalLinkIcon, GitHubIcon } from "./icons";

const hover =
  "transition-transform duration-300 hover:-translate-y-1 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none";

export function ProjectCard({ project, content }: { project: ProjectData; content: Content }) {
  const { title, logo, tags, live, code, id } = project;
  const { description } = content.projects.items[id];
  const { liveLabel, codeLabel } = content.projects;

  return (
    <div className="h-fit w-full rounded-xl border border-line bg-surface lg:w-[90%] lg:pb-3 2xl:w-[70%] 2xl:pb-0">
      <div className="relative mt-4 h-36 w-full overflow-hidden lg:mt-6 lg:h-48">
        <Image src={logo} alt={title} fill />
      </div>
      <div className="relative mt-4 w-full px-4 pb-5 lg:mt-6 lg:px-7 lg:pb-6 2xl:min-h-70">
        <p className="text-xl text-ink font-display font-semibold lg:mb-8 xl:mb-1 2xl:mb-4">{title}</p>
        <p className="text-base text-muted">{description}</p>
        <div className="flex flex-wrap gap-2 xl:mt-1 lg:mt-7 2xl:mt-4">
          {tags.map((tagName) => (
            <div key={tagName} className="flex items-center justify-center rounded-md border border-line bg-bg p-1">
              <p className="text-sm font-semibold text-muted">{tagName}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}: ${liveLabel.toLowerCase()}`}
            className={`mt-4 flex min-h-11 items-center gap-2 rounded-md bg-action px-3 text-sm font-semibold text-on-action lg:mt-5 ${hover}`}
          >
            <ExternalLinkIcon className="size-5" />
            {liveLabel}
          </a>
          <a
            href={code}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}: ${codeLabel.toLowerCase()}`}
            className={`mt-4 flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-3 text-sm font-semibold text-ink lg:mt-5 ${hover}`}
          >
            <GitHubIcon className="size-5" />
            {codeLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
