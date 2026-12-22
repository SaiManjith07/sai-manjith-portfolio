"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { navLinks } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sectionIds = navLinks.map((link) => link.href.slice(1));
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram & Name */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-medium text-[#FAFAFA] transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-[#111114] font-mono text-xs font-semibold text-[#38BDF8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors group-hover:border-[#38BDF8]/40">
            {siteConfig.monogram}
          </span>
          <span className="font-display text-[15px] font-semibold tracking-[-0.02em]">
            {siteConfig.shortName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm transition-colors",
                  isActive
                    ? "bg-white/[0.07] text-[#FAFAFA]"
                    : "text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#FAFAFA]"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick navigation command palette"
            className="hidden h-9 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111114]/90 px-3 text-xs text-[#A1A1AA] transition-colors hover:border-white/[0.18] hover:text-[#FAFAFA] sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Quick Jump</span>
            <kbd className="rounded border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
              ⌘K
            </kbd>
          </button>

          <a
            href="#contact"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FAFAFA] px-3.5 text-xs font-semibold text-[#09090B] transition-all hover:bg-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] sm:text-[13px]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111114] text-[#FAFAFA] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-white/[0.08] bg-[#09090B]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.05] hover:text-[#FAFAFA]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="mt-2 flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#111114] px-3 py-2.5 text-sm text-[#A1A1AA]"
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  Quick Jump &amp; Actions
                </span>
                <kbd className="rounded border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px]">
                  Ctrl+K
                </kbd>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
