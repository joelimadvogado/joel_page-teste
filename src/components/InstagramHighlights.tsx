"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Play, ExternalLink } from "lucide-react";
import { SITE_DATA } from "@/content/siteData";
import Button from "@/components/ui/Button";
import { InstagramIcon } from "@/components/icons/BrandIcons";

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

export default function InstagramHighlights() {
  const reels = SITE_DATA.instagramReels;
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});
  const hasAnyLoaded = Object.values(loadedIds).some(Boolean);

  useEffect(() => {
    if (!hasAnyLoaded) return;

    const processEmbeds = () => {
      window.instgrm?.Embeds.process();
      window.setTimeout(() => {
        document
          .querySelectorAll<HTMLIFrameElement>(".instagram-embed-container iframe")
          .forEach((iframe, i) => {
            if (!iframe.title) {
              iframe.title = `Vídeo informativo do Instagram ${i + 1}`;
            }
          });
      }, 600);
    };

    if (!window.instgrm) {
      const existingScript = document.getElementById("instagram-embed-script");
      if (!existingScript) {
        const script = document.createElement("script");
        script.id = "instagram-embed-script";
        script.src = "https://www.instagram.com/embed.js";
        script.async = true;
        script.onload = processEmbeds;
        document.body.appendChild(script);
      } else {
        processEmbeds();
      }
    } else {
      processEmbeds();
    }

    const timer = window.setTimeout(processEmbeds, 900);
    return () => window.clearTimeout(timer);
  }, [hasAnyLoaded, loadedIds]);

  const handleLoadReel = (id: string) => {
    setLoadedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-primary">
            <InstagramIcon size={24} />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
              Educação Jurídica
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extralight text-secondary uppercase">
            Destaques do <span className="font-bold font-serif italic text-primary">Instagram</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto italic">
            &ldquo;Assista aos nossos vídeos curtos onde explicamos seus direitos de forma simples e
            direta.&rdquo;
          </p>
        </header>

        {reels.length > 0 ? (
          <div className="grid md:grid-cols-3 items-start gap-6 max-w-5xl mx-auto">
            {reels.map((reel) => {
              const isLoaded = Boolean(loadedIds[reel.id]);
              return (
                <div
                  key={reel.id}
                  className="w-full max-w-[320px] mx-auto bg-white rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(30,58,138,0.12)] ring-1 ring-gray-100"
                >
                  {isLoaded ? (
                    <div className="w-full overflow-hidden instagram-embed-container">
                      <blockquote
                        className="instagram-media"
                        data-instgrm-permalink={reel.url}
                        data-instgrm-version="14"
                        style={{
                          background: "transparent",
                          border: 0,
                          borderRadius: "1px",
                          boxShadow: "none",
                          margin: 0,
                          padding: 0,
                          width: "100%",
                        }}
                      >
                        <a
                          href={reel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center justify-center min-h-[360px] p-8 text-center bg-gradient-to-br from-secondary to-slate-900 text-white rounded-[2.5rem] space-y-4"
                        >
                          <InstagramIcon size={36} className="text-emerald-300" />
                          <span className="text-sm font-bold">{reel.title}</span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-white/85 underline underline-offset-4">
                            Abrir em {SITE_DATA.contacts.instagram} <ExternalLink size={12} />
                          </span>
                        </a>
                      </blockquote>
                    </div>
                  ) : (
                    <div className="aspect-[9/16] w-full p-6 bg-gradient-to-br from-secondary via-slate-900 to-slate-950 text-white flex flex-col items-center justify-between text-center relative overflow-hidden group">
                      {reel.thumbnail ? (
                        <>
                          <Image
                            src={reel.thumbnail}
                            alt={reel.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 320px"
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/75 via-slate-950/30 to-transparent pointer-events-none" />
                          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent pointer-events-none" />
                        </>
                      ) : (
                        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-primary/20 blur-2xl pointer-events-none" />
                      )}

                      <div className="w-full flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-emerald-300 font-bold relative z-10">
                        <span>{SITE_DATA.contacts.instagram}</span>
                        <InstagramIcon size={16} />
                      </div>

                      <div className="w-full space-y-4 relative z-10 flex flex-col items-center mt-auto">
                        <button
                          type="button"
                          onClick={() => handleLoadReel(reel.id)}
                          aria-label={`Carregar vídeo: ${reel.title}`}
                          className="w-16 h-16 rounded-full bg-primary/90 backdrop-blur-sm text-white shadow-[0_15px_35px_rgba(4,120,87,0.45)] flex items-center justify-center hover:bg-primary hover:scale-110 transition-all cursor-pointer ring-2 ring-white/25"
                        >
                          <Play size={26} className="ml-1" />
                        </button>

                        <div className="space-y-1.5">
                          <h3 className="text-base font-bold text-white drop-shadow-sm">
                            {reel.title}
                          </h3>
                          <p className="text-[11px] text-white/80 leading-relaxed max-w-[220px] mx-auto">
                            Clique para carregar o player do Instagram.
                          </p>
                        </div>

                        <div className="w-full space-y-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => handleLoadReel(reel.id)}
                            className="w-full py-2.5 px-4 rounded-xl bg-white text-secondary font-bold text-xs uppercase tracking-widest hover:bg-emerald-50 transition-colors cursor-pointer shadow-lg"
                          >
                            Assistir Vídeo
                          </button>
                          <a
                            href={reel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 text-[11px] text-white/85 hover:text-white underline underline-offset-4"
                          >
                            Abrir direto no Instagram <ExternalLink size={12} />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center">
            <Button href={SITE_DATA.links.instagram} variant="outline">
              <InstagramIcon size={18} />
              Acompanhar {SITE_DATA.contacts.instagram}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
