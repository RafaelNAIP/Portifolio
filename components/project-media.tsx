import Image from "next/image";
import type { ProjectData } from "@/content/types";

/** Every project gets the same 16:9 frame: a capture of its public site, or the site tokens. */
export function ProjectMedia({ project, sizes, edge = true }: { project: ProjectData; sizes: string; edge?: boolean }) {
  const border = edge ? "border-b border-line" : "";
  if (project.image) {
    return (
      <div className={`relative aspect-video w-full overflow-hidden ${border} bg-bg`}>
        <Image src={project.image} alt={project.title} fill sizes={sizes} className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`relative grid aspect-video w-full place-items-center overflow-hidden ${border} bg-bg`}
    >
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
