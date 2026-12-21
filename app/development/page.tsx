import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Globe, LayoutDashboard, ShoppingBag, Smartphone, Wrench } from "lucide-react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import ServiceSchema from "@/components/ServiceSchema";
import { serviceGroups } from "@/lib/services";
import { clientProjects } from "@/lib/work";
import ProjectPreview from "../work/ProjectPreview";
import WorkflowExamples from "./WorkflowExamples";

const title = "Website & Mobile App Development in Lucknow";
const description = "Explore our work for Urban Wash and DEEPMAT AAGREH in Lucknow. We build WordPress websites, online stores, booking systems and Android and iOS apps.";
const image = "/services/web-mobile.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/development" },
  openGraph: { title, description, url: "/development", siteName: "Eligent AI", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const development = serviceGroups.find((group) => group.id === "web-mobile")!;
const scope: Record<string, { Icon: typeof Globe; goal: string; details: string }> = {
  websites: {
    Icon: Globe,
    goal: "Turn visits into enquiries",
    details: "Give visitors service pages, a portfolio and a clear way to request a quote. With a custom WordPress theme, your team can add projects and edit content without touching code.",
  },
  "mobile-apps": {
    Icon: Smartphone,
    goal: "Make repeat tasks easier",
    details: "Let customers rebook, pay or track an order on Android and iOS. We design the screens, connect accounts and push notifications to your backend, test on devices and prepare the app for store submission.",
  },
  ecommerce: {
    Icon: ShoppingBag,
    goal: "Sell products online",
    details: "Connect your catalogue to a cart, checkout and order dashboard. We integrate payment gateways, verify payments on the server and test cancellations and retries.",
  },
  "web-apps": {
    Icon: LayoutDashboard,
    goal: "Manage bookings and staff",
    details: "Give customers a place to choose a slot or manage a subscription. Your team can check availability, assign jobs and track progress from a shared dashboard.",
  },
  maintenance: {
    Icon: Wrench,
    goal: "Improve an existing product",
    details: "We trace issues in your current code, prioritise fixes and test the affected customer journeys before release. Ongoing support can include updates, monitoring and new features.",
  },
};

export default function DevelopmentPage() {
  return (
    <>
      <Navigation />
      <ServiceSchema
        path="/development"
        title={title}
        description={description}
        area="Lucknow"
        services={["Website development", "Mobile app development", "WordPress development", "E-commerce", "Custom web apps"]}
      />
      <main lang="en" className="bg-hero-glow bg-no-repeat [background-size:100%_640px]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
          <header className="grid items-center gap-8 pb-10 sm:pb-16 md:grid-cols-2 lg:pb-20">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-blue)]">Website &amp; mobile app development</p>
              <h1 className="font-syne text-[clamp(2.4rem,12vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.055em] md:text-[5.6vw] xl:text-[4.6rem]">
                Websites &amp; apps<br />
                <span className="hero-headline-gradient">in Lucknow.</span>
              </h1>
              <p className="mt-5 max-w-lg leading-7 text-[var(--color-text-secondary)] lg:text-lg lg:leading-8">
                We build WordPress websites, online stores and Android and iOS apps. From our Lucknow studio, we can also connect an AI agent to your booking calendar or support inbox.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                <Link href="/#project-enquiry" className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-3.5 lg:px-5">
                  Plan a project <ArrowUpRight size={17} aria-hidden />
                </Link>
                <a href="#development-services" className="inline-flex items-center gap-2 py-2 font-semibold hover:text-[var(--color-mint-text)]">
                  Explore services <ArrowDown size={16} aria-hidden />
                </a>
              </div>
            </div>
            <Image src={image} alt="" width={1080} height={608} priority
              sizes="(min-width: 1280px) 592px, (min-width: 768px) 48vw, 100vw"
              className="aspect-video w-full rounded-3xl object-cover md:aspect-[5/4] lg:aspect-[3/2]" />
          </header>

          <WorkflowExamples />

          <section id="development-services" aria-labelledby="services-title" className="py-12 sm:py-16">
            <h2 id="services-title" className="mb-4 font-syne text-3xl font-bold tracking-tight sm:text-4xl">Website and mobile app development in Lucknow</h2>
            <p className="mb-7 max-w-3xl leading-7 text-[var(--color-text-secondary)]">
              If customers usually find you through Google and ask for a quote, start with a mobile-friendly website. A dedicated app makes sense when they come back often to renew a subscription, rebook a service or track an order.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {development.services.map(({ id, title, description }) => {
                const { Icon, goal, details } = scope[id] ?? { Icon: Globe, goal: development.title, details: description };
                return (
                  <article key={id} id={id} className="flex scroll-mt-24 flex-col items-start rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 last:odd:col-span-full sm:p-8">
                    <p className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-blue)]"><Icon size={19} aria-hidden />{goal}</p>
                    <h3 className="mt-4 font-syne text-xl font-bold tracking-tight sm:text-2xl">{title}</h3>
                    <p className="mb-5 mt-2 max-w-3xl text-[15px] leading-7 text-[var(--color-text-secondary)]">{details}</p>
                    <Link href={`/?service=${id}#project-enquiry`} className="home-link mt-auto" aria-label={`Enquire about ${title}`}>
                      Enquire <ArrowUpRight size={16} aria-hidden />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="work-title">
            <h2 id="work-title" className="mb-7 font-syne text-3xl font-bold tracking-tight sm:text-4xl">Our work with Lucknow businesses</h2>
            <div className="grid gap-10 md:grid-cols-2 md:gap-7">
              {clientProjects.map((project) => (
                <Link key={project.slug} href={`/work/${project.slug}`} className="group flex flex-col">
                  <div className="overflow-hidden rounded-3xl"><ProjectPreview project={project} priority={false} /></div>
                  <p className="mb-2 mt-5 text-sm font-semibold text-[var(--color-blue)]">{project.service}</p>
                  <h3 className="font-syne text-xl font-bold tracking-tight sm:text-2xl">{project.name}</h3>
                  <p className="mb-4 mt-2 text-[15px] leading-7 text-[var(--color-text-secondary)]">{project.summary}</p>
                  <span className="home-link mt-auto group-hover:underline">Read case study <ArrowRight size={16} aria-hidden /></span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-14 rounded-3xl border border-[var(--color-mint-border)] bg-[var(--color-mint-dim)] p-6 sm:mt-20 sm:p-10">
            <h2 className="font-syne text-2xl font-bold tracking-tight sm:text-3xl">What would you like to build?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-[var(--color-text-secondary)]">
              Tell us what your customers need to do and where your team spends time on manual work. We’ll help you plan the first release.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
              <a href="https://calendly.com/shadabkhaantab/30min" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3.5">
                <CalendarDays size={17} aria-hidden /> Book a free call
              </a>
              <Link href="/marketing" className="home-link">Explore digital marketing in Lucknow <ArrowRight size={16} aria-hidden /></Link>
              <Link href="/ai-automation" className="home-link">Preview WhatsApp AI for clinics <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
