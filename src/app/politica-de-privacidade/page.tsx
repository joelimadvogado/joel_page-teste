import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_DATA } from "@/content/siteData";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Política de Privacidade e proteção de dados pessoais (LGPD) do escritório ${SITE_DATA.office.fullName}.`,
  alternates: {
    canonical: "/politica-de-privacidade",
  },
};

export default function PoliticaPrivacidade() {
  const { office, contacts } = SITE_DATA;

  return (
    <main className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <article
        id="conteudo-principal"
        tabIndex={-1}
        className="flex-grow py-20 md:py-24 px-6 md:px-12 outline-none"
      >
        <div className="max-w-3xl mx-auto prose prose-neutral prose-headings:text-secondary prose-p:text-gray-600 prose-li:text-gray-600">
          <h1>Política de Privacidade</h1>
          <p className="text-sm text-gray-500 italic">Última atualização: fevereiro de 2026</p>

          <h2>1. Introdução</h2>
          <p>
            O escritório <strong>{office.fullName}</strong> ({office.oab}) respeita a privacidade e
            a proteção dos dados pessoais de seus usuários e clientes, em conformidade com a Lei
            Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).
          </p>

          <h2>2. Dados Coletados</h2>
          <p>
            Coletamos apenas as informações fornecidas voluntariamente por você nos formulários de
            atendimento e pré-triagem deste site, tais como nome, endereço de e-mail, número de
            telefone/WhatsApp, área jurídica de interesse e resumo da solicitação.
          </p>

          <h2>3. Finalidade do Tratamento</h2>
          <p>Os dados informados são utilizados estritamente para:</p>
          <ul>
            <li>Responder às solicitações de contato e orientação jurídica inicial;</li>
            <li>Prevenir envios automatizados indevidos (spam e abuso) em nossos canais;</li>
            <li>Cumprir obrigações legais e regulatórias aplicáveis à atividade advocatícia.</li>
          </ul>

          <h2>4. Segurança e Compartilhamento</h2>
          <p>
            Adotamos medidas técnicas de segurança e validação para proteger as informações
            recebidas. Seus dados pessoais não são comercializados nem cedidos a terceiros para fins
            publicitários.
          </p>

          <h2>5. Direitos do Titular</h2>
          <p>
            Nos termos da LGPD, você pode solicitar a confirmação de tratamento, acesso, correção ou
            eliminação de seus dados pessoais a qualquer momento pelo e-mail{" "}
            <a href={`mailto:${contacts.email}`}>{contacts.email}</a>.
          </p>
        </div>
      </article>

      <Footer />
    </main>
  );
}
