"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience Timeline"
          title="Shipped impact across healthcare data & full-stack AI."
          description="Hands-on engineering roles delivering high-throughput ETL pipelines, semantic analytics layers, and multimodal Django/Python backends."
        />

        <div className="relative space-y-6 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#38BDF8]/50 before:via-white/[0.1] before:to-transparent md:before:left-[23px]">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-12 md:pl-16"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-[#38BDF8]/50 bg-[#09090B] shadow-[0_0_14px_rgba(56,189,248,0.45)] md:left-3.5"
              >
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
              </div>

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-col gap-4 border-b border-white/[0.06] pb-5 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.company}</span>
                      {exp.projectLabel ? (
                        <>
                          <span className="text-white/25">·</span>
                          <span className="text-[#818CF8]">{exp.projectLabel}</span>
                        </>
                      ) : null}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA] sm:text-2xl">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#09090B] px-3 py-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#09090B] px-3 py-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#818CF8]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Metric Callouts */}
                <div className="mt-5 grid grid-cols-3 gap-3 sm:max-w-lg">
                  {exp.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/[0.07] bg-[#09090B]/70 px-3 py-2.5"
                    >
                      <div className="font-mono text-base font-semibold text-[#FAFAFA] sm:text-lg">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-[#A1A1AA] sm:text-[11px]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bullet Points */}
                <ul className="mt-5 space-y-2.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
