"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Check, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useTheme } from "@/lib/theme-provider";
import { useLanguage } from "@/lib/language-provider";
import { localeLabels, type Locale } from "@/lib/translations";

const locales: Locale[] = ["en", "es", "fr"];
const sections = ["home", "services", "whatsapp-ai", "case-studies", "projects", "process", "about", "faq", "contact"];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState<"mobile" | "language" | null>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const langButton = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  // Native fragment links also scroll when the current URL already has this hash.
  const HomeLink = pathname === "/" ? "a" : Link;
  const homePath = pathname === "/" ? "" : "/";

  const links = [
    { label: t.nav.services, href: "/services", section: "services" },
    { label: t.nav.development, href: "/development" },
    { label: t.nav.marketing, href: "/marketing" },
    { label: t.nav.work, href: "/work", section: "case-studies" },
    { label: "WhatsApp AI", href: homePath + "#whatsapp-ai", section: "whatsapp-ai" },
    { label: t.nav.about, href: homePath + "#about", section: "about" },
    { label: t.nav.blog, href: "/blog" },
    { label: t.nav.contact, href: homePath + "#contact", section: "contact" },
  ];

  useEffect(() => {
    const targets = pathname === "/" ? sections.map(id => document.getElementById(id)).reverse() : [];
    const update = () => {
      setScrolled(window.scrollY > 20);
      setActive(targets.find(el => el && el.getBoundingClientRect().top <= 130)?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        (open === "mobile" ? menuButton : langButton).current?.focus();
        setOpen(null);
      }
    };
    const close = () => setOpen(null);
    const desktop = window.matchMedia("(min-width: 1100px)");
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  const renderLinks = () => links.map(({ label, href, section }) => {
    const current = pathname === href || pathname.startsWith(href + "/");
    const NavLink = href.startsWith("#") ? "a" : Link;
    const highlighted = current || (pathname === "/" && section === active);
    return (
      <NavLink key={href} href={href} onClick={() => setOpen(null)}
        aria-current={current ? "page" : highlighted && href.includes("#") ? "location" : undefined}
        className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:text-[var(--color-mint-text)] min-[1100px]:px-2 min-[1100px]:py-2 min-[1100px]:text-[13px] xl:px-3.5 ${highlighted ? "bg-[var(--color-mint-dim)] text-[var(--color-mint-text)]" : "text-[var(--color-text-secondary)]"}`}>
        {section === "whatsapp-ai" && <FaWhatsapp size={16} className="text-[var(--color-mint-text)]" aria-hidden />}
        {label}
      </NavLink>
    );
  });

  const languages = locales.map(l => (
    <button key={l} type="button" lang={l} aria-pressed={l === locale}
      onClick={() => { setLocale(l); setOpen(null); }}
      className="flex items-center justify-between gap-1 rounded-lg px-3 py-2.5 text-[13px] hover:bg-[var(--color-surface2)] aria-pressed:text-[var(--color-mint-text)]">
      {localeLabels[l]} {l === locale && <Check size={14} />}
    </button>
  ));
  const call = (
    <a href="https://calendly.com/shadabkhaantab/30min" onClick={() => setOpen(null)} target="_blank" rel="noopener noreferrer"
      className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-[13px]">
      {t.nav.bookCall} <ArrowUpRight size={16} aria-hidden />
    </a>
  );
  const control = "flex h-10 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-input-bg)] hover:border-[var(--color-border-hover)]";

  return (
    <header ref={header} className={`fixed inset-x-0 top-0 z-[60] border-b transition-colors ${scrolled || open ? "border-[var(--color-border)] bg-[var(--color-nav-bg)] backdrop-blur-xl" : "border-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <HomeLink href={homePath + "#home"} onClick={() => setOpen(null)} className="-ml-2 flex items-center whitespace-nowrap font-syne text-lg font-bold tracking-tight sm:text-xl">
          <Image src="/eligent-mark.webp" width={50} height={50} alt="" unoptimized priority />
          <span>Eligent <span className="text-[var(--color-mint-text)]">AI</span></span>
        </HomeLink>
        <nav className="hidden min-[1100px]:flex">{renderLinks()}</nav>
        <div className="flex items-center gap-2">
          {pathname === "/" && (
            <a href="https://wa.me/918188887958" target="_blank" rel="noopener noreferrer"
              aria-label="Chat on WhatsApp" onClick={() => setOpen(null)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--color-mint-border)] bg-[var(--color-mint-dim)] text-[var(--color-mint-text)] min-[1100px]:hidden">
              <FaWhatsapp size={20} aria-hidden />
            </a>
          )}
          <button className={control + " w-10"} type="button" onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}>
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <div className="relative hidden min-[1100px]:block">
            <button ref={langButton} type="button" aria-expanded={open === "language"} aria-label={localeLabels[locale]}
              className={control + " gap-1.5 px-3 text-xs font-semibold uppercase"}
              onClick={() => setOpen(open === "language" ? null : "language")}>
              <Globe size={14} /> {locale}
            </button>
            {open === "language" && (
              <div className="absolute right-0 top-full mt-2 grid w-40 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1 shadow-xl">
                {languages}
              </div>
            )}
          </div>
          <div className="hidden min-[1100px]:flex">{call}</div>
          <button ref={menuButton} type="button" className={control + " w-10 min-[1100px]:hidden"}
            onClick={() => setOpen(open === "mobile" ? null : "mobile")} aria-label="Navigation menu" aria-expanded={open === "mobile"}>
            {open === "mobile" ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open === "mobile" && (
        <nav className="grid max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-surface)] px-5 pb-6 pt-3 shadow-2xl min-[1100px]:hidden">
          <HomeLink href={homePath + "#home"} onClick={() => setOpen(null)} className="p-3 text-sm font-medium">{t.nav.home}</HomeLink>
          {renderLinks()}
          <div className="my-3 flex flex-wrap border-t border-[var(--color-border)] pt-3">{languages}</div>
          {call}
        </nav>
      )}
    </header>
  );
}
