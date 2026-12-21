"use client";

import { useState } from "react";
import { LineChart } from "lucide-react";

const campaigns = [
  {
    goal: "Bookings",
    steps: [
      ["Local search", "Someone searches for “hair salon in Gomti Nagar”. Your Google Business Profile shows your services, hours and booking link."],
      ["Appointment request", "They choose a treatment and request a time on a mobile booking page."],
      ["Confirmation", "Your team confirms the slot and sends a WhatsApp reminder to customers who opt in."],
    ],
    metric: "Appointments booked through Google and the share of customers who attend.",
  },
  {
    goal: "Quote requests",
    steps: [
      ["Google Ads", "An office manager in Hazratganj searches for a commercial cleaning company. Your ad runs in the areas your team covers."],
      ["Quote form", "A dedicated page asks for the office location, floor area and cleaning schedule."],
      ["Sales follow-up", "An AI assistant summarises the request and passes it to the right person to arrange a site visit."],
    ],
    metric: "Ad spend per qualified quote request and the number of site visits booked.",
  },
  {
    goal: "Online sales",
    steps: [
      ["Instagram Reel", "A shopper watches a Lucknow boutique show the fabric and stitching of a chikankari kurta."],
      ["Product page", "A tracked link takes them to the featured kurta with a size guide, delivery dates and a clear way to buy."],
      ["Checkout", "Purchase tracking connects the order to the original video so you can compare it with other posts."],
    ],
    metric: "Completed purchases and revenue attributed to each post.",
  },
];

export default function CampaignExamples() {
  const [selected, setSelected] = useState(0);
  const campaign = campaigns[selected];

  return (
    <section aria-labelledby="examples-title" className="border-y border-[var(--color-border)] py-10 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 id="examples-title" className="font-syne text-3xl font-bold tracking-tight sm:text-4xl">
          Lucknow campaign examples
        </h2>
        <div role="group" aria-label="Campaign goal" className="flex w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1 sm:w-fit">
          {campaigns.map(({ goal }, index) => (
            <button
              key={goal}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className="grow rounded-lg px-1.5 py-3 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)] aria-pressed:bg-[var(--color-mint-dim)] aria-pressed:text-[var(--color-mint-text)] sm:px-5 sm:text-sm"
            >
              {goal}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <ol className="my-8 grid gap-6 md:my-10 md:grid-cols-3 md:gap-9">
          {campaign.steps.map(([title, copy], index) => (
            <li key={title} className="flex gap-4 md:block">
              <div aria-hidden="true" className="mb-4 flex items-start gap-4 md:items-center">
                <span className="font-syne text-lg font-bold text-[var(--color-purple)]">0{index + 1}</span>
                <span className="hidden h-px flex-1 bg-[var(--color-border-hover)] md:block" />
              </div>
              <div>
                <h3 className="font-syne text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[var(--color-text-secondary)]">{copy}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="flex items-start gap-3 rounded-xl bg-[var(--color-blue-dim)] px-5 py-4 text-sm leading-6 sm:items-center sm:text-[15px]">
          <LineChart size={21} className="mt-0.5 shrink-0 text-[var(--color-blue)] sm:mt-0" aria-hidden="true" />
          <span><strong className="mr-2 font-semibold text-[var(--color-blue)]">What we measure</strong> {campaign.metric}</span>
        </p>
      </div>
    </section>
  );
}
