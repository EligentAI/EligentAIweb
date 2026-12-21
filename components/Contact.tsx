"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2, Clock, Calendar } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/lib/language-provider";
import { serviceGroups } from "@/lib/services";

const CALENDLY_URL = "https://calendly.com/shadabkhaantab/30min";
const WEB3FORMS_KEY = "ea1957d7-34f0-4f27-8052-3b7f1d637fe9";

type Status = "idle" | "loading" | "success" | "error";

const services = serviceGroups.flatMap((group) => group.services);
const projectTypes = [
  "Not sure yet",
  "WhatsApp AI Receptionist",
  "Multi-Agent System",
  "Custom App with AI",
  ...services.map((service) => service.projectType),
];

const budgetOptions = [
  "Not sure yet",
  "Under $500 (pilot / quick build)",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000+",
];

const inputStyle: React.CSSProperties = {
  background: "var(--color-input-bg)",
  border: "1px solid var(--color-input-border)",
  color: "var(--color-text-primary)",
  width: "100%",
  borderRadius: "0.75rem",
  padding: "0.75rem 1rem",
  fontSize: "16px",
  transition: "border-color 0.2s",
};

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "Not sure yet",
    budget: "Not sure yet",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("service");
    const service = services.find((item) => item.id === id);
    if (service) {
      setForm((prev) => ({ ...prev, projectType: service.projectType }));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          project_type: form.projectType,
          budget: form.budget,
          message: form.message,
          subject: `New project inquiry from ${form.name} — ${form.projectType}`,
        }),
      });
      const data = await res.json();
      if (data.success) { setStatus("success"); } else { setStatus("error"); }
    } catch { setStatus("error"); }
  };

  return (
    <section id="contact" className="home-section">
      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-mint-text)]">{t.contact.sectionLabel}</p>
          <h2 className="font-syne font-bold text-4xl sm:text-5xl leading-[1.1] tracking-[-0.045em] mb-5" style={{ color: "var(--color-text-primary)" }}>
            {t.contact.title1}
            <br />
            <span className="hero-headline-gradient">
              {t.contact.title2}
            </span>
          </h2>

          <p className="text-[16px] leading-relaxed mb-8" style={{ color: "var(--color-text-secondary)" }}>{t.contact.sub}</p>

          <div className="my-7 flex flex-wrap gap-3 text-sm">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex items-center gap-2 rounded-xl px-4 py-3">
              <Calendar size={16} aria-hidden />{t.nav.bookCall}
            </a>
            <a href="https://wa.me/918188887958" target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex items-center gap-2 rounded-xl px-4 py-3">
              <FaWhatsapp size={17} aria-hidden className="text-[var(--color-mint-text)]" />WhatsApp
            </a>
          </div>
          <ol className="grid gap-4">
            {t.contact.steps.map((step: string, index: number) => (
              <li key={step} className="flex items-start gap-4 text-sm leading-6 text-[var(--color-text-secondary)]">
                <span className="font-syne font-bold text-[var(--color-mint-text)]">0{index + 1}</span>{step}
              </li>
            ))}
          </ol>
        </div>
        <div id="project-enquiry" className="min-w-0 scroll-mt-24">
          <div className="glass-card rounded-3xl p-5 sm:p-8">

            {status === "success" ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(22,163,74,0.10)", border: "1px solid rgba(22,163,74,0.25)" }}>
                  <CheckCircle size={28} style={{ color: "var(--color-mint)" }} />
                </div>
                <h3 className="font-syne font-semibold text-[20px]" style={{ color: "var(--color-text-primary)" }}>{t.contact.successTitle}</h3>
                <p className="text-[14px] max-w-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{t.contact.successSub}</p>
                <div className="px-4 py-2 rounded-xl text-[12px] font-medium" style={{ background: "rgba(22,163,74,0.10)", border: "1px solid rgba(22,163,74,0.22)", color: "var(--color-mint)" }}>
                  {t.contact.response}
                </div>
                <button onClick={() => { setStatus("idle"); setForm({ name: "", email: "", projectType: "Not sure yet", budget: "Not sure yet", message: "" }); }} className="mt-2 text-[13px] transition-colors underline underline-offset-2" style={{ color: "var(--color-mint)" }}>
                  {t.contact.sendAnother}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                <h3 className="font-syne text-xl font-bold">{t.contact.formTitle}</h3>
                <div>
                  <label htmlFor="name" className="block text-[12px] font-medium mb-2 tracking-wide" style={{ color: "var(--color-text-secondary)" }}>{t.contact.nameLabel}</label>
                  <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder={t.contact.namePlaceholder} style={inputStyle} className="input-field" />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-[12px] font-medium mb-2 tracking-wide" style={{ color: "var(--color-text-secondary)" }}>{t.contact.emailLabel}</label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder={t.contact.emailPlaceholder} style={inputStyle} className="input-field" />
                </div>

                {/* Project Type + Budget side by side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="projectType" className="block text-[12px] font-medium mb-2 tracking-wide" style={{ color: "var(--color-text-secondary)" }}>
                      {t.contact.projectType}
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      style={inputStyle}
                      className="input-field"
                    >
                      {projectTypes.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-[12px] font-medium mb-2 tracking-wide" style={{ color: "var(--color-text-secondary)" }}>
                      {t.contact.budget}
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      style={inputStyle}
                      className="input-field"
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-[12px] font-medium mb-2 tracking-wide" style={{ color: "var(--color-text-secondary)" }}>{t.contact.messageLabel}</label>
                  <textarea id="message" name="message" required rows={4} value={form.message} onChange={handleChange} placeholder={t.contact.messagePlaceholder} style={{ ...inputStyle, resize: "none" }} className="input-field" />
                </div>

                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[12px] font-medium" style={{ background: "rgba(22,163,74,0.08)", border: "1px solid rgba(22,163,74,0.20)", color: "var(--color-mint)" }}>
                  <Clock size={13} />
                  {t.contact.response}
                </div>

                {status === "error" && (
                  <p className="text-[13px] text-red-400 text-center">Something went wrong. Please try again.</p>
                )}

                <button type="submit" disabled={status === "loading"} className="btn-primary w-full flex items-center justify-center gap-2.5 py-3.5 text-[14px] font-syne font-semibold rounded-xl disabled:opacity-70">
                  {status === "loading"
                    ? <><Loader2 size={16} className="animate-spin" />{t.contact.sending}</>
                    : <>{t.contact.submitBtn}<Send size={16} /></>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
