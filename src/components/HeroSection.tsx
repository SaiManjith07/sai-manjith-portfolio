"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Cpu,
  Download,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { heroFloatingBadges, heroMetrics } from "@/data/portfolio";

const badgeIcons = [Cpu, Layers, Sparkles] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Dot-grid + Radial Spotlight Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.42] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,rgba(129,140,248,0.09)_35%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-120px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            {/* Availability Status Pill */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#10B981]/25 bg-[#10B981]/[0.08] px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-[#FAFAFA] sm:text-xs">
                {siteConfig.availabilityStatus}
              </span>
            </motion.div>

            {/* Name & Role Tag */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.05}
              className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA] sm:text-[13px]"
            >
              {siteConfig.name} · <span className="text-[#38BDF8]">{siteConfig.role}</span>
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#FAFAFA] sm:text-5xl lg:text-[3.65rem]"
            >
              Building Production{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#818CF8] bg-clip-text text-transparent">
                Agentic AI
              </span>{" "}
              &amp; Multimodal Systems
            </motion.h1>

            {/* Positioning Bio */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mt-6 max-w-2xl text-base leading-[1.7] text-[#A1A1AA] sm:text-[1.0625rem]"
            >
              {siteConfig.bio}
            </motion.p>

            {/* Location Line */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]/90 sm:text-[13px]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>
                {siteConfig.location} — {siteConfig.locationNote}
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-5 text-sm font-semibold text-[#09090B] shadow-[0_0_28px_rgba(56,189,248,0.28)] transition-all hover:brightness-110 hover:shadow-[0_0_36px_rgba(56,189,248,0.42)]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#work"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#111114] px-5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#38BDF8]/40 hover:bg-[#16161B]"
              >
                <span>Explore Case Studies</span>
                <ArrowDownRight className="h-4 w-4 text-[#38BDF8]" />
              </a>

              <a
                href={siteConfig.resumePath}
                download="Sai-Manjith-Paripelli-Resume.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.08] bg-transparent px-4 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-white/[0.18] hover:text-[#FAFAFA]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Key Metrics Strip */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#111114]/80 py-4 backdrop-blur-sm"
            >
              {heroMetrics.map((metric) => (
                <div key={metric.label} className="px-3.5 sm:px-5">
                  <div className="font-mono text-base font-semibold tracking-tight text-[#FAFAFA] sm:text-xl">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-[#A1A1AA] sm:text-xs">
                    {metric.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Headshot Showcase Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[390px] lg:col-span-5 lg:ml-auto lg:mr-0"
          >
            {/* Ambient halo behind frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[28px] bg-gradient-to-tr from-[#38BDF8]/20 via-transparent to-[#818CF8]/22 blur-2xl"
            />

            {/* Outer Framed Card */}
            <div className="bento-surface relative overflow-hidden rounded-[26px] p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px top-edge-sheen"
              />
              <div className="relative aspect-square w-full overflow-hidden rounded-[18px] bg-[#09090B]">
                <Image
                  src={siteConfig.headshotPath}
                  alt={`Portrait of ${siteConfig.name}, ${siteConfig.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 390px"
                  className="object-cover object-top"
                />
                {/* Subtle bottom gradient for clean depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/30 to-transparent"
                />

                {/* Bottom Caption Bar inside portrait */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/[0.1] bg-[#09090B]/75 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <div className="font-display text-sm font-semibold text-[#FAFAFA]">
                      {siteConfig.shortName}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                      AI Systems Architect
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[10px] text-[#10B981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    <span>Open</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Floating Tech Badges (hidden on very small screens to keep uncluttered) */}
            {heroFloatingBadges.map((badge, index) => {
              const Icon = badgeIcons[index];
              const positions = [
                "-left-6 top-8 hidden sm:flex",
                "-right-5 top-1/2 -translate-y-1/2 hidden sm:flex",
                "left-4 -bottom-5 hidden sm:flex",
              ];
              return (
                <div
                  key={badge.label}
                  style={{ animationDelay: `${index * 1.1}s` }}
                  className={`animate-ambient-float absolute items-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#111114]/90 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md ${positions[index]}`}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#38BDF8]/20 to-[#818CF8]/20 text-[#38BDF8]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-semibold text-[#FAFAFA]">{badge.label}</div>
                    <div className="font-mono text-[10px] text-[#A1A1AA]">{badge.sub}</div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
