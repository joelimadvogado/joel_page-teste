import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import { SITE_DATA } from "@/content/siteData";
import { Scale, ArrowLeft, MessageSquare } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-neutral-50 flex flex-col font-sans">
      <Navbar />

      <section
        id="conteudo-principal"
        tabIndex={-1}
        className="flex-grow flex items-center justify-center py-24 px-6 outline-none"
      >
        <div className="max-w-xl w-full bg-white rounded-[2.5rem] p-10 md:p-14 border border-gray-100 shadow-[0_20px_60px_rgba(30,58,138,0.06)] text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
            <Scale size={32} />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Erro 404</p>
          <h1 className="text-3xl md:text-4xl font-bold text-secondary">Página não encontrada</h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            O endereço acessado não existe ou foi movido. Utilize os atalhos abaixo para retornar à
            página inicial ou falar com nosso escritório.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button href={SITE_DATA.links.home} variant="primary">
              <ArrowLeft size={16} />
              Voltar ao Início
            </Button>
            <Button href={SITE_DATA.links.contact} variant="outline">
              <MessageSquare size={16} />
              Canais de Contato
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
