"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Hash,
  Search,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { navLinks, projects, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onNotify: (message: string) => void;
}

interface CommandAction {
  id: string;
  group: "Navigation" | "Case Studies" | "Quick Actions";
  label: string;
  sublabel: string;
  keywords: string;
  icon: "hash" | "sparkles" | "copy" | "external" | "download";
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const navItems: CommandAction[] = [
      ...navLinks.map((link) => ({
        id: `nav-${link.href}`,
        group: "Navigation" as const,
        label: link.label,
        sublabel: `Jump to ${link.label.toLowerCase()} section`,
        keywords: `${link.label} section jump navigate`,
        icon: "hash" as const,
        run: () => {
          document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      })),
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Start a Project / Contact",
        sublabel: "Open inquiry form & direct contact details",
        keywords: "contact hire freelance email inquiry start project",
        icon: "hash",
        run: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-building",
        group: "Navigation",
        label: "Currently Building",
        sublabel: "Open-source Agentic AI Framework spotlight",
        keywords: "building open source framework agentic taxsetu",
        icon: "hash",
        run: () => {
          document
            .getElementById("currently-building")
            ?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
    ];

    const projectItems: CommandAction[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: "Case Studies" as const,
      label: project.shortTitle,
      sublabel: project.tagline,
      keywords: `${project.title} ${project.stack.join(" ")} case study project`,
      icon: "sparkles" as const,
      run: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const quickItems: CommandAction[] = [
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label: "Copy Email Address",
        sublabel: siteConfig.email,
        keywords: "copy email mail gmail contact",
        icon: "copy",
        run: () => {
          navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
          setCopiedEmail(true);
          onNotify(`Copied ${siteConfig.email} to clipboard`);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 350);
        },
      },
      {
        id: "action-linkedin",
        group: "Quick Actions",
        label: "Open LinkedIn Profile",
        sublabel: "linkedin.com/in/saimanjith-paripelli",
        keywords: "linkedin profile social network",
        icon: "external",
        run: () => {
          window.open(siteConfig.linkedinUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-github",
        group: "Quick Actions",
        label: "Open GitHub Profile",
        sublabel: "github.com/SaiManjith07",
        keywords: "github code repositories open source",
        icon: "external",
        run: () => {
          window.open(siteConfig.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-resume",
        group: "Quick Actions",
        label: "Download Resume PDF",
        sublabel: siteConfig.resumePath,
        keywords: "resume cv download pdf",
        icon: "download",
        run: () => {
          const a = document.createElement("a");
          a.href = siteConfig.resumePath;
          a.download = "Sai-Manjith-Paripelli-Resume.pdf";
          document.body.appendChild(a);
          a.click();
          a.remove();
          onNotify("Resume download started");
          onClose();
        },
      },
    ];

    return [...navItems, ...projectItems, ...quickItems];
  }, [onClose, onNotify, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sublabel.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelectedIndex(0);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  const grouped = useMemo(() => {
    const groups: { name: CommandAction["group"]; items: { action: CommandAction; index: number }[] }[] = [];
    const order: CommandAction["group"][] = ["Quick Actions", "Navigation", "Case Studies"];
    order.forEach((groupName) => {
      const items = filtered
        .map((action, index) => ({ action, index }))
        .filter((entry) => entry.action.group === groupName);
      if (items.length > 0) groups.push({ name: groupName, items });
    });
    return groups;
  }, [filtered]);

  function renderIcon(icon: CommandAction["icon"], id: string) {
    if (id === "action-copy-email" && copiedEmail) {
      return <Check className="h-4 w-4 text-[#10B981]" />;
    }
    switch (icon) {
      case "hash":
        return <Hash className="h-4 w-4" />;
      case "sparkles":
        return <Sparkles className="h-4 w-4 text-[#38BDF8]" />;
      case "copy":
        return <Copy className="h-4 w-4" />;
      case "external":
        return <ExternalLink className="h-4 w-4" />;
      case "download":
        return <Download className="h-4 w-4" />;
      default:
        return <FolderGit2 className="h-4 w-4" />;
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111114] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, open a case study, or run an action…"
                className="w-full bg-transparent text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/70 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA] hover:text-[#FAFAFA]"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[56vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[#A1A1AA]">
                  No commands match <span className="text-[#FAFAFA]">&ldquo;{query}&rdquo;</span>.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#A1A1AA]/80">
                      {group.name}
                    </div>
                    {group.items.map(({ action, index }) => {
                      const active = index === selectedIndex;
                      return (
                        <button
                          key={action.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(index)}
                          onClick={action.run}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                            active
                              ? "bg-[#38BDF8]/12 text-[#FAFAFA]"
                              : "text-[#A1A1AA] hover:bg-white/[0.04]"
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#09090B]",
                                active && "border-[#38BDF8]/35 text-[#38BDF8]"
                              )}
                            >
                              {renderIcon(action.icon, action.id)}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium text-[#FAFAFA]">
                                {action.label}
                              </div>
                              <div className="truncate text-xs text-[#A1A1AA]">
                                {action.sublabel}
                              </div>
                            </div>
                          </div>
                          <ArrowRight
                            className={cn(
                              "h-3.5 w-3.5 shrink-0 transition-transform",
                              active ? "translate-x-0.5 text-[#38BDF8]" : "opacity-30"
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#09090B]/70 px-4 py-2 font-mono text-[10px] text-[#A1A1AA]">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span className="text-[#38BDF8]/80">{siteConfig.shortName}</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
