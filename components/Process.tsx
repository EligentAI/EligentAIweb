"use client";

import { Code2, FileCheck2, Headphones } from "lucide-react";
import { useLanguage } from "@/lib/language-provider";

const icons = [FileCheck2, Code2, Headphones];

export default function Process() {
  const { t } = useLanguage();
  return (
    <section id="process" className="home-section">
      <div className="home-heading"><h2>{t.process.why}</h2></div>
      <div className="grid gap-7 md:grid-cols-3 lg:gap-12">
        {t.process.values.map(([title, body]: string[], index: number) => {
          const Icon = icons[index];
          return (
            <div key={title}>
              <Icon size={26} aria-hidden className="mb-4 text-[var(--color-mint-text)]" />
              <h3 className="font-syne text-xl font-bold tracking-tight">{title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-[var(--color-text-secondary)]">{body}</p>
            </div>
          );
        })}
      </div>
      <div className="home-heading mt-14 sm:mt-20"><h2>{t.process.title}</h2></div>
      <ol className="grid gap-5 border-[var(--color-border-hover)] md:grid-cols-5 md:border-t">
        {t.process.steps.map(([title, body]: string[], index: number) => (
          <li key={title} className="flex items-start gap-4 md:-mt-[17px] md:block">
            <span className="inline-grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--color-blue-border)] bg-[var(--color-surface2)] font-syne text-sm font-bold text-[var(--color-blue)]">0{index + 1}</span>
            <div>
              <h3 className="mb-1 font-syne text-lg font-bold md:mt-4">{title}</h3>
              <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
