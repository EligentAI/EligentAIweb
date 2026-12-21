import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { serviceGroups } from "@/lib/services";

const title = "Services for Lucknow Businesses & AI Solutions Across India";
const description = "Explore website development, mobile apps and digital marketing in Lucknow, plus custom AI agents and WhatsApp receptionist previews for businesses across India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", siteName: "Eligent AI" },
  twitter: { card: "summary_large_image", title, description },
};

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main lang="en" className="relative bg-hero-glow bg-no-repeat [background-size:100%_640px]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
          <header className="mb-9 flex flex-wrap items-center justify-between gap-5 sm:mb-12">
            <h1 className="font-syne text-5xl font-bold tracking-[-0.055em] sm:text-7xl">
              Our services<span className="text-[var(--color-mint)]">.</span>
            </h1>
            <Link href="/#project-enquiry" className="btn-primary inline-flex items-center gap-3 rounded-xl px-5 py-3 text-sm">
              Discuss a project <ArrowRight size={17} />
            </Link>
          </header>

          <nav aria-label="Service categories" className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {serviceGroups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 transition-colors hover:border-[var(--color-border-hover)] md:block md:p-0"
              >
                <div className="w-[28%] max-w-36 shrink-0 overflow-hidden rounded-xl md:w-full md:max-w-none md:rounded-none">
                  <Image
                    src={`/services/${group.id}.webp`}
                    alt=""
                    width={1080}
                    height={608}
                    sizes="(min-width: 1280px) 390px, (min-width: 768px) 31vw, 180px"
                    className="aspect-[5/4] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 md:aspect-video"
                    priority
                  />
                </div>
                <div className="flex-1 md:p-5 xl:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-syne text-lg font-bold leading-tight tracking-tight sm:text-xl xl:text-[24px]">
                      {group.title}
                    </span>
                    <ArrowDown size={20} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-y-1" style={{ color: group.accent }} />
                  </div>
                  <p className="mt-2 text-[13px] leading-5 text-[var(--color-text-secondary)] sm:mt-3 sm:text-[15px] sm:leading-6">{group.summary}</p>
                </div>
              </a>
            ))}
          </nav>

          <div className="mt-14 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] sm:mt-20">
            {serviceGroups.map((group) => (
              <section
                id={group.id}
                key={group.id}
                aria-labelledby={`${group.id}-title`}
                className="grid items-start gap-7 py-10 md:grid-cols-[0.85fr_1.4fr] md:gap-14 md:py-16 lg:gap-24"
              >
                <div>
                  <h2 id={`${group.id}-title`} className="font-syne text-3xl font-bold tracking-tight lg:text-4xl" style={{ color: group.accent }}>
                    {group.title}
                  </h2>
                  <p className="mb-5 mt-4 max-w-md text-[15px] leading-7 text-[var(--color-text-secondary)]">
                    {group.example}
                  </p>
                  <div className="flex flex-col items-start gap-3">
                    {group.links.map((link) => (
                      <Link key={link.href} href={link.href} className="inline-flex items-center gap-2 text-sm font-semibold hover:underline hover:underline-offset-4">
                        {link.label} <ArrowUpRight size={16} />
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="divide-y divide-[var(--color-border)]">
                  {group.services.map((service, index) => {
                    // Both direct footer destinations must be visible on first render,
                    // before the browser follows the fragment and React hydrates.
                    const linked = service.id === "websites" || service.id === "mobile-apps";
                    return (
                      <details key={service.id} open={index === 0 || linked} className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-syne text-lg font-semibold tracking-tight group-first:pt-0 sm:text-xl [&::-webkit-details-marker]:hidden">
                          {service.title}
                          <Plus size={21} className="shrink-0 group-open:rotate-45 motion-safe:transition-transform" style={{ color: group.accent }} />
                        </summary>
                        <div id={linked ? service.id : undefined} className="max-w-prose scroll-mt-40 pb-6">
                          <p className="text-[15px] leading-7 text-[var(--color-text-secondary)]">{service.description}</p>
                          <Link
                            href={`/?service=${service.id}#project-enquiry`}
                            aria-label={`Enquire about ${service.title}`}
                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:underline hover:underline-offset-4"
                            style={{ color: group.accent }}
                          >
                            Enquire about this service <ArrowRight size={16} />
                          </Link>
                        </div>
                      </details>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <section className="flex flex-wrap items-center justify-between gap-6 pt-12">
            <div className="max-w-2xl">
              <h2 className="font-syne text-3xl font-bold tracking-tight sm:text-4xl">What will your project cost?</h2>
              <p className="mt-4 leading-7 text-[var(--color-text-secondary)]">
                Tell us what you want to achieve, what you already have and when you want to launch.
                We’ll outline the work, timeline and price, including any ongoing costs or ad spend.
              </p>
            </div>
            <Link href="/#project-enquiry" className="btn-primary inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm">
              Request a quote <ArrowRight size={17} />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
