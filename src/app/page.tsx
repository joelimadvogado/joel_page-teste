import PuzzleHero from "@/components/PuzzleHero";
import Navbar from "@/components/Navbar";
import PracticeAreas from "@/components/PracticeAreas";
import LatestArticles from "@/components/LatestArticles";
import InstagramHighlights from "@/components/InstagramHighlights";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { InstagramIcon } from "@/components/icons/BrandIcons";
import { MessageCircle, ArrowRight, ShieldCheck, Scale } from "lucide-react";
import { SITE_DATA } from "@/content/siteData";

export default function Home() {
  const { hero, badges } = SITE_DATA.home;

  return (
    <main className="min-h-screen bg-neutral-50 flex flex-col font-sans selection:bg-primary/20 selection:text-primary">
      {/* 1. Hero Section */}
      <PuzzleHero />

      {/* 2. Navigation */}
      <Navbar />

      {/* 3. Destaque Previdenciário & Orientação */}
      <section
        id="conteudo-principal"
        tabIndex={-1}
        className="py-24 px-6 md:px-12 max-w-7xl mx-auto flex-grow relative overflow-hidden outline-none"
      >
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] -z-10" />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Scale size={20} />
                </span>
                <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
                  {hero.tag}
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-extralight text-secondary leading-[1.1]">
                {hero.title[0]} <br />
                <span className="font-serif italic font-bold text-primary">{hero.title[1]}</span>
              </h2>
              <p className="text-lg text-gray-600 font-light max-w-md border-l-2 border-primary/30 pl-6">
                {hero.description}
              </p>
            </div>

            <div className="p-8 bg-white rounded-[2rem] border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] space-y-6 relative overflow-hidden group hover:shadow-lg transition-all duration-500">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck size={80} className="text-primary" />
              </div>

              <p className="text-xl font-medium text-gray-800 leading-snug relative z-10">
                &ldquo;{hero.highlightBefore}
                <strong className="text-primary underline decoration-primary/30 underline-offset-4">
                  {hero.highlightStrong}
                </strong>
                {hero.highlightAfter}&rdquo;
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">{hero.highlightSub}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <WhatsAppButton variant="primary" defaultArea="Direito Previdenciário">
                <MessageCircle size={18} />
                Atendimento via WhatsApp
              </WhatsAppButton>
              <Button href={SITE_DATA.links.contact} variant="outline">
                Ver Canais de Contato
                <ArrowRight size={18} />
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end scale-100 md:scale-95 origin-right">
            {/* Phone Frame Mockup */}
            <div className="relative aspect-[9/16] w-full max-w-[330px] bg-neutral-900 rounded-[3rem] overflow-hidden shadow-[0_40px_80px_rgba(30,58,138,0.25)] border-[12px] border-white ring-1 ring-gray-200 group">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black flex flex-col items-center justify-center text-brand-white p-6 text-center space-y-6">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                  <InstagramIcon size={40} className="text-primary" />
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-emerald-400">
                    {SITE_DATA.contacts.instagram}
                  </p>
                  <h3 className="text-2xl font-light">
                    Entenda seus <br /> <span className="font-bold text-white">Direitos</span>
                  </h3>
                </div>

                <p className="text-xs text-white/75 max-w-[210px] leading-relaxed">
                  Acompanhe nossos vídeos informativos sobre Direito Previdenciário e Direito Civil.
                </p>

                <Button
                  href={SITE_DATA.links.instagram}
                  variant="ghost"
                  className="text-white border border-white/20 hover:bg-white hover:text-black py-2 px-6"
                >
                  Ver no Instagram
                </Button>
              </div>
            </div>

            <FloatingBadge
              icon={<ShieldCheck size={20} />}
              title={badges[0].title}
              status={badges[0].status}
              className="top-20 -right-4 md:-right-10"
              color={badges[0].color}
            />

            <FloatingBadge
              icon={<Scale size={20} />}
              title={badges[1].title}
              status={badges[1].status}
              className="bottom-32 -left-4 md:-left-10"
              color={badges[1].color}
            />
          </div>
        </div>
      </section>

      {/* 4. Áreas de Atuação */}
      <PracticeAreas />

      {/* 5. Destaques do Instagram (Reels oficiais) */}
      <InstagramHighlights />

      {/* 6. Artigos e Informativos */}
      <LatestArticles />

      <Footer />
    </main>
  );
}

function FloatingBadge({
  icon,
  title,
  status,
  className,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  status: string;
  className: string;
  color: "green" | "blue";
}) {
  const colors = {
    green: "bg-emerald-100 text-primary",
    blue: "bg-blue-100 text-secondary",
  };

  return (
    <div
      style={{ animationDelay: color === "green" ? "0s" : "1s" }}
      className={`absolute bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100 z-20 animate-float-slow ${className}`}
    >
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-gray-800">{title}</p>
        <p className="text-[10px] text-gray-500">{status}</p>
      </div>
    </div>
  );
}
