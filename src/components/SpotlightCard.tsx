"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--spot-x", `${x.toFixed(2)}%`);
    el.style.setProperty("--spot-y", `${y.toFixed(2)}%`);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group bento-surface relative overflow-hidden rounded-2xl transition-[border-color,transform] duration-300",
        className
      )}
    >
      {/* Top-edge radial sheen on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px top-edge-sheen opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Cursor-following spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 spotlight-glow opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
