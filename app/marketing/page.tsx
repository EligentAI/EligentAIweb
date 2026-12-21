import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Instagram, MessagesSquare, MousePointerClick, Search, Target } from "lucide-react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import ServiceSchema from "@/components/ServiceSchema";
import { serviceGroups } from "@/lib/services";
import CampaignExamples from "./CampaignExamples";

const title = "Digital Marketing in Lucknow | SEO, Social Media & Ads";
const description = "Reach customers in Lucknow with local SEO, Google Ads and Instagram campaigns. Track calls, WhatsApp enquiries and bookings for your business.";
const image = "/services/digital-marketing.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/marketing" },
  openGraph: { title, description, url: "/marketing", siteName: "Eligent AI", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const marketing = serviceGroups.find((group) => group.id === "digital-marketing")!;
const icons: Record<string, typeof Search> = {
  seo: Search,
  "social-media": Instagram,
  "paid-ads": Target,
  "lead-automation": MessagesSquare,
  "conversion-tracking": MousePointerClick,
};

export default function MarketingPage() {
  return (
    <>
      <Navigation />
      <ServiceSchema
        path="/marketing"
        title={title}
        description={description}
        area="Lucknow"
        services={["Digital marketing", "Local SEO", "Social media marketing", "Google Ads", "Meta Ads"]}
      />
      <main lang="en" className="bg-hero-glow bg-no-repeat [background-size:100%_640px]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
          <header className="grid items-center gap-8 pb-10 sm:pb-16 md:grid-cols-2 lg:pb-20">
            <div>
              <h1 className="font-syne text-[clamp(2.4rem,12vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.055em] md:text-[5.8vw] xl:text-[4.75rem]">
                Digital marketing<br />
                <span className="hero-headline-gradient">in Lucknow.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-[var(--color-text-secondary)] lg:text-lg lg:leading-8">
                Reach customers in the neighbourhoods you serve. We plan local SEO, Google Ads and Instagram campaigns and track which ones bring you calls, WhatsApp enquiries and bookings.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm lg:gap-x-6">
                <a href="https://calendly.com/shadabkhaantab/30min" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-3.5 lg:px-5">
                  <CalendarDays size={17} aria-hidden="true" />
                  <span>Book a free <span className="hidden lg:inline">strategy </span>call</span>
                </a>
                <a href="#marketing-services" className="inline-flex items-center gap-2 py-2 font-semibold hover:text-[var(--color-mint-text)]">
                  <span className="lg:hidden">Services</span>
                  <span className="hidden lg:inline">Explore services</span>
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <Image
              src={image}
              alt=""
              width={1080}
              height={608}
              sizes="(min-width: 1280px) 592px, (min-width: 768px) 48vw, 100vw"
              className="aspect-video w-full rounded-3xl object-cover md:aspect-[5/4] lg:aspect-[3/2]"
              priority
            />
          </header>

          <CampaignExamples />

          <section id="marketing-services" aria-labelledby="services-title" className="py-12 sm:py-16">
            <h2 id="services-title" className="mb-3 font-syne text-3xl font-bold tracking-tight sm:mb-6 sm:text-4xl">
              Local SEO, social media and paid ads
            </h2>
            <div className="divide-y divide-[var(--color-border)]">
              {marketing.services.map((service) => {
                const Icon = icons[service.id] ?? Target;
                return (
                  <article key={service.id} className="grid items-start gap-3 py-6 sm:py-8 md:grid-cols-[2fr_3fr_auto] md:gap-8 lg:gap-14">
                    <h3 className="flex items-start gap-3 font-syne text-xl font-semibold leading-7 tracking-tight">
                      <Icon size={22} className="mt-0.5 shrink-0 text-[var(--color-purple)]" aria-hidden="true" />
                      {service.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-[var(--color-text-secondary)]">{service.description}</p>
                    <Link
                      href={`/?service=${service.id}#project-enquiry`}
                      aria-label={`Enquire about ${service.title}`}
                      className="inline-flex w-fit items-center gap-2 text-sm font-semibold leading-7 text-[var(--color-mint-text)] hover:underline hover:underline-offset-4"
                    >
                      Enquire <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-[var(--color-mint-border)] bg-[var(--color-mint-dim)] p-6 sm:p-10">
            <div className="max-w-2xl">
              <h2 className="font-syne text-3xl font-bold tracking-tight sm:text-4xl">Let’s plan your first campaign.</h2>
              <p className="mt-3 leading-7 text-[var(--color-text-secondary)]">
                Tell us which parts of Lucknow you serve, what counts as a good enquiry and how much you want to spend each month. We’ll break down our fees and the ad budget separately.
              </p>
            </div>
            <Link href="/#project-enquiry" className="btn-primary inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm">
              Request a quote <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
