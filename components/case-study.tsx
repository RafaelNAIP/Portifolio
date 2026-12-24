import { caseStudy, projects } from "@/content/data";
import { formatPercent, formatSeconds, formatThousands, formatUsd } from "@/content";
import type { Content, Locale } from "@/content/types";
import { ChatReply } from "./chat-reply";
import { ProjectLinks } from "./project-links";
import { ProjectMedia } from "./project-media";
import { RevealRow } from "./reveal";
import { Section } from "./section";
import { tag } from "./ui";

const project = projects.find((p) => p.id === "easyboardgame")!;

/** A chat that never calls a model: a real rule of the example game, with the source seal. */
function ExampleChat({ content }: { content: Content }) {
  const { chat } = content.caseStudy;
  return (
    <figure aria-labelledby="chat-caption" className="flex flex-col gap-4 rounded-xl border border-line p-4 md:p-6 lg:self-start">
      <figcaption id="chat-caption" className="text-sm text-muted">
        <span className="font-semibold text-ink">{chat.caption}</span> · {chat.game}
      </figcaption>
      <p className="max-w-[85%] self-end rounded-xl bg-surface px-4 py-3 text-base text-ink">{chat.question}</p>
      <ChatReply answer={chat.answer} sourceLabel={chat.sourceLabel} source={`§${caseStudy.chat.section} · p. ${caseStudy.chat.page}`} />
      <p className="text-sm text-muted">{chat.note}</p>
    </figure>
  );
}

function CompareTable({ locale, content }: { locale: Locale; content: Content }) {
  const { compare } = content.caseStudy;
  const { evals } = caseStudy;
  const cut = Math.round((1 - evals.rag.tokens / evals.fullContext.tokens) * 100);
  const ragShare = `${(evals.rag.tokens / evals.fullContext.tokens) * 100}%`;
  const num = "px-3 py-4 align-top font-display text-xl text-ink";
  const plainRows = [
    [compare.costCold, formatUsd(locale, evals.fullContext.coldUsd), formatUsd(locale, evals.rag.coldUsd)],
    [compare.time, formatSeconds(locale, evals.fullContext.medianSeconds), formatSeconds(locale, evals.rag.medianSeconds)],
  ];
  return (
    <div>
      <h3 className="text-xl text-ink">{compare.heading}</h3>
      <table className="mt-4 w-full table-fixed border-collapse text-left">
        <caption className="mb-3 text-left text-sm text-muted">{compare.caption}</caption>
        <colgroup>
          <col className="w-2/5" />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr className="border-b border-line text-sm text-muted">
            <th scope="col" className="px-3 py-2 font-semibold">
              {compare.metric}
            </th>
            <th scope="col" className="px-3 py-2 font-semibold">
              {compare.fullManual}
            </th>
            <th scope="col" className="px-3 py-2 font-semibold">
              RAG
            </th>
          </tr>
        </thead>
        <tbody>
          <RevealRow ms={600} className="border-b border-line">
            <th scope="row" className="px-3 py-4 align-top text-base font-normal text-muted">
              {compare.tokens}
            </th>
            <td className={num}>
              {formatThousands(locale, evals.fullContext.tokens)}
              <div aria-hidden="true" data-bar className="token-bar mt-2 w-full rounded-sm bg-line py-1" />
            </td>
            <td className={num}>
              <span className="text-base text-muted">{compare.about}</span> {formatThousands(locale, evals.rag.tokens)}{" "}
              <span className="text-base">(−{cut}%)</span>
              <div aria-hidden="true" data-bar className="token-bar mt-2 rounded-sm bg-line py-1" style={{ width: ragShare }} />
            </td>
          </RevealRow>
          <tr className="border-b border-line">
            <th scope="row" className="px-3 py-4 align-top text-base font-normal text-muted">
              {compare.correct}
            </th>
            {[evals.fullContext, evals.rag].map(({ rounds, passed, total }) => (
              <td key={rounds} className={num}>
                {formatPercent(locale, passed / total)}{" "}
                <span className="text-base text-muted">
                  {passed}/{total}
                </span>
              </td>
            ))}
          </tr>
          {plainRows.map(([label, fullManual, rag]) => (
            <tr key={label} className="border-b border-line last:border-b-0">
              <th scope="row" className="px-3 py-4 align-top text-base font-normal text-muted">
                {label}
              </th>
              <td className={num}>{fullManual}</td>
              <td className={num}>{rag}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Verdict({ content }: { content: Content }) {
  const { compare } = content.caseStudy;
  return (
    <div>
      <p className="max-w-[65ch] text-base text-ink">{compare.conclusion}</p>
      <p className="mt-3 max-w-[65ch] text-base text-muted">{compare.failures}</p>
    </div>
  );
}

export function CaseStudy({ locale, content }: { locale: Locale; content: Content }) {
  const { caseStudy: cs, projects: p } = content;
  return (
    <Section
      id="easyboardgame"
      title={project.title}
      intro={<p className="mt-3 max-w-[65ch] text-xl text-muted">{cs.tagline}</p>}
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-x-12 lg:gap-y-14">
        <div>
          <p className="max-w-[65ch] text-base text-ink">{p.items.easyboardgame.description}</p>
          <ul aria-label={p.techLabel} className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className={tag}>
                {t}
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} content={content} />
        </div>
        <div className="overflow-hidden rounded-xl border border-line">
          <ProjectMedia project={project} sizes="(min-width: 1024px) 45vw, 100vw" edge={false} />
        </div>
        <ExampleChat content={content} />
        <CompareTable locale={locale} content={content} />
        <Verdict content={content} />
        <p className="max-w-[65ch] rounded-md border border-dashed border-line px-4 py-3 text-base text-ink">
          {cs.ragStatus}
        </p>
      </div>
    </Section>
  );
}
