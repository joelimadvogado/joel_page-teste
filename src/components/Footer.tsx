import Link from "next/link";
import { Phone, Mail, MessageCircle, Send, MapPin } from "lucide-react";
import { SITE_DATA } from "@/content/siteData";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { InstagramIcon } from "@/components/icons/BrandIcons";
import MaskedPhone from "@/components/MaskedPhone";

export default function Footer() {
  const { office, contacts, links } = SITE_DATA;

  return (
    <footer className="bg-secondary text-brand-white pt-20 pb-12 px-6 border-t-[12px] border-primary relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-16 relative z-10">
        <div className="space-y-6 lg:max-w-sm">
          <div className="space-y-3">
            <h3 className="font-bold text-3xl tracking-tight text-white uppercase">
              {office.brandParts.prefix}{" "}
              <span className="text-emerald-300">{office.brandParts.highlight}</span>
            </h3>
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-300 font-bold">
              {office.lawyerName} • {office.oab}
            </p>
            <div className="w-12 h-1 bg-primary" />
          </div>

          <p className="text-white/85 text-sm leading-relaxed">{office.description}</p>

          <p className="text-white/80 text-xs flex items-start gap-2 leading-relaxed">
            <MapPin size={16} className="text-emerald-300 shrink-0 mt-0.5" />
            <span>{office.address.full}</span>
          </p>

          <div className="flex gap-4 pt-1">
            {links.instagram && (
              <SocialIcon
                icon={<InstagramIcon size={18} />}
                href={links.instagram}
                label="Instagram"
              />
            )}
            {links.telegram && (
              <SocialIcon icon={<Send size={18} />} href={links.telegram} label="Telegram" />
            )}
            <WhatsAppButton
              variant="unstyled"
              ariaLabel="Atendimento via WhatsApp"
              className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle size={18} />
            </WhatsAppButton>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-12 lg:gap-24">
          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-300">
              Contatos Oficiais
            </h4>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <WhatsAppButton
                  variant="unstyled"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/40 transition-all border border-white/15 shrink-0"
                  ariaLabel="Abrir atendimento via WhatsApp"
                >
                  <MessageCircle size={18} className="text-emerald-300" />
                </WhatsAppButton>
                <div className="space-y-1">
                  <WhatsAppButton
                    variant="unstyled"
                    className="block text-[10px] uppercase tracking-widest text-white/75 hover:text-emerald-300 font-bold"
                  >
                    WhatsApp Jurídico
                  </WhatsAppButton>
                  <MaskedPhone
                    masked={contacts.whatsappMasked}
                    className="text-sm text-white/90"
                    buttonClassName="text-emerald-300 hover:text-white"
                  />
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/15 shrink-0">
                  <Phone size={18} className="text-emerald-300" />
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-widest text-white/75 font-bold">
                    Telefone Institucional
                  </span>
                  <MaskedPhone
                    masked={contacts.whatsappMasked}
                    className="text-sm text-white/90"
                    buttonClassName="text-emerald-300 hover:text-white"
                  />
                </div>
              </div>

              <ContactLinkItem
                icon={<Mail size={18} className="text-emerald-300" />}
                label="E-mail Institucional"
                value={contacts.email}
                href={`mailto:${contacts.email}`}
              />
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-300">
              Links Rápidos
            </h4>
            <ul className="space-y-4">
              <FooterLink href={links.home} label="Início" />
              <FooterLink href={links.services} label="Áreas de Atuação" />
              <FooterLink href={links.about} label="Sobre o Escritório" />
              <FooterLink href={links.blog} label="Blog Jurídico" />
              <FooterLink href={links.contact} label="Canais de Atendimento" />
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/15 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs text-white/75 uppercase tracking-[0.2em] font-medium">
        <span>
          © {new Date().getFullYear()} {office.fullName} ({office.oab}). Todos os direitos
          reservados.
        </span>
        <div className="flex gap-6">
          {links.terms && (
            <Link href={links.terms} className="hover:text-emerald-300 transition-colors">
              Termos de Uso
            </Link>
          )}
          <Link href={links.privacy} className="hover:text-emerald-300 transition-colors">
            Política de Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}

function ContactLinkItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a href={href} className="flex gap-4 group">
      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary/40 transition-all border border-white/15 shrink-0">
        {icon}
      </div>
      <div className="space-y-1">
        <span className="block text-[10px] uppercase tracking-widest text-white/75 font-bold">
          {label}
        </span>
        <span className="block text-sm text-white/90 group-hover:text-emerald-300 transition-colors">
          {value}
        </span>
      </div>
    </a>
  );
}

function SocialIcon({ icon, href, label }: { icon: React.ReactNode; href: string; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300"
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-white/85 hover:text-emerald-300 hover:pl-2 transition-all duration-300 flex items-center gap-2"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
        {label}
      </Link>
    </li>
  );
}
