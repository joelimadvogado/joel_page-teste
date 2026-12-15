import Image from "next/image";
import { cn } from "@/lib/utils";
import { SITE_DATA } from "@/content/siteData";

const DESKTOP_ITEMS = [
  {
    id: 1,
    type: "logo" as const,
    src: "/images/joelazul.svg",
    alt: "Identidade visual Joel Lima Advocacia",
    className: "col-span-2 row-span-2",
  },
  {
    id: 3,
    type: "office" as const,
    src: "/images/escritorio1.jpg",
    alt: "Ambiente do escritório Joel Lima Advocacia — Vista 1",
    className: "",
  },
  {
    id: 4,
    type: "office" as const,
    src: "/images/escritorio2.jpg",
    alt: "Ambiente do escritório Joel Lima Advocacia — Vista 2",
    className: "",
  },
  {
    id: 7,
    type: "office" as const,
    src: "/images/escritorio3.jpg",
    alt: "Ambiente do escritório Joel Lima Advocacia — Vista 3",
    className: "",
  },
  {
    id: 8,
    type: "office" as const,
    src: "/images/escritorio4.jpg",
    alt: "Ambiente do escritório Joel Lima Advocacia — Vista 4",
    className: "",
  },
];

const MOBILE_ITEMS = [
  {
    id: 1,
    type: "logo" as const,
    src: "/images/logo_esquerda.jpeg",
    alt: "Joel Lima Advocacia — Parte esquerda da marca",
  },
  {
    id: 2,
    type: "logo" as const,
    src: "/images/logo_direita.jpeg",
    alt: "Joel Lima Advocacia — Parte direita da marca",
  },
];

export default function PuzzleHero() {
  const { brandParts, specialties } = SITE_DATA.office;

  return (
    <section className="relative w-full min-h-[60vh] md:min-h-[75vh] bg-gradient-to-b from-white to-neutral-50 flex items-start justify-center overflow-visible pt-3 md:pt-5 pb-20 mb-14 md:mb-32 px-6">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[120px]" />
      </div>

      {/* Desktop Grid (2x2 SVG logo + 4 office views) */}
      <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-[0.05rem] max-w-7xl w-full aspect-[2/1] relative z-10">
        {DESKTOP_ITEMS.map((item, index) => (
          <div
            key={item.id}
            style={{ animationDelay: `${index * 60}ms` }}
            className={cn(
              "group relative flex items-center justify-center animate-puzzle-tile hover:-translate-y-1 transition-transform duration-300",
              item.className
            )}
          >
            <div className="relative w-[98%] h-[99%] rounded-[1rem] bg-white border border-white/60 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(4,120,87,0.15)] transition-all duration-500 overflow-hidden">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className={cn(
                    "object-cover transition-transform duration-1000 ease-out",
                    item.type === "office" ? "group-hover:scale-110" : "group-hover:scale-[1.9]"
                  )}
                  sizes={
                    item.type === "logo"
                      ? "(max-width: 1280px) 50vw, 640px"
                      : "(max-width: 1280px) 25vw, 320px"
                  }
                  loading="eager"
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Grid (Split left/right logo) */}
      <div className="grid md:hidden grid-cols-2 gap-[0.25rem] w-full aspect-square relative z-10">
        {MOBILE_ITEMS.map((item, index) => (
          <div
            key={item.id}
            style={{ animationDelay: `${index * 80}ms` }}
            className="flex items-center justify-center animate-puzzle-tile"
          >
            <div className="relative w-[98%] h-[99%] rounded-[1rem] bg-white border border-white/50 shadow-lg overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="50vw"
                loading="eager"
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Overlay Title Card */}
      <div className="absolute bottom-[-3rem] md:bottom-[-7.5rem] z-30 flex flex-col items-center animate-hero-card">
        <div className="bg-white/90 backdrop-blur-xl text-secondary px-10 md:px-20 py-7 md:py-10 shadow-[0_30px_60px_rgba(30,58,138,0.15)] text-center border-t-4 border-primary rounded-2xl border-b border-white/50">
          <h1 className="text-2xl sm:text-3xl md:text-6xl font-extralight tracking-[0.2em] md:tracking-[0.3em] uppercase leading-none">
            {brandParts.prefix}{" "}
            <span className="font-bold text-secondary">{brandParts.highlight}</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto my-5 md:my-6 opacity-80" />
          <p className="text-[10px] md:text-xs tracking-[0.25em] md:tracking-[0.3em] font-bold text-gray-500 uppercase flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <span>{specialties[0]}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>{specialties[1]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
