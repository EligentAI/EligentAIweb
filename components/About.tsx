"use client";

import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import { useLanguage } from "@/lib/language-provider";

export default function About() {
  const { t } = useLanguage();
  const founder = t.about;
  return (
    <section id="about" className="home-section">
      <div className="mx-auto grid max-w-4xl items-center gap-7 sm:grid-cols-[32%_1fr] sm:gap-12">
        <Image src="/shadab-khan.jpg" alt={founder.founderName} width={320} height={320} className="aspect-square w-36 rounded-3xl object-cover object-top sm:w-full" />
        <div>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--color-mint-text)]">{founder.title}</h2>
          <h3 className="font-syne text-4xl font-bold tracking-tight">{founder.founderName}</h3>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{founder.founderRole}</p>
          <p className="my-5 leading-7">{founder.founderBio}</p>
          <a href="https://www.linkedin.com/in/shadabkhanai" target="_blank" rel="noopener noreferrer" className="home-link">
            <FaLinkedin size={17} aria-hidden />{founder.founderCta}
          </a>
        </div>
      </div>
    </section>
  );
}
