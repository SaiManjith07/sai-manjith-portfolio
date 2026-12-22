"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Github, Play } from "lucide-react";
import { projects, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface CaseStudiesSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onDemoClick: (project: ProjectItem) => void;
}

export function CaseStudiesSection({
  onSelectProject,
  onDemoClick,
}: CaseStudiesSectionProps) {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Case Studies"
          title="Production AI systems with measurable impact."
          description="Explore how I architect multi-agent pipelines, RAG engines, and multimodal retrieval systems—from initial problem framing to auditable deployment."
        />

        {/* 6-column Bento: Top 2 featured wide, bottom 3 balanced */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => {
            const isFeatured = index < 2;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "flex",
                  isFeatured ? "lg:col-span-3" : "lg:col-span-2",
                  index === 4 && "md:col-span-2 lg:col-span-2"
                )}
              >
                <SpotlightCard className="flex h-full w-full flex-col">
                  {/* Cover Image */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open ${project.shortTitle} case study`}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-[#09090B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes={
                        isFeatured
                          ? "(max-width: 1024px) 100vw, 560px"
                          : "(max-width: 1024px) 100vw, 370px"
                      }
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-[#09090B]/25"
                    />
                    {/* Top Left Badge */}
                    <span className="absolute left-3 top-3 rounded-full border border-white/[0.14] bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-[#FAFAFA] backdrop-blur-md">
                      {project.date}
                    </span>
                    {/* Top Right Impact Metric */}
                    <span className="absolute right-3 top-3 rounded-full border border-[#38BDF8]/30 bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-[#38BDF8] backdrop-blur-md">
                      {project.impactMetric}
                    </span>
                  </button>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#818CF8]">
                      {project.badge}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#FAFAFA] sm:text-[1.1875rem]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.tagline}
                    </p>

                    {/* Highlight Bullet */}
                    <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#09090B]/60 px-3 py-2 text-xs text-[#FAFAFA]/85">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
                        Impact:{" "}
                      </span>
                      {project.impactHighlight}
                    </div>

                    {/* Stack Pills */}
                    <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, isFeatured ? 6 : 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                      {!isFeatured && project.stack.length > 4 ? (
                        <span className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]/80">
                          +{project.stack.length - 4}
                        </span>
                      ) : null}
                    </div>

                    {/* Card Actions */}
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/[0.06] pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-white/[0.07] px-3 text-xs font-medium text-[#FAFAFA] transition-all hover:bg-[#38BDF8] hover:text-[#09090B]"
                      >
                        <Eye className="h-3.5 w-3.5 shrink-0" />
                        <span>View Case Study</span>
                      </button>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.shortTitle} GitHub repository`}
                          title="GitHub Repository"
                          className={cn(
                            "inline-flex h-9 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-white/[0.08] bg-transparent text-xs text-[#A1A1AA] transition-colors hover:border-white/[0.18] hover:text-[#FAFAFA]",
                            isFeatured ? "px-2.5" : "w-9 px-0"
                          )}
                        >
                          <Github className="h-3.5 w-3.5 shrink-0" />
                          {isFeatured ? <span>GitHub</span> : null}
                        </a>
                        <button
                          type="button"
                          onClick={() => onDemoClick(project)}
                          aria-label={`${project.shortTitle} live demo preview`}
                          title="Live Demo Preview"
                          className={cn(
                            "inline-flex h-9 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-white/[0.08] bg-transparent text-xs text-[#A1A1AA] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]",
                            isFeatured ? "px-2.5" : "px-2"
                          )}
                        >
                          <Play className="h-3 w-3 shrink-0" />
                          {isFeatured ? <span>Demo</span> : null}
                          <ArrowUpRight className="h-3 w-3 shrink-0" />
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
