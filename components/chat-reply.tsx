"use client";

import { Fragment, type CSSProperties } from "react";
import { useRevealOnce } from "./use-reveal-once";

const WRITE_MS = 1500; // the last word starts here; the seal lights from 1600 to 2000 (globals.css)

/**
 * The answer of the example chat, written word by word, then the source seal. The real text is
 * always in the page, whole, for screen readers; the words being written are a hidden copy on top.
 */
export function ChatReply({ answer, sourceLabel, source }: { answer: string; sourceLabel: string; source: string }) {
  const [ref, state] = useRevealOnce<HTMLDivElement>(2000);
  const words = answer.split(" ");

  return (
    <div ref={ref} data-chat-reply data-reveal={state} className="max-w-[95%] self-start rounded-xl border border-line px-4 py-3">
      <p className="relative text-base text-ink">
        <span data-answer className="chat-answer">
          {answer}
        </span>
        {state && (
          <span data-typed aria-hidden="true" className="chat-typed">
            {words.map((word, i) => (
              <Fragment key={i}>
                <span className="chat-word" style={{ "--delay": `${Math.round((i * WRITE_MS) / (words.length - 1))}ms` } as CSSProperties}>
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </span>
        )}
      </p>
      <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
        {sourceLabel}
        <span data-source className="chat-seal relative rounded-md border border-line bg-bg px-2 py-0.5 font-semibold text-ink">
          {source}
        </span>
      </p>
    </div>
  );
}
