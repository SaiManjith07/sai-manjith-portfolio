"use client";

import { motion } from "framer-motion";
import { ArrowRight, GitBranch, Sparkles } from "lucide-react";
import { currentlyBuilding } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

export function CurrentlyBuildingSection() {
  return (
    <section
      id="currently-building"
      className="scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard className="relative p-6 sm:p-8 lg:p-10">
            {/* Subtle gradient wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,rgba(129,140,248,0.08)_45%,transparent_72%)] blur-2xl"
            />

            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#818CF8]">
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>{currentlyBuilding.eyebrow}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-3xl">
                  {currentlyBuilding.title}
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                  {currentlyBuilding.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {currentlyBuilding.exploring.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.08] bg-[#09090B]/80 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Abstract Orchestration Diagram */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/[0.08] bg-[#09090B]/80 p-5">
                  <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                      <Sparkles className="h-3 w-3" />
                      Core Primitives
                    </span>
                    <span className="text-[#10B981]">Active R&amp;D</span>
                  </div>

                  <div className="space-y-2.5">
                    {currentlyBuilding.pillars.map((pillar, index) => (
                      <div key={pillar} className="flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 font-mono text-[10px] font-semibold text-[#38BDF8]">
                          0{index + 1}
                        </span>
                        <div className="flex flex-1 items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] px-3.5 py-2.5 text-xs font-medium text-[#FAFAFA]">
                          <span>{pillar}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#818CF8]/70" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
