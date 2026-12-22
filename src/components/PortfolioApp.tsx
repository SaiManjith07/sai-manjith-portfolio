"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { CommandPalette } from "./CommandPalette";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { CaseStudiesSection } from "./CaseStudiesSection";
import { CaseStudyModal } from "./CaseStudyModal";
import { CurrentlyBuildingSection } from "./CurrentlyBuildingSection";
import { ExperienceSection } from "./ExperienceSection";
import { SkillsSection } from "./SkillsSection";
import { CredentialsSection } from "./CredentialsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ContactFooterSection } from "./ContactFooterSection";

export function PortfolioApp() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleDemoClick = useCallback(
    (project: ProjectItem) => {
      notify(
        `${project.shortTitle} live demo link (#demo) is a preview placeholder — update in src/data/portfolio.ts`
      );
    },
    [notify]
  );

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main>
        <HeroSection />
        <ServicesSection />
        <CaseStudiesSection
          onSelectProject={setSelectedProject}
          onDemoClick={handleDemoClick}
        />
        <CurrentlyBuildingSection />
        <ExperienceSection />
        <SkillsSection />
        <CredentialsSection />
        <TestimonialsSection />
      </main>

      <ContactFooterSection onNotify={notify} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onNotify={notify}
      />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDemoClick={handleDemoClick}
      />

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-2.5 rounded-xl border border-[#38BDF8]/30 bg-[#111114]/95 px-4 py-3 text-xs font-medium text-[#FAFAFA] shadow-[0_16px_48px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:text-[13px]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
            <span>{toast}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
