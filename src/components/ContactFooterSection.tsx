"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  inquiryBudgetRanges,
  inquiryProjectTypes,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface ContactFooterSectionProps {
  onNotify: (message: string) => void;
}

export function ContactFooterSection({ onNotify }: ContactFooterSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState<string>(inquiryProjectTypes[0]);
  const [budget, setBudget] = useState<string>(inquiryBudgetRanges[1]);
  const [brief, setBrief] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  function handleCopyEmail() {
    navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
    setCopiedEmail(true);
    onNotify(`Copied ${siteConfig.email} to clipboard`);
    setTimeout(() => setCopiedEmail(false), 2000);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      onNotify("Please complete your name, email, and project brief.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      onNotify("Inquiry received! (Simulated demo submission)");
    }, 950);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setCompany("");
    setBrief("");
    setProjectType(inquiryProjectTypes[0]);
    setBudget(inquiryBudgetRanges[1]);
    setSubmitted(false);
  }

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.06] bg-[#09090B] pt-20 pb-12 sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Start a Project"
              title="Ready to ship your next AI system?"
              description="Available for freelance builds, consulting engagements, and contract engineering roles worldwide."
              className="mb-8"
            />

            <div className="space-y-3">
              {/* Email Row with one-click Copy */}
              <div className="bento-surface flex items-center justify-between gap-3 rounded-2xl p-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-[#FAFAFA] transition-colors hover:text-[#38BDF8]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      Email
                    </div>
                    <div className="truncate font-medium">{siteConfig.email}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#09090B] px-3 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#38BDF8]/40 hover:text-[#FAFAFA]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      <span className="text-[#10B981]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={siteConfig.phoneHref}
                className="bento-surface flex items-center gap-3 rounded-2xl p-4 transition-colors hover:border-white/[0.18]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#818CF8]/25 bg-[#818CF8]/10 text-[#818CF8]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    Phone / WhatsApp
                  </div>
                  <div className="font-medium text-[#FAFAFA]">{siteConfig.phone}</div>
                </div>
              </a>

              {/* Location */}
              <div className="bento-surface flex items-center gap-3 rounded-2xl p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#10B981]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[#FAFAFA]">
                    {siteConfig.location}
                  </div>
                  <div className="text-xs text-[#A1A1AA]">{siteConfig.locationNote}</div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.1] bg-[#111114] px-4 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.1] bg-[#111114] px-4 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#FAFAFA]">
                    Project Brief Sent
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                    Thanks, <span className="text-[#FAFAFA]">{name}</span>. Your{" "}
                    <span className="text-[#38BDF8]">{projectType}</span> inquiry ({budget})
                    has been recorded in this simulated demo. For real inquiries, please email{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-[#38BDF8] underline underline-offset-2"
                    >
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#09090B] px-5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#38BDF8]/40"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#FAFAFA]">
                        Project Inquiry Brief
                      </h3>
                      <p className="text-xs text-[#A1A1AA]">
                        Simulated client form · Zero backend required
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/25 bg-[#10B981]/[0.08] px-2.5 py-1 font-mono text-[10px] text-[#10B981]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      24h reply
                    </span>
                  </div>

                  {/* Name & Email */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label htmlFor="inquiry-name" className="block">
                      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                        Your Name *
                      </span>
                      <input
                        id="inquiry-name"
                        name="name"
                        autoComplete="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#38BDF8]/60"
                      />
                    </label>

                    <label htmlFor="inquiry-email" className="block">
                      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                        Work Email *
                      </span>
                      <input
                        id="inquiry-email"
                        name="email"
                        autoComplete="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#38BDF8]/60"
                      />
                    </label>
                  </div>

                  {/* Company */}
                  <label htmlFor="inquiry-company" className="block">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      Company / Startup
                    </span>
                    <input
                      id="inquiry-company"
                      name="company"
                      autoComplete="organization"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme AI Labs (Optional)"
                      className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#38BDF8]/60"
                    />
                  </label>

                  {/* Project Type Selector */}
                  <div>
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      Project Type
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {inquiryProjectTypes.map((type) => {
                        const active = projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={cn(
                              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-all",
                              active
                                ? "border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#FAFAFA]"
                                : "border-white/[0.08] bg-[#09090B] text-[#A1A1AA] hover:border-white/[0.18] hover:text-[#FAFAFA]"
                            )}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Range Selector */}
                  <div>
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      Estimated Budget Range (Sample Tiers)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {inquiryBudgetRanges.map((tier) => {
                        const active = budget === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setBudget(tier)}
                            className={cn(
                              "whitespace-nowrap rounded-lg border px-3 py-2 font-mono text-[11px] font-medium transition-all",
                              active
                                ? "border-[#818CF8]/50 bg-[#818CF8]/15 text-[#FAFAFA]"
                                : "border-white/[0.08] bg-[#09090B] text-[#A1A1AA] hover:border-white/[0.18] hover:text-[#FAFAFA]"
                            )}
                          >
                            {tier}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Brief */}
                  <label htmlFor="inquiry-brief" className="block">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      Project Brief *
                    </span>
                    <textarea
                      id="inquiry-brief"
                      name="brief"
                      required
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Tell me about your goal, target workflow, data sources, and desired timeline…"
                      className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#09090B] px-3.5 py-3 text-sm leading-relaxed text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#38BDF8]/60"
                    />
                  </label>

                  {/* Submit Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] transition-colors hover:text-[#38BDF8]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Prefer email? Copy {siteConfig.email}</span>
                    </button>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-6 text-sm font-semibold text-[#09090B] shadow-[0_0_24px_rgba(56,189,248,0.25)] transition-all hover:brightness-110 disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Project Brief</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#A1A1AA] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.1] bg-[#111114] font-mono text-[10px] font-semibold text-[#38BDF8]">
              {siteConfig.monogram}
            </span>
            <span>
              © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js, Tailwind &amp;
              Framer Motion.
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <a href="#top" className="transition-colors hover:text-[#FAFAFA]">
              Back to top ↑
            </a>
            <span className="text-white/20">·</span>
            <span className="text-[#10B981]">{siteConfig.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
