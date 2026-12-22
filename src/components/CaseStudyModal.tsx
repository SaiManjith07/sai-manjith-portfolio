"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Play,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDemoClick: (project: ProjectItem) => void;
}

export function CaseStudyModal({ project, onClose, onDemoClick }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#111114] shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
          >
            {/* Top Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px top-edge-sheen"
            />

            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#09090B]/80 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  <span>{project.date}</span>
                  <span className="text-white/25">·</span>
                  <span className="text-[#A1A1AA]">{project.badge}</span>
                </div>
                <h3
                  id={`modal-title-${project.id}`}
                  className="mt-1 truncate font-display text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA] sm:text-xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#111114] text-[#A1A1AA] transition-colors hover:border-white/[0.2] hover:text-[#FAFAFA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              {/* Hero Visual */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09090B]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 840px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 sm:bottom-4 sm:left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#09090B]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#38BDF8] backdrop-blur-md">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {project.impactHighlight}
                  </span>
                </div>
              </div>

              {/* Pipeline Node-Flow Architecture Diagram */}
              <div className="mt-7 rounded-2xl border border-white/[0.08] bg-[#09090B]/75 p-5">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#38BDF8]">
                    <Cpu className="h-3.5 w-3.5" />
                    Pipeline Architecture Flow
                  </span>
                  <span className="font-mono text-[10px] text-[#A1A1AA]">
                    4-Stage Execution Graph
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-4 md:gap-2">
                  {project.caseStudy.pipeline.map((node, idx) => (
                    <div key={node.step} className="relative flex items-stretch">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + idx * 0.07, duration: 0.35 }}
                        className="relative flex w-full flex-col rounded-xl border border-white/[0.1] bg-[#111114] p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-semibold text-[#38BDF8]">
                            {node.step}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
                        </div>
                        <div className="mt-2 font-display text-sm font-semibold text-[#FAFAFA]">
                          {node.label}
                        </div>
                        <div className="mt-1 text-[11px] leading-snug text-[#A1A1AA]">
                          {node.detail}
                        </div>
                        {idx < project.caseStudy.pipeline.length - 1 ? (
                          <div
                            aria-hidden="true"
                            className="animate-flow-line pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-[2px] w-3 -translate-y-1/2 rounded-full md:block"
                          />
                        ) : null}
                      </motion.div>
                      {idx < project.caseStudy.pipeline.length - 1 ? (
                        <ArrowRight
                          aria-hidden="true"
                          className="my-auto ml-1 hidden h-3.5 w-3.5 shrink-0 text-[#38BDF8]/70"
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              {/* Problem → Architecture → Measurable Impact */}
              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.08] bg-[#09090B]/55 p-5">
                  <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#818CF8]">
                    <Target className="h-3.5 w-3.5" />
                    The Problem
                  </div>
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#09090B]/55 p-5">
                  <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#38BDF8]">
                    <Cpu className="h-3.5 w-3.5" />
                    System Architecture
                  </div>
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    {project.caseStudy.architecture}
                  </p>
                </div>
              </div>

              {/* Measurable Impact */}
              <div className="mt-5 rounded-2xl border border-[#10B981]/20 bg-[#10B981]/[0.04] p-5">
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#10B981]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Measurable Impact &amp; Highlights
                </div>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.caseStudy.impact.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#FAFAFA]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <div className="mb-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Technology Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#FAFAFA]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#09090B]/85 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#111114] px-4 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8] sm:text-sm"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onDemoClick(project)}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/[0.2] hover:text-[#FAFAFA] sm:text-sm"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </button>
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-4 text-xs font-semibold text-[#09090B] transition-all hover:brightness-110 sm:text-sm"
              >
                <span>Build Something Similar</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
