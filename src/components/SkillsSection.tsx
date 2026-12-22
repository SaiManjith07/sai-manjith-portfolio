"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleCategories =
    activeId === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeId);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Matrix"
          title="Full-spectrum AI, data & backend stack."
          description="Filter by domain to inspect the orchestration frameworks, multimodal models, data tools, and production infrastructure I work with daily."
        />

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {[
            { id: "all", label: "All Domains" },
            ...skillCategories.map((c) => ({ id: c.id, label: c.label })),
          ].map((tab) => {
            const isActive = activeId === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "relative rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-[13px]",
                  isActive
                    ? "border-[#38BDF8]/45 text-[#FAFAFA]"
                    : "border-white/[0.08] bg-[#111114] text-[#A1A1AA] hover:border-white/[0.16] hover:text-[#FAFAFA]"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-xl bg-gradient-to-r from-[#38BDF8]/18 to-[#818CF8]/18"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  activeId !== "all" && "md:col-span-2 lg:col-span-3"
                )}
              >
                <SpotlightCard className="h-full p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                        {category.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        {category.summary}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-white/[0.08] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                      {category.skills.length}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-[#09090B]/75 px-2.5 py-1.5 font-mono text-[11px] text-[#FAFAFA]/85 transition-colors hover:border-[#38BDF8]/35 hover:text-[#38BDF8]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
