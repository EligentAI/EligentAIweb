"use client";

import { CalendarCheck, CheckCheck, MessagesSquare, UserCheck } from "lucide-react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/lib/language-provider";

const icons = [MessagesSquare, CalendarCheck, UserCheck];

export default function WhatsAppSpotlight() {
  const { t } = useLanguage();
  const w = t.whatsapp;
  return (
    <section id="whatsapp-ai" className="home-section">
      <div className="grid items-center gap-9 rounded-3xl border border-[var(--color-mint-border)] bg-[radial-gradient(ellipse_at_bottom_right,var(--color-mint-dim),transparent_75%)] p-5 sm:p-9 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:p-14">
        <div>
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="flex items-center gap-2 uppercase tracking-widest text-[var(--color-mint-text)]">
              <FaWhatsapp size={20} aria-hidden />{w.sectionLabel}
            </span>
            <span className="rounded-full border border-[var(--color-border-hover)] px-2.5 py-1 text-[var(--color-yellow)]">{w.statusBadge}</span>
          </div>
          <h2 className="font-syne text-[clamp(1.8rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.045em]">
            {w.title} <span className="block text-[var(--color-mint-text)]">{w.for}</span>
          </h2>
          <p className="mt-5 leading-7 text-[var(--color-text-secondary)]">{w.sub}</p>
          <ul className="my-6 space-y-3">
            {w.bullets.map((bullet: string, index: number) => {
              const Icon = icons[index];
              return <li key={bullet} className="flex items-start gap-3 text-sm leading-6"><Icon size={18} aria-hidden className="mt-0.5 shrink-0 text-[var(--color-mint-text)]" />{bullet}</li>;
            })}
          </ul>
          <a href={`https://wa.me/918188887958?text=${encodeURIComponent(w.message)}`} target="_blank" rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2.5 rounded-xl px-5 py-3.5 text-sm">
            <FaWhatsapp size={18} aria-hidden className="shrink-0" />{w.cta}
          </a>
          <p className="mt-4 text-sm"><Link className="home-link" href="/ai-automation">{w.preview} →</Link></p>
          <p className="mt-2 text-[13px] text-[var(--color-text-secondary)]"><Link className="hover:underline" href="/ai-automation#salons">{w.later}</Link></p>
        </div>
        <figure className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#0b141a] text-[#f1f7f7] shadow-xl">
          <figcaption className="flex items-center gap-3 bg-[#1e2b32] px-5 py-4">
            <span className="rounded-full bg-[#128c68] p-2.5"><FaWhatsapp size={22} aria-hidden /></span>
            <span className="text-[15px] font-semibold">{w.business}<span className="block text-xs font-normal text-[#9cdac4]">{w.sample}</span></span>
          </figcaption>
          <ol className="flex flex-col gap-3 bg-[radial-gradient(#92cdc510_1px,transparent_1px)] [background-size:14px_14px] p-4 sm:p-6">
            {w.messages.map((message: string, index: number) => (
              <li key={index} className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-[13px] leading-5 sm:text-sm ${index % 2 ? "self-end rounded-tr-sm bg-[#005c4b]" : "self-start rounded-tl-sm bg-[#1f2c34]"}`}>
                {message}
                <span aria-hidden className="mt-1 flex items-center justify-end gap-1 text-[10px] leading-tight text-white/70">
                  {index < 2 ? "9:02 PM" : "9:03 PM"} {index % 2 === 1 && <CheckCheck size={14} className="text-sky-300" />}
                </span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}
