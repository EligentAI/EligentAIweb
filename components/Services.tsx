"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-provider";

const categories = [
  { id: "web-mobile", href: "/services#web-mobile", color: "var(--color-blue)" },
  { id: "ai-automation", href: "/services#ai-automation", color: "var(--color-mint-text)" },
  { id: "digital-marketing", href: "/marketing", color: "var(--color-purple)" },
];

export default function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="home-section">
      <div className="home-heading">
        <h2>{t.services.title}</h2>
        <Link className="home-link" href="/services">{t.services.viewAll} <ArrowRight size={16} aria-hidden /></Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {categories.map(({ id, href, color }, index) => {
          const [title, summary] = t.services.items[index];
          return (
            <Link key={id} href={href} className="group grid grid-cols-[24%_1fr] items-center overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 transition-colors hover:border-[var(--color-border-hover)] md:block md:p-0">
              <div className="overflow-hidden rounded-xl md:rounded-none">
                <Image src={`/services/${id}.webp`} width={1080} height={608} alt="" sizes="(min-width: 1280px) 390px, (min-width: 768px) 32vw, 25vw"
                  className="aspect-square w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 md:aspect-[2.1]" />
              </div>
              <div className="pl-4 md:p-5 lg:p-6">
                <h3 className="flex items-start justify-between gap-2 font-syne text-lg font-bold leading-tight tracking-tight lg:text-2xl">
                  {title} <ArrowUpRight size={21} style={{ color }} aria-hidden className="shrink-0" />
                </h3>
                <p className="mt-2 text-[13px] leading-5 text-[var(--color-text-secondary)] sm:text-[15px] sm:leading-6">{summary}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
