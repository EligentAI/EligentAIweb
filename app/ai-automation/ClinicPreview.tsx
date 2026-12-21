"use client";

import { useState } from "react";
import { CalendarClock, CheckCheck, PhoneCall, RotateCcw, UserRoundCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const replies = [
  ...["9:30 am", "11 am"].map((time) => ({
    label: time,
    request: `${time}, please.`,
    response: `I’ve sent your ${time} request to reception. The team will confirm it here.`,
    task: `Review the ${time} appointment request.`,
    Icon: CalendarClock,
  })),
  {
    label: "Call me",
    request: "Could someone call me instead?",
    response: "I’ve asked reception to call you when the clinic opens.",
    task: "Call the patient to arrange a suitable time.",
    Icon: PhoneCall,
  },
];

function Message({ children, patient = false }: { children: string; patient?: boolean }) {
  return (
    <div className={`w-fit max-w-[91%] rounded-2xl px-3.5 py-2.5 text-sm leading-[1.45] sm:max-w-[85%] sm:text-[15px] ${patient ? "ml-auto rounded-tr-sm bg-[#005c4b]" : "rounded-tl-sm bg-[#202e36]"}`}>
      {children}
      <span aria-hidden className="ml-2 inline-flex items-center gap-1 align-bottom text-[10px] text-white/70">
        9:02 pm {patient && <CheckCheck size={14} className="text-sky-300" />}
      </span>
    </div>
  );
}

export default function ClinicPreview() {
  const [reply, setReply] = useState<typeof replies[number] | null>(null);
  const Icon = reply?.Icon ?? UserRoundCheck;

  return (
    <section aria-label="Interactive clinic example" className="mx-auto w-full max-w-lg overflow-hidden rounded-[28px] border border-[#3e716a]/60 bg-[#0b141a] text-[#f1f7f7] shadow-[0_18px_80px_-26px_rgba(16,185,129,0.3)]">
      <div className="flex items-center gap-3 bg-[#1c2a31] px-4 py-4 sm:px-6">
        <span className="rounded-full bg-[#128c68] p-2.5"><FaWhatsapp size={23} aria-hidden /></span>
        <div>
          <h2 className="font-semibold">City Care Clinic</h2>
          <p className="text-xs text-[#a1dec9]">Interactive preview</p>
        </div>
        <button type="button" className="ml-auto inline-flex items-center gap-1.5 rounded-lg p-2 text-xs text-white/80 enabled:hover:bg-white/10 disabled:opacity-40"
          disabled={!reply} onClick={() => setReply(null)} aria-label="Restart clinic preview">
          <RotateCcw size={16} aria-hidden /><span className="hidden sm:inline">Restart</span>
        </button>
      </div>
      <div className="space-y-3 bg-[radial-gradient(#92cdc514_1px,transparent_1px)] p-4 [background-size:16px_16px] sm:p-6">
        <Message patient>Hi, can I see Dr Mehra tomorrow morning?</Message>
        <Message>Dr Mehra has openings at 9:30 am and 11 am. Which works for you?</Message>
        <div className="pt-1">
          <p className="mb-2 text-xs text-[#b6c9ce]">Choose a patient reply</p>
          <div role="group" aria-label="Patient replies" className="flex flex-wrap gap-2">
            {replies.map((choice) => (
              <button key={choice.label} type="button" aria-pressed={reply === choice} onClick={() => setReply(choice)}
                className="min-h-11 grow rounded-xl border border-[#386f63] bg-[#0d2c29] px-2 text-sm font-semibold text-[#8bf0c5] transition-colors hover:border-[#65e0af] aria-pressed:bg-[#8bf0c5] aria-pressed:text-[#083329]">
                {choice.label}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true" className="space-y-3">
          {reply && (
            <>
              <Message patient>{reply.request}</Message>
              <Message>{reply.response}</Message>
            </>
          )}
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#14232a] p-3.5">
            <Icon size={21} aria-hidden className="shrink-0 text-[#8bf0c5]" />
            <div className="text-[13px] leading-5">
              <p className="font-semibold text-[#8bf0c5]">At reception</p>
              <p>{reply?.task ?? "Choose a reply to see what staff receive."}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
