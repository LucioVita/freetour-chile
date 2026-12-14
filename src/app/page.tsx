import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://freewalkingtoursantiago.cl",
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": "https://freewalkingtoursantiago.cl/#organization",
      name: "Free Walking Tour Santiago",
      alternateName: "FWT Santiago",
      description:
        "Free walking tours en Santiago de Chile con guías locales expertos certificados por Sernatur. Experiencias auténticas por Barrio Italia, Mercado Urbano Tobalaba (MUT) y Santiago moderno.",
      url: "https://freewalkingtoursantiago.cl",
      logo: "https://freewalkingtoursantiago.cl/og-image.png",
      image: "https://freewalkingtoursantiago.cl/hero-santiago.jpg",
      telephone: "+56983072325",
      email: "contacto@freewalkingtoursantiago.cl",
      priceRange: "Free Tour (aporte voluntario)",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plaza de Armas",
        addressLocality: "Santiago",
        addressRegion: "Región Metropolitana",
        addressCountry: "CL",
      },
      areaServed: {
        "@type": "City",
        name: "Santiago, Chile",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+56983072325",
        email: "contacto@freewalkingtoursantiago.cl",
        contactType: "customer service",
        availableLanguage: ["Spanish", "English"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://freewalkingtoursantiago.cl/#website",
      url: "https://freewalkingtoursantiago.cl",
      name: "Free Walking Tour Santiago",
      inLanguage: "es-CL",
      publisher: {
        "@id": "https://freewalkingtoursantiago.cl/#organization",
      },
    },
    {
      "@type": "TouristTrip",
      name: "Santiago Viral: MUT y Barrio Italia",
      description:
        "Recorrido a pie de 2.5 horas comenzando en el Mercado Urbano Tobalaba (MUT), trayecto en Metro de Santiago y cierre en el bohemio Barrio Italia.",
      url: "https://freewalkingtoursantiago.cl/tours/tour-barrio-italia-mut",
      provider: {
        "@id": "https://freewalkingtoursantiago.cl/#organization",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free Tour / Aporte voluntario al finalizar",
      },
    },
    {
      "@type": "TouristTrip",
      name: "Nuevo Teleférico de Sanhattan y MUT",
      description:
        "Próximamente: recorrido por el nuevo Teleférico Bicentenario de Sanhattan y el Mercado Urbano Tobalaba (MUT).",
      url: "https://freewalkingtoursantiago.cl/tours/tour-teleferico-mut",
      provider: {
        "@id": "https://freewalkingtoursantiago.cl/#organization",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
