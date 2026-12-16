import {
  INSTAGRAM_URL,
  SITE_BRAND,
  SITE_CREATOR_NAME,
  SITE_CREATOR_ROLE,
  SITE_CREATOR_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
  WHATSAPP_URL,
  getSiteUrl,
} from "@/lib/seo";

export function SiteJsonLd() {
  const base = getSiteUrl();
  const orgId = `${base}/#organization`;
  const creatorId = `${SITE_CREATOR_URL}/#person`;

  const graph = [
    {
      "@type": "ProfessionalService",
      "@id": orgId,
      name: SITE_BRAND,
      alternateName: [SITE_SHORT_NAME, "Thompson Lorena consultora psicológica"],
      description: SITE_DESCRIPTION,
      url: base,
      logo: `${base}/logo.PNG`,
      image: `${base}/icono-lorena.jpg`,
      sameAs: [INSTAGRAM_URL],
      areaServed: [
        { "@type": "Country", name: "Argentina" },
        { "@type": "Country", name: "España" },
      ],
      availableLanguage: ["es", "es-AR", "es-ES"],
    },
    {
      "@type": "Psychologist",
      "@id": `${base}/#professional`,
      name: "Lorena Thompson",
      alternateName: SITE_SHORT_NAME,
      jobTitle: "Consultora Psicológica",
      description: SITE_DESCRIPTION,
      url: base,
      image: `${base}/icono-lorena.jpg`,
      sameAs: [INSTAGRAM_URL],
      worksFor: { "@id": orgId },
      knowsAbout: [
        "Counseling",
        "Consultoría psicológica",
        "Desarrollo personal",
        "Bienestar emocional",
        "Psicología online",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "reservations",
          availableLanguage: ["es", "es-AR", "es-ES"],
          areaServed: ["AR", "ES"],
          url: WHATSAPP_URL,
        },
      ],
    },
    {
      "@type": "Person",
      "@id": creatorId,
      name: SITE_CREATOR_NAME,
      url: SITE_CREATOR_URL,
      jobTitle: SITE_CREATOR_ROLE,
    },
    {
      "@type": "WebSite",
      "@id": `${base}/#website`,
      url: base,
      name: SITE_NAME,
      alternateName: SITE_BRAND,
      description: SITE_DESCRIPTION,
      inLanguage: ["es-AR", "es-ES", "es"],
      publisher: { "@id": orgId },
      creator: { "@id": creatorId },
    },
    {
      "@type": "WebPage",
      "@id": `${base}/#webpage`,
      url: base,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "es",
      isPartOf: { "@id": `${base}/#website` },
      about: { "@id": `${base}/#professional` },
      creator: { "@id": creatorId },
    },
  ];

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
