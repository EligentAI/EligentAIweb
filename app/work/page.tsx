import type { Metadata } from "next";
import Link from "next/link";
import AiDemoGrid from "@/components/AiDemoGrid";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { clientProjects } from "@/lib/work";
import ProjectPreview from "./ProjectPreview";
import WorkGallery from "./WorkGallery";

const title = "Our Work | Client Projects & AI Demos";
const description = "Explore our work for Urban Wash and DEEPMAT AAGREH Services LLP, and try our AI reception, support, analytics and knowledge tools.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { title, description, url: "/work", siteName: "Eligent AI" },
  twitter: { card: "summary_large_image", title, description },
};

export default function WorkPage() {
  const clients = (
    <section aria-label="Client projects" className="grid gap-12 md:grid-cols-2 md:gap-7">
      {clientProjects.map((project) => (
        <article key={project.slug} className="flex min-w-0 flex-col">
          <Link href={`/work/${project.slug}`} className="group rounded-2xl">
            <div className="overflow-hidden rounded-2xl">
              <ProjectPreview project={project} />
            </div>
            <p className="mb-2 mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-mint-text)]">
              {project.service}
            </p>
            <h2 className="font-syne text-[26px] font-bold leading-tight tracking-tight transition-colors group-hover:text-[var(--color-mint-text)] lg:text-[32px]">
              {project.name}
            </h2>
          </Link>
          <p className="mb-5 mt-3 max-w-xl flex-1 text-[15px] leading-7 text-[var(--color-text-secondary)]">
            {project.summary}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href={`/work/${project.slug}`} className="inline-flex items-center gap-2 py-2 hover:text-[var(--color-mint-text)]">
              View case study <ArrowRight size={16} />
            </Link>
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-mint-text)]">
              Visit website <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      ))}
    </section>
  );

  return <WorkGallery clients={clients} demos={<AiDemoGrid />} />;
}
