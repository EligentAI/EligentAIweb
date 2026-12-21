import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, CalendarDays, Headphones, LineChart, MessagesSquare, Scissors, Workflow } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import AiDemoGrid from "@/components/AiDemoGrid";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import ServiceSchema from "@/components/ServiceSchema";
import { serviceGroups } from "@/lib/services";
import { translations } from "@/lib/translations";
import ClinicPreview from "./ClinicPreview";

const title = "Custom AI Agents & WhatsApp AI Receptionist in India";
const description = "We build custom AI agents across India. Preview the WhatsApp AI Receptionist for clinics, request early access or ask about the salon edition in development.";
const image = "/services/ai-automation.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ai-automation" },
  openGraph: { title, description, url: "/ai-automation", siteName: "Eligent AI", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const whatsapp = (message: string) => `https://wa.me/918188887958?text=${encodeURIComponent(message)}`;
const salonMessage = "Hi Eligent AI! I’d like to hear about the WhatsApp AI Receptionist you’re building for salons.";
const services = serviceGroups.find((group) => group.id === "ai-automation")!.services;
const icons: Record<string, typeof Bot> = {
  "ai-receptionist": CalendarDays,
  "ai-agents": Bot,
  workflows: Workflow,
  "customer-support": Headphones,
  analytics: LineChart,
};

export default function AutomationPage() {
  return (
    <>
      <Navigation />
      <ServiceSchema
        path="/ai-automation"
        title={title}
        description={description}
        area="India"
        services={["Custom AI agent development", "AI receptionist development", "Workflow automation", "Customer support automation"]}
      />
      <main lang="en" className="bg-hero-glow bg-no-repeat [background-size:100%_720px]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
          <section id="whatsapp-ai" aria-labelledby="clinic-title" className="grid items-start gap-9 pb-10 sm:pb-14 md:grid-cols-2 lg:gap-16">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="flex items-center gap-2 uppercase tracking-widest text-[var(--color-mint-text)]">
                  <FaWhatsapp size={20} aria-hidden />Flagship product
                </span>
                <span className="rounded-full border border-[var(--color-border-hover)] px-2.5 py-1 text-[var(--color-yellow)]">Coming soon</span>
              </div>
              <h1 id="clinic-title" className="font-syne text-[clamp(2.4rem,12vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.055em] md:text-[5.8vw] xl:text-[4.75rem]">
                WhatsApp AI<br />Receptionist<br />
                <span className="hero-headline-gradient">for clinics.</span>
              </h1>
              <p className="mt-5 max-w-lg leading-7 text-[var(--color-text-secondary)] lg:text-lg lg:leading-8">
                We’re building a WhatsApp receptionist for clinics across India. After hours, patients will be able to ask about fees, check available times and send a booking request for your staff to confirm.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                <a href={whatsapp(translations.en.whatsapp.message)} target="_blank" rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-3.5 lg:px-5">
                  <FaWhatsapp size={18} aria-hidden />Request early access
                </a>
                <a href="#ai-services" className="inline-flex items-center gap-2 py-2 font-semibold hover:text-[var(--color-mint-text)]">
                  Explore AI services <ArrowDown size={16} aria-hidden />
                </a>
              </div>
            </div>
            <ClinicPreview />
          </section>

          <section id="salons" aria-labelledby="salon-title" className="flex flex-wrap items-center gap-5 rounded-3xl border border-[var(--color-border)] bg-[linear-gradient(110deg,var(--color-surface),var(--color-blue-dim))] p-6 sm:p-8 lg:gap-7">
            <span className="hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-[var(--color-purple)] sm:block">
              <Scissors size={28} aria-hidden />
            </span>
            <div className="w-full sm:flex-1">
              <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-purple)]">
                <Scissors size={16} aria-hidden className="sm:hidden" />In development
              </p>
              <h2 id="salon-title" className="font-syne text-xl font-bold tracking-tight sm:text-2xl">WhatsApp AI Receptionist for salons</h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-6 text-[var(--color-text-secondary)]">
                We’re developing a version for salons across India. Tell us how your team handles service enquiries, stylist preferences and appointment changes.
              </p>
            </div>
            <a href={whatsapp(salonMessage)} target="_blank" rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm">
              <FaWhatsapp size={17} aria-hidden />Discuss your salon
            </a>
          </section>

          <section id="ai-services" aria-labelledby="services-title" className="grid items-start gap-6 py-14 sm:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <h2 id="services-title" className="font-syne text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">Custom AI agents for businesses across India</h2>
              <p className="mt-4 max-w-xl leading-7 text-[var(--color-text-secondary)]">
                An enquiry lands in your inbox. An AI agent reads it, checks your service catalogue and drafts a reply. An automated workflow adds the lead to your CRM and assigns a follow-up to the right person.
              </p>
              <p className="mt-3 max-w-xl leading-7 text-[var(--color-text-secondary)]">We work remotely with your team to connect your existing tools, test real enquiry scenarios and agree on which actions need staff approval.</p>
              <a href="#ai-demos" className="home-link mt-5">Try the demos <ArrowDown size={16} aria-hidden /></a>
            </div>
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {services.map((service) => {
                const Icon = icons[service.id] ?? MessagesSquare;
                return (
                  <article key={service.id} id={service.id} className="flex scroll-mt-24 items-start gap-3 py-6 sm:gap-5">
                    <span className="mt-0.5 shrink-0 rounded-xl bg-[var(--color-mint-dim)] p-2.5 text-[var(--color-mint-text)]">
                      <Icon size={21} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-syne text-xl font-bold leading-tight tracking-tight sm:text-2xl">{service.title}</h3>
                      <p className="my-3 text-[15px] leading-7 text-[var(--color-text-secondary)]">{service.description}</p>
                      <Link className="home-link" href={`/?service=${service.id}#project-enquiry`} aria-label={`Enquire about ${service.title}`}>
                        Enquire <ArrowUpRight size={16} aria-hidden />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="ai-demos" aria-labelledby="demos-title">
            <h2 id="demos-title" className="font-syne text-3xl font-bold tracking-tight sm:text-4xl">Live AI demos</h2>
            <p className="mb-7 mt-3 max-w-2xl leading-7 text-[var(--color-text-secondary)]">
              Try our website receptionist, ask a support question or explore sample business data. The WhatsApp receptionist is still in development.
            </p>
            <AiDemoGrid />
          </section>

          <section aria-labelledby="reception-questions" className="mt-14 border-t border-[var(--color-border)] pt-10 sm:mt-20 sm:pt-14">
            <h2 id="reception-questions" className="font-syne text-3xl font-bold tracking-tight sm:text-4xl">Planning a WhatsApp receptionist</h2>
            <div className="mt-7 grid gap-7 md:grid-cols-2 md:gap-12">
              <div>
                <h3 className="font-syne text-xl font-semibold">Who confirms a clinic appointment?</h3>
                <p className="mb-4 mt-2 leading-7 text-[var(--color-text-secondary)]">
                  In the clinic preview, a patient picks a time or asks for a callback. Reception reviews the request and confirms the appointment. The clinic decides which hours, fees and services the assistant can share.
                </p>
                <Link className="home-link" href="/blog/clinic-ai-faqs-without-guessing-rag">How a clinic assistant answers FAQs <ArrowRight size={16} aria-hidden /></Link>
              </div>
              <div>
                <h3 className="font-syne text-xl font-semibold">What should a salon share with us?</h3>
                <p className="mb-4 mt-2 leading-7 text-[var(--color-text-secondary)]">
                  Start with your service menu, typical appointment lengths and how you handle rescheduling. A sample enquiry helps us understand when the assistant should involve a stylist or the front desk.
                </p>
                <a className="home-link" href="#salons">Enquire about the salon edition <ArrowRight size={16} aria-hidden /></a>
              </div>
            </div>
          </section>

          <section className="mt-14 rounded-3xl border border-[var(--color-mint-border)] bg-[var(--color-mint-dim)] p-6 sm:mt-20 sm:p-10">
            <h2 className="font-syne text-2xl font-bold tracking-tight sm:text-3xl">What does your team do on repeat?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-[var(--color-text-secondary)]">
              Walk us through one task and the tools you use. We’ll help you decide what to automate first and where a person should step in.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
              <a href="https://calendly.com/shadabkhaantab/30min" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3.5">
                <CalendarDays size={17} aria-hidden /> Book a free call
              </a>
              <Link href="/?service=workflows#project-enquiry" className="home-link">Describe your workflow <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
