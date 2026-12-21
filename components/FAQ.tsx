"use client";

import { Plus } from "lucide-react";
import { useLanguage } from "@/lib/language-provider";

export default function FAQ() {
  const { t } = useLanguage();
  return (
    <section id="faq" className="home-section">
      <div className="mx-auto max-w-4xl">
        <div className="home-heading"><h2>{t.faq.title}</h2></div>
        <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {t.faq.items.map(([question, answer]: string[]) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-syne text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                {question}
                <Plus size={20} className="shrink-0 text-[var(--color-mint-text)] group-open:rotate-45 motion-safe:transition-transform" aria-hidden />
              </summary>
              <p className="max-w-prose pb-6 leading-7 text-[var(--color-text-secondary)]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
