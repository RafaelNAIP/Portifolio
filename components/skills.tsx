import { placeNames, skillGroups } from "@/content/data";
import type { Content } from "@/content/types";
import { Section } from "./section";

// How each group sits on a desktop: 3 columns and 3 rows with no empty cell, the long lists
// split into columns inside their block (checked by e2e/layout-cards.spec.ts).
const LAYOUT: Record<string, { cell: string; list: string }> = {
  ai: { cell: "", list: "" },
  backend: { cell: "lg:col-span-2", list: "lg:columns-2 lg:gap-x-10" },
  frontend: { cell: "lg:col-span-2", list: "lg:columns-2 lg:gap-x-10" },
  mobile: { cell: "", list: "" },
  quality: { cell: "md:col-span-2 lg:col-span-3", list: "lg:columns-3 lg:gap-x-10" },
};

export function Skills({ content }: { content: Content }) {
  const { skills } = content;
  return (
    <Section
      id="skills"
      title={skills.heading}
      intro={<p className="mt-3 max-w-[65ch] text-base text-muted">{skills.intro}</p>}
    >
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.id} className={LAYOUT[g.id].cell}>
            <h3 className="text-xl text-ink">{skills.groups[g.id]}</h3>
            <ul className={`mt-4 ${LAYOUT[g.id].list}`}>
              {g.skills.map((s) => (
                <li key={s.name} className="break-inside-avoid pb-3">
                  <span className="font-semibold text-ink">{s.name}</span>
                  <span className="block text-sm text-muted">
                    <span className="sr-only">{skills.usedIn}: </span>
                    {s.usedIn.map((id) => placeNames[id]).join(" · ")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
