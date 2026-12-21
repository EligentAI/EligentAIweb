"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/language-provider";
import FrontDeskDemo from "@/components/FrontDeskDemo";
import { aiDemos } from "@/lib/ai-demos";

const demos = [
  { ...aiDemos.frontDesk, stack: "FastAPI, LangGraph, PostgreSQL, Next.js, Telegram" },
  { ...aiDemos.support, stack: "Python, LangGraph, OpenAI, FastAPI, PostgreSQL, Next.js" },
  { ...aiDemos.analyst, stack: "Python, LangChain, PostgreSQL, Plotly, Streamlit" },
  { ...aiDemos.knowledge, stack: "Python, LangChain, OpenAI, PostgreSQL, Streamlit" },
];

export default function Projects() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const demo = demos[selected];
  const copy = t.projects.items[selected];
  return (
    <section id="projects" className="home-section">
      <div className="home-heading"><h2>{t.projects.title}</h2></div>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="group" aria-label={t.projects.select}>
        {demos.map((item, index) => (
          <button type="button" key={item.id} onClick={() => setSelected(index)} aria-pressed={index === selected}
            className="rounded-xl border border-[var(--color-border)] px-2 py-3 text-[13px] font-semibold text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-hover)] aria-pressed:border-[var(--color-mint-border)] aria-pressed:bg-[var(--color-mint-dim)] aria-pressed:text-[var(--color-mint-text)] sm:px-5 sm:text-sm">
            {item.title}
          </button>
        ))}
      </div>
      <div className="mt-5 grid items-center gap-7 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
        <div aria-live="polite">
          <h3 className="font-syne text-3xl font-bold tracking-tight">{demo.title}</h3>
          <p className="mt-4 text-[15px] leading-7 text-[var(--color-text-secondary)]">{copy.description}</p>
          <ul className="my-6 grid gap-3 text-sm">
            {copy.features.map((feature: string) => (
              <li className="flex items-center gap-2" key={feature}><Check size={16} className="shrink-0 text-[var(--color-mint-text)]" aria-hidden />{feature}</li>
            ))}
          </ul>
          <a href={demo.url} target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm">
            {t.projects.launch} <ArrowUpRight size={17} aria-hidden />
          </a>
          <details id="technology" className="mt-5 scroll-mt-24 text-sm text-[var(--color-text-secondary)]">
            <summary className="w-fit cursor-pointer py-1">{t.projects.stackLabel}</summary>
            <p className="mt-1">{demo.stack}</p>
          </details>
        </div>
        <div className="min-w-0">
          {/* Keep the chat mounted when switching demos so visitors keep their conversation. */}
          <div className={selected === 0 ? "hidden justify-center lg:flex" : "hidden"}>
            <FrontDeskDemo />
          </div>
          <a className={selected === 0 ? "block lg:hidden" : "block"} href={demo.url} target="_blank" rel="noopener noreferrer">
            <Image src={demo.img} alt={demo.title + " – " + copy.subtitle} width={900} height={550} sizes="(min-width: 1024px) 520px, 88vw" className="h-auto w-full rounded-xl border border-[var(--color-border)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
