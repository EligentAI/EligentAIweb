import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { clientProjects } from "@/lib/work";
import ProjectPreview from "../ProjectPreview";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clientProjects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  const project = clientProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  const canonical = `/work/${project.slug}`;
  const title = `${project.name} | ${project.service} in ${project.location.split(",")[0]}`;
  const description = project.summary;
  const images = [`/work/${project.slug}.jpg`];
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, images, url: canonical, siteName: "Eligent AI" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function CaseStudy({ params }: Props) {
  const project = getProject((await params).slug);
  const heading = "font-syne text-2xl font-bold tracking-tight sm:text-3xl";
  const body = "leading-7 text-[var(--color-text-secondary)]";

  return (
    <article className="pt-28 sm:pt-32">
      <Link href="/work" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-mint-text)]">
        <ArrowLeft size={16} /> All work
      </Link>
      <header className="grid items-center gap-9 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-mint-text)]">
            {project.service}
          </p>
          <h1 className="mb-5 text-balance font-syne text-4xl font-bold tracking-[-0.04em] sm:text-5xl xl:text-6xl">
            {project.name}
          </h1>
          <p className={body}>{project.summary}</p>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm">
            Visit website <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl">
          <ProjectPreview project={project} />
        </div>
      </header>

      <div className="mt-12 grid gap-12 border-t border-[var(--color-border)] pt-10 lg:mt-16 lg:grid-cols-[1fr_2fr] lg:pt-14">
        <aside>
          <dl className="grid gap-6 text-sm sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="mb-1 font-semibold">Industry</dt>
              <dd className={body}>{project.industry}</dd>
            </div>
            <div>
              <dt className="mb-1 font-semibold">Location</dt>
              <dd className={body}>{project.location}</dd>
            </div>
            {project.duration && (
              <div>
                <dt className="mb-1 font-semibold">Delivery</dt>
                <dd className={body}>{project.duration}</dd>
              </div>
            )}
            <div className="sm:col-span-2 lg:col-span-1">
              <dt className="mb-3 font-semibold">Technology</dt>
              <dd className="flex max-w-sm flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-lg bg-[var(--color-surface2)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)]">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
        <div className="max-w-2xl space-y-10">
          <section className="space-y-4">
            <h2 className={heading}>The brief</h2>
            <p className={body}>{project.challenge}</p>
          </section>
          <section className="space-y-6">
            <h2 className={heading}>What we delivered</h2>
            {project.deliverables.map(({ title, text }) => (
              <div key={title}>
                <h3 className="mb-2 font-syne text-xl font-semibold">{title}</h3>
                <p className={body}>{text}</p>
              </div>
            ))}
          </section>
          <section className="space-y-4">
            <h2 className={heading}>Results and next steps</h2>
            <p className={body}>{project.outcome}</p>
            <p className={body}>{project.status}</p>
            <Link href="/development" className="home-link">
              Website and mobile app development in Lucknow <ArrowUpRight size={16} aria-hidden />
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
