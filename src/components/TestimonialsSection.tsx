"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Client Perspectives"
            title="Trusted for architecture clarity & delivery speed."
            description="Sample founder and engineering-lead feedback highlighting production reliability and communication."
            className="mb-8 md:mb-10"
          />
          <span className="mb-8 inline-flex w-fit items-center rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA] md:mb-12">
            Placeholder Preview Data
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-5 w-5 text-[#38BDF8]/70" />
                    <span className="rounded-full border border-white/[0.08] bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                      {item.engagement}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#FAFAFA]/90">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/25 bg-gradient-to-br from-[#38BDF8]/15 to-[#818CF8]/15 font-mono text-xs font-semibold text-[#38BDF8]">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-semibold text-[#FAFAFA]">
                      {item.author}
                    </div>
                    <div className="truncate text-xs text-[#A1A1AA]">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
