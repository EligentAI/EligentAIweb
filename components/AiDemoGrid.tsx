import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { aiDemos } from "@/lib/ai-demos";
import { translations } from "@/lib/translations";

export default function AiDemoGrid() {
  return (
    <section aria-label="AI demos" className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {Object.values(aiDemos).map((demo, index) => (
        <a key={demo.id} href={demo.url} target="_blank" rel="noopener noreferrer" className="group">
          <div className="relative aspect-video overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface2)]">
            <Image src={demo.img} alt="" fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 95vw" className="object-cover object-top" />
          </div>
          <h3 className="mt-4 flex items-center gap-2 font-syne text-xl font-bold group-hover:text-[var(--color-mint-text)]">
            {demo.title} <ArrowUpRight size={17} />
          </h3>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{translations.en.projects.items[index].subtitle}</p>
        </a>
      ))}
    </section>
  );
}
