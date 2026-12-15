"use client";

import type { ReactNode } from "react";
import { useWhatsAppTriage, type TriageArea } from "@/components/whatsapp/WhatsAppTriageContext";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "unstyled";
  defaultArea?: TriageArea;
  ariaLabel?: string;
}

export function WhatsAppButton({
  children,
  className,
  variant = "primary",
  defaultArea = "Direito Previdenciário",
  ariaLabel,
}: WhatsAppButtonProps) {
  const { openTriage } = useWhatsAppTriage();

  if (variant === "unstyled") {
    return (
      <button
        type="button"
        onClick={() => openTriage(defaultArea)}
        aria-label={ariaLabel}
        className={cn("cursor-pointer text-left", className)}
      >
        {children}
      </button>
    );
  }

  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-8 py-4 font-bold uppercase tracking-widest text-[10px] transition-all rounded-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer";

  const variants = {
    primary:
      "bg-primary text-white shadow-[0_10px_25px_rgba(4,120,87,0.25)] hover:shadow-[0_20px_40px_rgba(4,120,87,0.35)] hover:bg-emerald-800 focus:ring-primary",
    secondary:
      "bg-secondary text-white shadow-lg shadow-secondary/20 hover:bg-secondary/90 focus:ring-secondary",
    outline:
      "bg-white border border-gray-200 text-secondary hover:bg-gray-50 hover:border-secondary focus:ring-gray-200",
    ghost: "bg-transparent text-secondary hover:bg-gray-50 focus:ring-gray-100",
  };

  return (
    <button
      type="button"
      onClick={() => openTriage(defaultArea)}
      aria-label={ariaLabel}
      className={cn(baseStyles, variants[variant], className)}
    >
      {children}
    </button>
  );
}
