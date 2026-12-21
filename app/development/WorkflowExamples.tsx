"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, MessagesSquare, UserRoundCheck, Workflow } from "lucide-react";

const examples = [
  {
    label: "Clinic",
    source: "Clinic website",
    message: "Can I see a dentist after 5 tomorrow?",
    agent: "Checks the clinic calendar and offers two evening slots. The patient picks 5:30 pm.",
    automation: "Sends the request to reception with the chosen time and contact details.",
    team: "Reception confirms the appointment, triggering a reminder for the patient.",
  },
  {
    label: "Online store",
    source: "Shopping app",
    message: "The shoes are too small. Can I exchange them for a size 9?",
    agent: "Finds the signed-in customer’s order, checks the exchange policy and looks up stock.",
    automation: "Creates an exchange request with the order number and requested size.",
    team: "Staff approve the exchange before the app sends return instructions.",
  },
  {
    label: "Field service",
    source: "Technician app",
    message: "The pump needs a new seal. I’ll need to come back Friday.",
    agent: "Turns the technician’s note into a parts request and a proposed return visit.",
    automation: "Attaches both to the current job and checks Friday’s schedule.",
    team: "The dispatcher confirms the part and visit time before the customer is notified.",
  },
];

export default function WorkflowExamples() {
  const [selected, setSelected] = useState(examples[0]);

  return (
    <section id="ai-automation" aria-labelledby="automation-heading" className="grid items-center gap-7 border-y border-[var(--color-border)] py-10 sm:py-14 md:grid-cols-[2fr_3fr] lg:gap-20">
      <div>
        <h2 id="automation-heading" className="font-syne text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          AI agents <br className="hidden md:block" />&amp; automation
        </h2>
        <p className="mt-4 max-w-xl leading-7 text-[var(--color-text-secondary)]">
          An AI agent can read a request and find answers in your systems. Automation takes care of the next steps. You decide when a person needs to approve an action.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          <Link className="home-link" href="/?service=ai-agents#project-enquiry">Build an AI agent <ArrowUpRight size={16} aria-hidden /></Link>
          <Link className="home-link" href="/?service=workflows#project-enquiry">Automate a workflow <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </div>

      <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-secondary)]">Example workflows</p>
        <div role="group" aria-label="Choose an example workflow" className="flex flex-wrap gap-1 rounded-xl bg-[var(--color-surface2)] p-1">
          {examples.map((example) => (
            <button type="button" key={example.label} aria-pressed={selected === example}
              onClick={() => setSelected(example)}
              className="grow whitespace-nowrap rounded-lg px-1.5 py-2.5 text-xs font-semibold transition-colors hover:text-[var(--color-mint-text)] aria-pressed:bg-[var(--color-mint-dim)] aria-pressed:text-[var(--color-mint-text)] sm:text-sm">
              {example.label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="my-5 rounded-2xl rounded-bl-sm bg-[var(--color-blue-dim)] p-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-[var(--color-blue)]">
              <MessagesSquare size={16} aria-hidden /> {selected.source}
            </p>
            <p className="mt-1.5 font-medium leading-6">“{selected.message}”</p>
          </div>
          <ol className="space-y-4">
            {[
              { Icon: Bot, label: "AI agent", text: selected.agent },
              { Icon: Workflow, label: "Automation", text: selected.automation },
              { Icon: UserRoundCheck, label: "Your team", text: selected.team },
            ].map(({ Icon, label, text }) => (
              <li key={label} className="relative flex gap-3 after:absolute after:-bottom-4 after:left-4 after:top-8 after:border-l after:border-[var(--color-mint-border)] last:after:hidden">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--color-mint-dim)] text-[var(--color-mint-text)]">
                  <Icon size={17} aria-hidden />
                </span>
                <div className="text-sm leading-6">
                  <h3 className="font-semibold">{label}</h3>
                  <p className="text-[var(--color-text-secondary)]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
