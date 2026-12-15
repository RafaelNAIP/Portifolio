import { education } from "@/content/data";
import type { Content } from "@/content/types";
import { Section } from "./section";

export function Education({ content }: { content: Content }) {
  const { education: ed } = content;
  return (
    <Section id="education" title={ed.heading}>
      <p className="text-xl text-ink">{ed.degree}</p>
      <p className="mt-2 text-base text-muted">
        {education.school} · {ed.location}
      </p>
      <p className="mt-1 text-base text-muted">
        {education.start} - {education.end} · {ed.completed}
      </p>
    </Section>
  );
}
