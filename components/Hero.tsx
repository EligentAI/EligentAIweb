"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/lib/language-provider";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="home" className="relative isolate overflow-hidden bg-hero-glow">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-pattern bg-grid [mask-image:linear-gradient(black,transparent)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-28 sm:px-8 sm:pt-32 md:grid-cols-[1.21fr_1fr] md:gap-2 md:pb-16 lg:pb-20 lg:pt-36">
        <div className="relative z-10 motion-safe:animate-fade-up">
          <a href="#whatsapp-ai" className="group mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-mint-border)] bg-[var(--color-mint-dim)] px-3 py-2 text-[11px] font-semibold text-[var(--color-mint-text)] sm:text-xs">
            <FaWhatsapp size={16} className="shrink-0" aria-hidden />
            <span className="text-balance">{t.whatsapp.statusBadge} · {t.whatsapp.title} {t.whatsapp.for}</span>
            <ArrowUpRight size={14} className="shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
          <h1 className="max-w-[10em] text-balance font-syne text-[clamp(1.875rem,9.25vw,4rem)] font-bold leading-[1.065] tracking-[-0.055em] md:text-[5vw] xl:text-[4.1rem]">
            {t.hero.headline} <span className="hero-headline-gradient block">{t.hero.accent}</span>
          </h1>
          <p className="mt-5 max-w-[32rem] text-base leading-7 text-[var(--color-text-secondary)] lg:mt-6 lg:text-lg lg:leading-8">{t.hero.sub}</p>
          <div className="mt-7 flex flex-wrap gap-3 text-[13px] max-[349px]:gap-2 max-[349px]:text-xs max-[349px]:[&>a]:px-3 sm:mt-8 sm:text-sm">
            <a href="#project-enquiry" className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 sm:px-6">
              {t.hero.primary} <ArrowRight size={17} aria-hidden />
            </a>
            <Link href="/work" className="btn-outline inline-flex items-center justify-center rounded-xl px-4 py-3.5 sm:px-6">{t.hero.secondary}</Link>
          </div>
        </div>
        <div className="relative mx-auto w-[72%] max-w-[32rem] md:w-full">
          <div className="absolute -inset-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,204,148,0.18),rgba(64,93,234,0.08)_49%,transparent_70%)]" />
          <Image src="/eligent-hero.webp" alt="" width={1080} height={1080} sizes="(min-width: 1200px) 512px, (min-width: 768px) 43vw, 68vw" priority
            className="relative w-full lg:motion-safe:animate-float" />
        </div>
      </div>
    </section>
  );
}
