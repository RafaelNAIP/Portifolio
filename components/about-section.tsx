import Image from "next/image";
import type { Content } from "@/content/types";

export function AboutSection({ content }: { content: Content }) {
  const { about } = content;
  return (
    <div className="w-[90%] rounded-md border border-line bg-surface lg:w-[80%]">
      <div className="flex w-full flex-col lg:flex-row">
        <div className="flex w-full items-center justify-center py-8 lg:w-[50%] lg:py-12">
          <div className="relative aspect-square w-64 shrink-0 overflow-hidden rounded-full border-4 border-line lg:w-96">
            <Image src="/profile_picture.png" alt={about.photoAlt} fill className="object-cover" />
          </div>
        </div>
        <div className="flex w-full flex-col justify-center px-6 pb-8 lg:w-[50%] lg:px-6 lg:py-12 xl:pl-0 xl:pr-12">
          <h3 className="mb-6 text-xl text-ink lg:mb-8 lg:text-2xl">{about.role}</h3>
          <p className="mb-6 max-w-[65ch] text-base text-muted lg:mb-10">{about.paragraphs[0]}</p>
          <p className="max-w-[65ch] text-base text-muted">{about.paragraphs[1]}</p>
        </div>
      </div>
    </div>
  );
}
