"use client";

import { useState } from "react";
import { Share2, Check, MessageCircle } from "lucide-react";
import { LinkedinIcon, FacebookIcon } from "@/components/icons/BrandIcons";

interface ShareArticleButtonsProps {
  url: string;
  title: string;
}

export default function ShareArticleButtons({ url, title }: ShareArticleButtonsProps) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${title} — ${url}`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ambientes sem suporte a Clipboard API
    }
  };

  return (
    <div className="flex items-center gap-3">
      <a
        href={`https://api.whatsapp.com/send?text=${encodedText}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Compartilhar no WhatsApp"
        aria-label="Compartilhar artigo no WhatsApp"
        className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all"
      >
        <MessageCircle size={18} />
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Compartilhar no LinkedIn"
        aria-label="Compartilhar artigo no LinkedIn"
        className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all"
      >
        <LinkedinIcon size={18} />
      </a>

      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Compartilhar no Facebook"
        aria-label="Compartilhar artigo no Facebook"
        className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all"
      >
        <FacebookIcon size={18} />
      </a>

      <button
        type="button"
        onClick={handleCopy}
        title={copied ? "Link copiado!" : "Copiar link do artigo"}
        aria-label={copied ? "Link copiado" : "Copiar link do artigo"}
        className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-gray-50 text-xs font-semibold text-gray-600 hover:bg-primary hover:text-white transition-all cursor-pointer"
      >
        {copied ? (
          <>
            <Check size={16} /> Copiado
          </>
        ) : (
          <>
            <Share2 size={16} /> Copiar link
          </>
        )}
      </button>
    </div>
  );
}
