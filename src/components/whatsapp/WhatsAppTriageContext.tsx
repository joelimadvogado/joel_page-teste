"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { WhatsAppTriageDialog } from "@/components/whatsapp/WhatsAppTriageDialog";

export type TriageArea = "Direito Previdenciário" | "Direito Civil" | "Outra demanda";

interface WhatsAppTriageContextValue {
  openTriage: (defaultArea?: TriageArea) => void;
}

const WhatsAppTriageContext = createContext<WhatsAppTriageContextValue | null>(null);

export function useWhatsAppTriage() {
  const ctx = useContext(WhatsAppTriageContext);
  if (!ctx) {
    throw new Error("useWhatsAppTriage deve ser usado dentro de WhatsAppTriageProvider");
  }
  return ctx;
}

export function WhatsAppTriageProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultArea, setDefaultArea] = useState<TriageArea>("Direito Previdenciário");

  const openTriage = (area: TriageArea = "Direito Previdenciário") => {
    setDefaultArea(area);
    setIsOpen(true);
  };

  return (
    <WhatsAppTriageContext.Provider value={{ openTriage }}>
      {children}
      {isOpen && (
        <WhatsAppTriageDialog defaultArea={defaultArea} onClose={() => setIsOpen(false)} />
      )}
    </WhatsAppTriageContext.Provider>
  );
}
