import Image from "next/image";
import { links } from "@/content/data";
import type { Content } from "@/content/types";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { Section } from "./section";
import { buttonPrimary, buttonSecondary } from "./ui";

export function Contact({ content }: { content: Content }) {
  const { contact, header } = content;
  return (
    <Section id="contact" title={contact.heading}>
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
        <div className="relative aspect-square w-40 shrink-0 overflow-hidden rounded-full border-4 border-line md:w-52">
          <Image src="/profile_picture.png" alt={contact.photoAlt} fill sizes="208px" className="object-cover" />
        </div>
        <div>
          <p className="max-w-[40ch] text-xl text-ink">{contact.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${links.email}`} aria-label={`${contact.emailLabel}: ${links.email}`} className={buttonPrimary}>
              <MailIcon className="size-5" />
              {links.email}
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
              <LinkedInIcon className="size-5" />
              {header.linkedinLabel}
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
              <GitHubIcon className="size-5" />
              {header.githubLabel}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
