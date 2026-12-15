"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useWhatsAppTriage } from "@/components/whatsapp/WhatsAppTriageContext";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const { openTriage } = useWhatsAppTriage();

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => openTriage()}
      className="fixed bottom-24 right-8 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:bg-[#20ba5a] hover:scale-110 active:scale-95 transition-all flex items-center justify-center group cursor-pointer"
      aria-label="Iniciar atendimento via WhatsApp"
    >
      <MessageCircle size={28} />

      <span className="absolute right-full mr-4 bg-white text-secondary px-4 py-2 rounded-xl text-xs font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-100 pointer-events-none">
        Falar com Joel Lima
      </span>

      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 -z-10" />
    </button>
  );
}
