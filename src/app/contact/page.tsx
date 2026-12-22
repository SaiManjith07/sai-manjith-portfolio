"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export default function ContactPage() {
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div id="top" className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090B]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="h-4 w-4 text-[#38BDF8]" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="font-display text-sm font-semibold text-[#FAFAFA]">
            {siteConfig.shortName}
          </span>
        </div>
      </header>

      <main>
        <ContactFooterSection onNotify={notify} />
      </main>

      <AnimatePresence>
        {toast ? (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-2.5 rounded-xl border border-[#38BDF8]/30 bg-[#111114]/95 px-4 py-3 text-xs font-medium text-[#FAFAFA] shadow-[0_16px_48px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
            <span>{toast}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
