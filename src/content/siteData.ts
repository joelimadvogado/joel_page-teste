export interface InstagramReel {
  id: string;
  url: string;
  title: string;
  thumbnail?: string;
}

export interface PracticeArea {
  id: string;
  tag: string;
  title: string;
  description: string;
  topics: string[];
}

export const SITE_DATA = {
  url: "https://joellimaadvocacia.com.br",
  office: {
    name: "Joel Lima Advocacia",
    brandParts: {
      prefix: "Joel Lima",
      highlight: "Advocacia",
    },
    fullName: "Joel Lima Advocacia",
    lawyerName: "Joel Lima",
    oab: "OAB/PE 57.976",
    description:
      "O escritório atua em Direito Previdenciário e Direito Civil, com atendimento presencial em Floresta-PE e orientação jurídica à distância em todo o país, pautado pela conduta ética e pelo cuidado com quem busca atendimento.",
    specialties: ["Direito Previdenciário", "Direito Civil"] as const,
    address: {
      street: "Avenida Audomar Ferraz, 236",
      complement: "Primeiro andar",
      district: "Centro",
      city: "Floresta",
      state: "PE",
      postalCode: "56400-000",
      country: "BR",
      full: "Avenida Audomar Ferraz, 236, Primeiro andar, Centro, Floresta - PE",
      geo: {
        latitude: -8.6004,
        longitude: -38.5687,
      },
    },
    openingHours: {
      weekdays: "08h às 17h",
      opens: "08:00",
      closes: "17:00",
      weekends: "Fechado aos finais de semana",
    },
  },
  contacts: {
    phoneDisplay: "(87) 9 9961-5807",
    whatsappDisplay: "(87) 9 9961-5807",
    whatsappMasked: "(87) 9 9961-••••",
    whatsappDigits: "5587999615807",
    email: "joellimaadvogado@gmail.com",
    instagram: "@joellimaadvocacia",
  },
  links: {
    home: "/",
    about: "/quem-somos",
    blog: "/blog",
    contact: "/contato",
    privacy: "/politica-de-privacidade",
    services: "/#areas-de-atuacao",
    instagram: "https://instagram.com/joellimaadvocacia",
    telegram: "",
    terms: "",
  },
  navigation: [
    { name: "Início", href: "/" },
    { name: "Áreas de Atuação", href: "/#areas-de-atuacao" },
    { name: "Quem Somos", href: "/quem-somos" },
    { name: "Blog", href: "/blog" },
    { name: "Contato", href: "/contato" },
  ],
  home: {
    hero: {
      tag: "Orientação Jurídica Especializada",
      title: ["Destaque", "Previdenciário"],
      description:
        "Orientação jurídica para auxiliar segurados e famílias na compreensão de seus direitos previdenciários e civis.",
      highlightBefore: "Teve um requerimento indeferido ou possui dúvidas junto ao INSS? Uma ",
      highlightStrong: "análise técnica individualizada",
      highlightAfter: " ajuda a esclarecer o seu histórico e os caminhos legais cabíveis.",
      highlightSub:
        "Cada caso depende do exame direto dos documentos administrativos e judiciais, respeitando as particularidades de quem busca atendimento.",
    },
    badges: [
      {
        title: "Previdenciário",
        status: "Análise Técnica",
        color: "green" as const,
      },
      {
        title: "Direito Civil",
        status: "Consultivo e Judicial",
        color: "blue" as const,
      },
    ],
  },
  practiceAreas: [
    {
      id: "previdenciario",
      tag: "INSS e Regimes Próprios",
      title: "Direito Previdenciário",
      description:
        "Acompanhamento técnico desde o planejamento contributivo até requerimentos administrativos e demandas judiciais previdenciárias.",
      topics: [
        "Aposentadorias por idade, tempo de contribuição, especial e rural",
        "Benefícios por incapacidade temporária ou permanente e auxílio-acidente",
        "Benefício Assistencial (BPC/LOAS) para idosos e pessoas com deficiência",
        "Planejamento previdenciário e análise técnica de revisão de benefícios",
        "Pensão por morte, salário-maternidade e recursos administrativos",
      ],
    },
    {
      id: "civil",
      tag: "Consultivo e Contencioso",
      title: "Direito Civil",
      description:
        "Assessoria jurídica preventiva e contenciosa voltada à segurança contratual, proteção patrimonial e resolução técnica de conflitos.",
      topics: [
        "Elaboração, revisão e análise de risco em contratos civis",
        "Planejamento sucessório, inventários judiciais e extrajudiciais",
        "Responsabilidade civil, obrigações e reparação de danos",
        "Direito das famílias, acordos e regularização documental",
        "Notificações, mediação e composição extrajudicial de litígios",
      ],
    },
  ] satisfies PracticeArea[],
  instagramReels: [
    {
      id: "1",
      url: "https://www.instagram.com/reel/Dgasd1PpRpU/",
      title: "Informativo jurídico — Reel 1",
      thumbnail: "/images/reel1.jpg",
    },
    {
      id: "2",
      url: "https://www.instagram.com/reel/DcywxAitlgj/",
      title: "Informativo jurídico — Reel 2",
      thumbnail: "/images/reel2.jpg",
    },
    {
      id: "3",
      url: "https://www.instagram.com/reel/DgK5t-mNj8Z/",
      title: "Informativo jurídico — Reel 3",
      thumbnail: "/images/reel3.jpg",
    },
  ] satisfies InstagramReel[],
};
