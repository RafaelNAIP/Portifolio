import Image from "next/image";
import type { ProjectData } from "@/content/types";

/**
 * Every project gets the same 16:9 frame: a capture of its public site, or the site tokens.
 * With `stretch` (wide card, desktop) the frame takes the height of the card instead.
 */
export function ProjectMedia({
  project,
  sizes,
  edge = true,
  stretch = false,
}: {
  project: ProjectData;
  sizes: string;
  edge?: boolean;
  stretch?: boolean;
}) {
  const border = edge ? (stretch ? "border-b border-line lg:border-b-0 lg:border-r" : "border-b border-line") : "";
  const frame = `relative aspect-video w-full overflow-hidden bg-bg ${border} ${stretch ? "lg:aspect-auto lg:h-full" : ""}`;
  if (project.image) {
    return (
      <div className={frame}>
        <Image src={project.image} alt={project.title} fill sizes={sizes} className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className={`${frame} grid place-items-center`}>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--border-control) 1px, transparent 1px), linear-gradient(90deg, var(--border-control) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <span className="relative rounded-md border-2 border-line bg-bg px-5 py-3 font-display text-4xl text-ink">
        {project.art}
      </span>
    </div>
  );
}
