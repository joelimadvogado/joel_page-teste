import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppTriageProvider } from "@/components/whatsapp/WhatsAppTriageContext";
import { SITE_DATA } from "@/content/siteData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_DATA.url),
  title: {
    default: `${SITE_DATA.office.fullName} | Direito Previdenciário e Civil`,
    template: `%s | ${SITE_DATA.office.fullName}`,
  },
  description: SITE_DATA.office.description,
  keywords: [
    "advogado previdenciário",
    "advogado civil",
    "direito previdenciário",
    "direito civil",
    "aposentadoria INSS",
    "planejamento previdenciário",
    "Floresta PE",
    "Joel Lima Advocacia",
  ],
  authors: [{ name: `${SITE_DATA.office.lawyerName} (${SITE_DATA.office.oab})` }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_DATA.office.fullName} | Direito Previdenciário e Civil`,
    description: SITE_DATA.office.description,
    url: SITE_DATA.url,
    siteName: SITE_DATA.office.fullName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_DATA.office.fullName,
    description: SITE_DATA.office.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/icon-joel-preto-arredondado.ico",
    apple: "/images/apple-icon-joel.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: SITE_DATA.office.fullName,
  identifier: SITE_DATA.office.oab,
  image: `${SITE_DATA.url}/images/joelazul.svg`,
  description: SITE_DATA.office.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE_DATA.office.address.street}, ${SITE_DATA.office.address.complement}`,
    addressLocality: SITE_DATA.office.address.city,
    addressRegion: SITE_DATA.office.address.state,
    postalCode: SITE_DATA.office.address.postalCode,
    addressCountry: SITE_DATA.office.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE_DATA.office.address.geo.latitude,
    longitude: SITE_DATA.office.address.geo.longitude,
  },
  url: SITE_DATA.url,
  email: SITE_DATA.contacts.email,
  sameAs: [SITE_DATA.links.instagram],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: SITE_DATA.office.openingHours.opens,
      closes: SITE_DATA.office.openingHours.closes,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${playfair.variable} antialiased`}>
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:rounded-xl focus:bg-secondary focus:text-white focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:shadow-xl"
        >
          Pular para o conteúdo
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <WhatsAppTriageProvider>
          {children}
          <ScrollToTop />
          <FloatingWhatsApp />
        </WhatsAppTriageProvider>
      </body>
    </html>
  );
}
