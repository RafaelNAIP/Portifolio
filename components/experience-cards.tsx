import { formatMonthYear } from "@/content";
import type { Content, ExperienceData } from "@/content/types";

export function ExperienceCards({
  spaced = false,
  experience,
  content,
}: {
  spaced?: boolean;
  experience: ExperienceData;
  content: Content;
}) {
  const { company, tags, start, end, id } = experience;
  const { role, description } = content.experience.items[id];

  return (
    <div className={`w-[90%] rounded-md border border-line bg-surface p-4 lg:w-[80%] lg:p-8 ${spaced ? "mt-5" : ""}`}>
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
        <h3 className="text-xl text-ink">{role}</h3>
        <div className="self-start rounded-md bg-bg px-2 py-1 lg:self-auto">
          <p className="text-sm font-semibold text-muted">
            {formatMonthYear(content, start)} - {formatMonthYear(content, end)}
          </p>
        </div>
      </div>
      <p className="mt-3 font-semibold text-mark">{company}</p>
      <p className="mt-4 max-w-[65ch] text-base text-muted lg:mt-8">{description}</p>
      <div className="flex flex-wrap gap-2 lg:w-[70%]">
        {tags.map((tagName) => (
          <div key={tagName} className="mt-4 flex items-center justify-center rounded-md border border-line bg-bg p-1 lg:mt-7">
            <p className="text-sm font-semibold text-muted">{tagName}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
