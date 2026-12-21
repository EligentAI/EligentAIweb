"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, ChevronDown, Clock, Mail, MapPin } from "lucide-react";
import { FaLinkedin, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useLanguage } from "@/lib/language-provider";

const socials = [
  { label: "LinkedIn · Shadab Khan", href: "https://www.linkedin.com/in/shadabkhanai", Icon: FaLinkedin },
  { label: "X · @shadabbuilds", href: "https://x.com/shadabbuilds", Icon: FaXTwitter },
  { label: "YouTube · Eligent AI", href: "https://youtube.com/@eligentai", Icon: FaYoutube },
];

type FooterLink = { label: string; href: string; featured?: boolean };

const linkStyle = "transition-colors hover:text-[var(--color-mint-text)]";
const headingStyle = "font-syne text-base font-bold tracking-tight text-[var(--color-text-primary)]";

function LinkGroup({ title, links }: { title: string; links: FooterLink[] }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const pathname = usePathname();

  return (
    <nav aria-label={title} className="border-b border-[var(--color-border)] md:border-0">
      <h2 className={headingStyle}>
        <span className="hidden md:block">{title}</span>
        <button type="button" aria-expanded={expanded} aria-controls={id}
          className="flex w-full items-center justify-between py-3.5 md:hidden"
          onClick={() => setExpanded(!expanded)}>
          {title}
          <ChevronDown size={17} aria-hidden className={`motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      </h2>
      <ul id={id} className={`${expanded ? "grid" : "hidden"} pb-3 md:mt-3 md:grid md:pb-0`}>
        {links.map(({ href, label, featured }) => {
          const [path, fragment] = href.split("#");
          // Native links keep fragments intact when revisiting a cached page.
          const samePage = path === pathname;
          const Anchor = samePage || fragment ? "a" : Link;
          return (
            <li key={href}>
              <Anchor href={samePage ? `#${fragment || "top"}` : href}
                className={`inline-flex min-h-11 items-center gap-2 py-2 leading-5 md:min-h-9 ${featured ? "font-medium text-[var(--color-mint-text)] hover:underline hover:underline-offset-4" : linkStyle}`}>
                {label}
                {featured && <ArrowUpRight size={15} className="shrink-0" aria-hidden />}
              </Anchor>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;
  const pathname = usePathname();
  const LogoLink = pathname === "/" ? "a" : Link;

  return (
    <footer id="footer" className="relative scroll-mt-[72px] border-t border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-text-secondary)]">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-mint-border)] to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid py-6 md:grid-cols-[1fr_0.7fr_1.1fr] md:gap-8 md:py-12 lg:grid-cols-[1.3fr_1fr_0.65fr_1fr] lg:py-14 xl:gap-14">
          <div className="border-b border-[var(--color-border)] pb-5 md:col-span-3 md:flex md:items-center md:justify-between md:gap-6 lg:col-span-1 lg:block lg:border-0 lg:pb-0">
            <div>
              <LogoLink href={pathname === "/" ? "#home" : "/"} className="-ml-2 inline-flex items-center font-syne text-2xl font-bold tracking-tight text-[var(--color-text-primary)] md:-mt-3">
                <Image src="/eligent-mark.webp" width={52} height={52} alt="" unoptimized />
                <span>Eligent <span className="text-[var(--color-mint-text)]">AI</span></span>
              </LogoLink>
              <p className="mb-2 mt-1 max-w-sm leading-relaxed md:mb-3 lg:max-w-[18rem]">{f.tagline}</p>
              <p className="flex items-center gap-2 text-[13px]">
                <MapPin size={15} className="shrink-0 text-[var(--color-mint-text)]" aria-hidden />
                {f.location}
              </p>
            </div>
            <div className="mt-4 flex gap-2 md:mt-0 lg:mt-5">
              {socials.map(({ label, href, Icon }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[var(--color-border-hover)] transition-colors hover:border-[var(--color-mint-border)] hover:bg-[var(--color-mint-dim)] hover:text-[var(--color-mint-text)]">
                  <Icon size={17} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <LinkGroup title={t.nav.services} links={[
            { label: f.websites, href: "/development#websites" },
            { label: f.apps, href: "/development#mobile-apps" },
            { label: f.automation, href: "/ai-automation#ai-services" },
            { label: f.marketing, href: "/marketing" },
            { label: f.flagship, href: "/ai-automation#whatsapp-ai", featured: true },
          ]} />
          <LinkGroup title={f.company} links={[
            { label: t.nav.about, href: "/#about" },
            { label: t.nav.work, href: "/work" },
            { label: t.nav.blog, href: "/blog" },
            { label: f.faq, href: "/#faq" },
            { label: t.nav.contact, href: "/#contact" },
          ]} />

          <div className="pt-5 md:pt-0">
            <h2 className={headingStyle}>{t.contact.sectionLabel}</h2>
            <div className="mt-2 flex flex-col items-start md:mt-3">
              <a href="mailto:contact@eligentai.com" className={`flex min-h-10 items-center gap-2.5 md:min-h-9 ${linkStyle}`}>
                <Mail size={16} aria-hidden />contact@eligentai.com
              </a>
              <a href="https://wa.me/918188887958" target="_blank" rel="noopener noreferrer" className={`flex min-h-10 items-center gap-2.5 md:min-h-9 ${linkStyle}`}>
                <FaWhatsapp size={17} aria-hidden />{f.chat}
              </a>
              <p className="flex min-h-9 items-center gap-2.5 text-[13px]">
                <Clock size={16} className="shrink-0" aria-hidden />{f.hours}
              </p>
              <a href="https://calendly.com/shadabkhaantab/30min" target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-mint-border)] bg-[var(--color-mint-dim)] px-4 py-2.5 text-balance text-center font-semibold text-[var(--color-mint-text)] transition-colors hover:border-[var(--color-mint-text)] md:w-auto md:px-3 md:text-[13px] xl:px-4 xl:text-sm">
                {f.call} <ArrowUpRight size={17} className="shrink-0" aria-hidden />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 border-t border-[var(--color-border)] pb-2 pt-4 text-center text-[13px] sm:pb-4 sm:text-left">
          <p className="w-full sm:mr-auto sm:w-auto">© {new Date().getFullYear()} Eligent AI. {f.copyright}</p>
          <Link href="/privacy" className={`py-3 ${linkStyle}`}>{f.privacy}</Link>
          <a href="#top" className={`flex items-center gap-2 py-3 sm:ml-5 ${linkStyle}`}>
            {f.backTop} <ArrowUp size={15} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
