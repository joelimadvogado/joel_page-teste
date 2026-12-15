import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import { Scale, Target, MapPin } from "lucide-react";
import { SITE_DATA } from "@/content/siteData";

export const metadata: Metadata = {
  title: "Quem Somos",
  description: `Conheça a trajetória, valores e atuação de ${SITE_DATA.office.fullName} (${SITE_DATA.office.oab}) em Direito Previdenciário e Direito Civil.`,
  alternates: {
    canonical: "/quem-somos",
  },
};

export default function QuemSomos() {
  const { office, links } = SITE_DATA;

  return (
    <main className="min-h-screen bg-neutral-50 flex flex-col font-sans">
      <Navbar />

      <div
        id="conteudo-principal"
        tabIndex={-1}
        className="flex-grow py-20 md:py-24 px-6 md:px-12 outline-none"
      >
        <div className="max-w-4xl mx-auto space-y-16">
          <header className="text-center space-y-6">
            <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20 animate-fade-slide-up">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary">
                Nossa História • {office.oab}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extralight text-secondary uppercase tracking-tighter">
              {office.brandParts.prefix}{" "}
              <span className="font-bold font-serif italic text-primary">
                {office.brandParts.highlight}
              </span>
            </h1>
            <div className="w-24 h-1.5 bg-primary mx-auto" />
          </header>

          <section className="space-y-8 text-gray-700 leading-relaxed text-lg">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left">
              Fundado por <strong>{office.lawyerName}</strong> ({office.oab}), o escritório atua em{" "}
              {office.specialties.join(" e ")} e carrega, entre seus propósitos desde o início, o
              cuidado com as pessoas aliado à conduta ética e ao rigor técnico. No dia a dia, o
              atendimento busca traduzir regras jurídicas complexas em orientação clara para cada
              demanda.
            </p>

            {/* Galeria institucional com imagens reais do escritório */}
            <div className="grid sm:grid-cols-2 gap-6 py-4">
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-white border border-gray-100 shadow-sm">
                <Image
                  src="/images/escritorio1.jpg"
                  alt="Espaço de atendimento do escritório Joel Lima Advocacia"
                  fill
                  sizes="(max-width: 640px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-white border border-gray-100 shadow-sm">
                <Image
                  src="/images/escritorio2.jpg"
                  alt="Ambiente interno do escritório Joel Lima Advocacia"
                  fill
                  sizes="(max-width: 640px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="group p-10 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-secondary/5 transition-all duration-500">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                  <Scale size={24} />
                </div>
                <h2 className="font-bold text-secondary text-2xl mb-4 group-hover:text-primary transition-colors">
                  Nossa Missão
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  &ldquo;Prestar orientação e defesa jurídica com clareza, permitindo que cada
                  cliente acompanhe e compreenda todas as etapas do seu atendimento.&rdquo;
                </p>
              </div>

              <div className="group p-10 rounded-[2rem] bg-secondary text-white shadow-xl hover:-translate-y-1 transition-all duration-500">
                <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mb-6 text-white">
                  <Target size={24} />
                </div>
                <h2 className="font-bold text-white text-2xl mb-4">Nossa Visão</h2>
                <p className="text-sm text-white/85 leading-relaxed">
                  Atuar de forma consistente na advocacia consultiva e contenciosa em Floresta-PE e
                  no atendimento digital, acompanhando a evolução da legislação e da jurisprudência.
                </p>
              </div>
            </div>

            <div className="space-y-6 bg-white p-10 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h2 className="text-3xl font-bold text-secondary flex items-center gap-4">
                <span className="w-1.5 h-8 bg-primary block" />
                Atuação Técnica e Presença Regional
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Em <strong className="text-primary">{office.specialties[0]}</strong>, o atendimento
                abrange o estudo do histórico contributivo, a instrução de pedidos administrativos
                no INSS, o planejamento previdenciário e a condução de ações judiciais.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                Em <strong className="text-primary">{office.specialties[1]}</strong>, a atuação
                envolve a análise de contratos, questões de responsabilidade civil, direito das
                obrigações e o planejamento sucessório familiar.
              </p>
              <div className="pt-4 border-t border-gray-100 flex items-center gap-3 text-sm text-gray-600">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Sede presencial: {office.address.full}</span>
              </div>
            </div>
          </section>

          <div className="text-center pt-4">
            <Button href={links.contact} variant="primary" className="rounded-full px-12 py-5">
              Entrar em Contato com o Escritório
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
