import { placeNames, skillGroups } from "@/content/data";
import type { Content } from "@/content/types";
import { Section } from "./section";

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
          <div key={g.id}>
            <h3 className="text-xl text-ink">{skills.groups[g.id]}</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {g.skills.map((s) => (
                <li key={s.name}>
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
