"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { SITE_DATA } from "@/content/siteData";
import { cn } from "@/lib/utils";

interface MaskedPhoneProps {
  masked: string;
  className?: string;
  buttonClassName?: string;
}

// Formata no cliente a partir de SITE_DATA para evitar expor o número completo no HTML estático / payload RSC
function formatPhoneClientSide(): string {
  const digits = SITE_DATA.contacts.whatsappDigits;
  const local = digits.startsWith("55") ? digits.slice(2) : digits;
  if (local.length === 11) {
    return `(${local.slice(0, 2)}) ${local.slice(2, 3)} ${local.slice(3, 7)}-${local.slice(7)}`;
  }
  return local;
}

export default function MaskedPhone({ masked, className, buttonClassName }: MaskedPhoneProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <span className={cn("inline-flex flex-wrap items-center gap-2", className)}>
      <span>{revealed ? formatPhoneClientSide() : masked}</span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setRevealed((prev) => !prev);
        }}
        className={cn(
          "inline-flex items-center gap-1 text-[11px] font-semibold underline underline-offset-2 cursor-pointer",
          buttonClassName
        )}
      >
        {revealed ? (
          <>
            <EyeOff size={12} /> Ocultar
          </>
        ) : (
          <>
            <Eye size={12} /> Mostrar número
          </>
        )}
      </button>
    </span>
  );
}
