"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ProjectPreview from "@/app/work/ProjectPreview";
import { useLanguage } from "@/lib/language-provider";
import { clientProjects } from "@/lib/work";

export default function FeaturedWork() {
  const { t } = useLanguage();
  return (
    <section id="case-studies" className="home-section">
      <div className="home-heading">
        <h2>{t.featured.title}</h2>
        <Link className="home-link" href="/work">{t.featured.all} <ArrowRight size={16} aria-hidden /></Link>
      </div>
      <div className="grid gap-10 md:grid-cols-2 md:gap-7">
        {clientProjects.slice(0, 2).map((project, index) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className="group flex flex-col items-start">
            <div className="w-full overflow-hidden rounded-2xl">
              <ProjectPreview project={project} priority={false} />
            </div>
            <h3 className="mb-2 mt-5 font-syne text-2xl font-bold tracking-tight group-hover:text-[var(--color-mint-text)] lg:text-3xl">{project.name}</h3>
            <p className="mb-4 flex-1 text-[15px] leading-7 text-[var(--color-text-secondary)]">{t.featured.descriptions[index]}</p>
            <span className="home-link">{t.featured.read} <ArrowUpRight size={17} aria-hidden /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
