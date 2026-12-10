import { COMPANY } from "./site-data";

const SITE_URL = "https://www.mercuryenergysolutions.com";
const organizationId = `${SITE_URL}/#organization`;
const officeId = `${SITE_URL}/#pune-office`;
const areaServed = { "@type": "Country", name: "India" };

const businessDetails = {
  name: COMPANY.name,
  url: SITE_URL,
  logo: `${SITE_URL}/models/mercurylogo.png`,
  telephone: COMPANY.phone,
  email: COMPANY.email,
  address: COMPANY.officeAddress,
  areaServed,
};

const business = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      ...businessDetails,
      sameAs: [COMPANY.linkedin],
      location: { "@id": officeId },
    },
    {
      "@type": "ProfessionalService",
      "@id": officeId,
      ...businessDetails,
      parentOrganization: { "@id": organizationId },
    },
  ],
};

export function pageHead(
  path: string,
  title: string,
  description: string,
  imagePath: string,
  options: { business?: boolean; services?: string[]; robots?: string } = {},
) {
  const url = `${SITE_URL}${path}`;
  const image = new URL(imagePath, SITE_URL).href;
  const structuredData = options.business
    ? business
    : options.services && {
        "@context": "https://schema.org",
        "@graph": options.services.map((name) => ({
          "@type": "Service",
          name,
          serviceType: name,
          description,
          url,
          provider: {
            "@type": "Organization",
            "@id": organizationId,
            name: COMPANY.name,
            url: SITE_URL,
          },
          areaServed,
        })),
      };

  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      { property: "og:site_name", content: COMPANY.shortName },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      ...(options.robots ? [{ name: "robots", content: options.robots }] : []),
    ],
    scripts: structuredData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          },
        ]
      : [],
  };
}
