"use client";

import { motion } from "framer-motion";
import { Check, Search, Server, Sparkles, Workflow } from "lucide-react";
import { services, type ServiceItem } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

function renderServiceIcon(icon: ServiceItem["icon"]) {
  switch (icon) {
    case "workflow":
      return <Workflow className="h-5 w-5" />;
    case "search":
      return <Search className="h-5 w-5" />;
    case "sparkles":
      return <Sparkles className="h-5 w-5" />;
    case "server":
      return <Server className="h-5 w-5" />;
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Services"
          title="End-to-end AI engineering built for production."
          description="Partnering with startups, founders, and product teams to design, ship, and scale reliable multi-agent workflows, RAG systems, and multimodal applications."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#38BDF8]/15 to-[#818CF8]/15 text-[#38BDF8]">
                    {renderServiceIcon(service.icon)}
                  </div>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-[#A1A1AA]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs text-[#A1A1AA] sm:text-[13px]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
