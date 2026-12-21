import { InstitutionalHome } from "@/components/institutional/InstitutionalHome";
import type { Metadata } from "next";
import { BRAND, LINKS } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Despachante em Guarujá | DS Despachante",
  description: "Despachante em Guarujá para transferência, licenciamento, CRLV-e, CNH e recursos de multas. Atendimento da DS em Santo Antônio.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: BRAND.PARENT,
    title: "Despachante em Guarujá | DS Despachante",
    description: "Despachante em Guarujá para transferência, licenciamento, CRLV-e, CNH e recursos de multas. Atendimento da DS em Santo Antônio.",
    images: [{ url: "/image/hero-car-guaruja.png", alt: "DS Despachante Guarujá" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Despachante em Guarujá | DS Despachante",
    description: "Despachante em Guarujá para transferência, licenciamento, CRLV-e, CNH e recursos de multas. Atendimento da DS em Santo Antônio.",
    images: ["/image/hero-car-guaruja.png"],
  },
};

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://dsdespachanteguaruja.com.br/#empresa",
  name: BRAND.PARENT,
  legalName: BRAND.LEGAL_NAME,
  taxID: BRAND.CNPJ,
  url: "https://dsdespachanteguaruja.com.br/",
  logo: "https://dsdespachanteguaruja.com.br/image/logo.png",
  image: "https://dsdespachanteguaruja.com.br/image/logo.png",
  telephone: "+5513991932590",
  email: BRAND.EMAIL,
  description: "Despachante em Guarujá para documentação veicular, transferência, licenciamento, CNH e recursos de multas.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Alameda das Tulipas, 214, loja 1",
    addressLocality: "Guarujá",
    addressRegion: "SP",
    postalCode: "11432-250",
    addressCountry: "BR",
  },
  areaServed: { "@type": "City", name: "Guarujá" },
  sameAs: [LINKS.INSTAGRAM, LINKS.FACEBOOK],
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.ADDRESS)}`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de despachante em Guarujá",
    itemListElement: SERVICES.map(({ title }) => ({
      "@type": "Offer", itemOffered: { "@type": "Service", name: title },
    })),
  },
};

export default function Home() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} /><InstitutionalHome /></>;
}
