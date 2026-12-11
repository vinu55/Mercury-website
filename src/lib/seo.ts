import { COMPANY } from "./site-data";
import { PAGE_NAMES, SITE_URL } from "./site-routes";

const organizationId = `${SITE_URL}/#organization`;
const officeId = `${SITE_URL}/#pune-office`;
const registeredOfficeId = `${SITE_URL}/#kalaburagi-registered-office`;
const areaServed = { "@type": "Country", name: "India" };

const businessDetails = {
  name: COMPANY.name,
  url: SITE_URL,
  logo: `${SITE_URL}/models/favicon.png`,
  telephone: COMPANY.phone,
  email: COMPANY.email,
  address: COMPANY.officeAddress,
  areaServed,
};

const business = [
  {
    "@type": "Organization",
    "@id": organizationId,
    ...businessDetails,
    sameAs: [COMPANY.linkedin],
    identifier: {
      "@type": "PropertyValue",
      propertyID: "CIN",
      value: COMPANY.cin,
    },
    location: [{ "@id": officeId }, { "@id": registeredOfficeId }],
  },
  {
    "@type": "LocalBusiness",
    "@id": officeId,
    ...businessDetails,
    name: `${COMPANY.shortName} Pune Office`,
    parentOrganization: { "@id": organizationId },
  },
  {
    "@type": "Place",
    "@id": registeredOfficeId,
    name: `${COMPANY.shortName} Kalaburagi Registered Office`,
    address: COMPANY.registeredAddress,
  },
];

export function faqPageScript(items: readonly { question: string; answer: string }[]) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return {
    type: "application/ld+json",
    children: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
  };
}

export function pageHead(
  path: string,
  title: string,
  description: string,
  imagePath: string,
  options: { business?: boolean; services?: string[]; robots?: string } = {},
) {
  const url = `${SITE_URL}${path}`;
  const image = new URL(imagePath, SITE_URL).href;
  const serviceNodes = (options.services ?? []).map((name, index) => ({
    "@type": "Service",
    "@id": `${url}#service-${index + 1}`,
    name,
    serviceType: name,
    description,
    url,
    provider: {
      "@type": "Organization",
      "@id": organizationId,
      name: COMPANY.name,
    },
    areaServed,
  }));

  const breadcrumbs =
    path === "/" || options.robots?.includes("noindex")
      ? []
      : [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              "/",
              ...(path.startsWith("/services/") ? ["/services"] : []),
              path,
            ].map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: PAGE_NAMES.get(item),
              item: new URL(item, SITE_URL).href,
            })),
          },
        ];

  const graph = [...(options.business ? business : []), ...serviceNodes, ...breadcrumbs];
  const structuredData = { "@context": "https://schema.org", "@graph": graph };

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
    scripts: graph.length
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          },
        ]
      : [],
  };
}
