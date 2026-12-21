"use client";

import { useState, type ReactNode } from "react";

const filters = ["All work", "Client projects", "AI demos"] as const;

export default function WorkGallery({ clients, demos }: { clients: ReactNode; demos: ReactNode }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");

  return (
    <>
      <header className="mb-9 flex flex-wrap items-center justify-between gap-6 pt-28 sm:mb-12 sm:pt-36">
        <h1 className="font-syne text-5xl font-bold tracking-[-0.055em] sm:text-7xl">
          Our work<span className="text-[var(--color-mint)]">.</span>
        </h1>
        <div role="group" aria-label="Filter work" className="flex flex-wrap gap-1 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1">
          {filters.map((label) => (
            <button
              key={label}
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
              className="rounded-xl px-3 py-2.5 text-xs font-semibold text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface2)] aria-pressed:bg-[var(--color-mint-dim)] aria-pressed:text-[var(--color-mint-text)] sm:px-5 sm:text-sm"
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      {filter !== "AI demos" && clients}
      {filter !== "Client projects" && (
        <div className={filter === "All work" ? "mt-14 border-t border-[var(--color-border)] pt-12" : ""}>
          <h2 id="ai-demos" className="mb-7 scroll-mt-24 font-syne text-3xl font-bold tracking-tight sm:text-4xl">Live AI demos</h2>
          {demos}
        </div>
      )}
    </>
  );
}
