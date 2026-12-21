import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main lang="en" className="relative bg-hero-glow bg-no-repeat [background-size:100%_640px]">
        <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
          {children}
          <section className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--color-border)] pt-10">
            <h2 className="font-syne text-3xl font-bold tracking-tight sm:text-4xl">Have a project in mind?</h2>
            <Link href="/#contact" className="btn-primary inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm">
              Tell us about it <ArrowRight size={17} />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
