"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Trophy } from "lucide-react";
import { certifications, competitions, education } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials & Recognition"
          title="Certifications, hackathon wins & academic foundation."
          description="Grounded in formal machine learning, deep learning, and agentic AI credentials alongside competitive national hackathons."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="h-full p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#FAFAFA]">
                    Certifications
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    Verified Specializations
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="rounded-xl border border-white/[0.07] bg-[#09090B]/65 p-3.5"
                  >
                    <div className="text-sm font-medium leading-snug text-[#FAFAFA]">
                      {cert.title}
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] text-[#A1A1AA]">
                      <span className="text-[#38BDF8]">{cert.issuer}</span> ·{" "}
                      {cert.platform}
                    </div>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>

          {/* Competitions & Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="h-full p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#10B981]">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#FAFAFA]">
                    Competitions
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    Hackathons &amp; Awards
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {competitions.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-xl border border-white/[0.07] bg-[#09090B]/65 p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-medium leading-snug text-[#FAFAFA]">
                        {item.title}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium",
                          item.isHighlight
                            ? "border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]"
                            : "border-white/[0.1] bg-white/[0.04] text-[#A1A1AA]"
                        )}
                      >
                        {item.achievement}
                      </span>
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] text-[#A1A1AA]">
                      {item.venue} · {item.date}
                    </div>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="h-full p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#818CF8]/25 bg-[#818CF8]/10 text-[#818CF8]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#FAFAFA]">
                    Education
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    Computer Science
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {education.map((edu) => (
                  <li
                    key={edu.degree}
                    className="rounded-xl border border-white/[0.07] bg-[#09090B]/65 p-4"
                  >
                    <div className="font-mono text-[11px] text-[#818CF8]">
                      {edu.period}
                    </div>
                    <div className="mt-1 text-sm font-semibold leading-snug text-[#FAFAFA]">
                      {edu.degree}
                    </div>
                    <div className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {edu.institution}
                    </div>
                    <div className="mt-2.5 inline-flex rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#FAFAFA]">
                      {edu.score}
                    </div>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
