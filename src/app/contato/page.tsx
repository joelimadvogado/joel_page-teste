import type { Metadata } from "next";
import { Phone, Mail, MessageCircle, MapPin, Clock, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_DATA } from "@/content/siteData";
import ContactForm from "@/components/form/ContactForm";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { InstagramIcon } from "@/components/icons/BrandIcons";
import MaskedPhone from "@/components/MaskedPhone";

export const metadata: Metadata = {
  title: "Canais de Atendimento",
  description: `Entre em contato com ${SITE_DATA.office.fullName} (${SITE_DATA.office.oab}) em ${SITE_DATA.office.address.city}-${SITE_DATA.office.address.state}. Atendimento presencial e online.`,
  alternates: {
    canonical: "/contato",
  },
};

export default function Contato() {
  const { contacts, office, links } = SITE_DATA;

  return (
    <main className="min-h-screen bg-neutral-50 flex flex-col font-sans">
      <Navbar />

      <div
        id="conteudo-principal"
        tabIndex={-1}
        className="flex-grow py-20 md:py-24 px-6 md:px-12 outline-none"
      >
        <div className="max-w-7xl mx-auto">
          <header className="text-center mb-20 space-y-6">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] bg-primary/5 px-4 py-2 border border-primary/10 rounded-full inline-block">
              Atendimento Consultivo • {office.oab}
            </span>
            <h1 className="text-4xl md:text-6xl font-extralight text-secondary tracking-tight uppercase">
              Canais de{" "}
              <span className="font-bold font-serif italic text-primary">Atendimento</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto italic">
              &ldquo;Estamos prontos para ouvir sua demanda e oferecer a análise técnica que o seu
              caso exige.&rdquo;
            </p>
          </header>

          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Contact Hub Cards */}
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
              <div className="group relative bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[280px] ring-2 ring-primary/20">
                <div className="space-y-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <MessageCircle className="text-primary" size={32} />
                  </div>
                  <div>
                    <h2 className="font-bold text-2xl text-secondary mb-2">WhatsApp Jurídico</h2>
                    <p className="text-sm text-gray-600 font-medium">
                      Canal direto com pré-triagem rápida para organizar seu atendimento.
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-5 mt-6 space-y-3">
                  <MaskedPhone
                    masked={contacts.whatsappMasked}
                    className="text-base sm:text-lg font-bold text-gray-900"
                    buttonClassName="text-primary"
                  />
                  <div>
                    <WhatsAppButton variant="primary" className="w-full py-3">
                      <MessageCircle size={16} /> Iniciar Pré-Triagem
                    </WhatsAppButton>
                  </div>
                </div>
              </div>

              <div className="group relative bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between min-h-[280px]">
                <div className="space-y-6">
                  <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center">
                    <Phone className="text-secondary" size={32} />
                  </div>
                  <div>
                    <h2 className="font-bold text-2xl text-secondary mb-2">Telefone</h2>
                    <p className="text-sm text-gray-600 font-medium">
                      Atendimento institucional em horário comercial.
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-5 mt-6">
                  <MaskedPhone
                    masked={contacts.whatsappMasked}
                    className="text-base sm:text-lg font-bold text-gray-900"
                    buttonClassName="text-secondary"
                  />
                </div>
              </div>

              <ContactCard
                icon={<Mail className="text-secondary" size={32} />}
                title="Correio Eletrônico"
                value={contacts.email}
                description="Envio de documentos, comunicações formais e consultas detalhadas."
                href={`mailto:${contacts.email}`}
              />

              <ContactCard
                icon={<InstagramIcon className="text-primary" size={32} />}
                title="Instagram"
                value={contacts.instagram}
                description="Conteúdos informativos sobre Direito Previdenciário e Civil."
                href={links.instagram}
              />
            </div>

            {/* Sidebar */}
            <aside className="sticky top-24 bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-[0_20px_60px_rgba(0,0,0,0.03)] space-y-12">
              <div className="space-y-6">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin size={20} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-secondary">Sede Física</h2>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    {office.address.street}, {office.address.complement}
                    <br />
                    {office.address.district}, {office.address.city} - {office.address.state}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  <Clock size={20} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-secondary">Horário de Atendimento</h2>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed">
                    Segunda a Sexta: {office.openingHours.weekdays}
                    <br />
                    {office.openingHours.weekends}
                  </p>
                </div>
              </div>
            </aside>

            {/* Contact Form Section */}
            <div className="lg:col-span-3 mt-8">
              <h2 className="text-2xl font-bold text-secondary mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-primary block" />
                Envie uma Mensagem Direta
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  href: string;
}

function ContactCard({ icon, title, value, description, href }: ContactCardProps) {
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group relative bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[280px]"
    >
      <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight size={24} className="text-gray-400" />
      </div>

      <div className="space-y-6">
        <div className="w-14 h-14 bg-neutral-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
        <div>
          <h2 className="font-bold text-2xl text-secondary mb-2 group-hover:text-primary transition-colors">
            {title}
          </h2>
          <p className="text-sm text-gray-600 font-medium">{description}</p>
        </div>
      </div>

      <p className="text-base sm:text-lg font-bold text-gray-900 border-t border-gray-100 pt-6 mt-6 break-words">
        {value}
      </p>
    </a>
  );
}
