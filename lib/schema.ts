import { faqs, plans, site } from "./site";

const orgId = `${site.url}/#organization`;

export function organizationSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        email: site.email,
        telephone: site.phones[0].tel,
        contactPoint: site.phones.map((p) => ({
          "@type": "ContactPoint",
          telephone: p.tel,
          email: site.email,
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
        })),
        description: site.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
    ],
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#service`,
    name: `${site.name}: managed profit analytics for D2C brands`,
    url: site.url,
    description: site.description,
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "India" },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    serviceType: "Contribution margin and profit analytics for D2C ecommerce brands",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "BuzBanana plans",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Margin Leak Audit",
          price: 0,
          priceCurrency: "INR",
          url: `${site.url}/audit`,
        },
        ...plans.map((p) => ({
          "@type": "Offer",
          name: p.name,
          description: p.blurb,
          url: `${site.url}/pricing#${p.id}`,
          itemOffered: { "@type": "Service", name: `${site.name} ${p.name}`, description: p.blurb },
        })),
      ],
    },
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site.url).toString(),
    })),
  };
}

export function calculatorSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "COD RTO cost calculator",
    url: `${site.url}/rto-calculator`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
    description:
      "Work out what return-to-origin (RTO) on cash-on-delivery orders costs your D2C brand each month and each year.",
    publisher: { "@id": orgId },
  };
}

export function articleSchema(post: {
  title: string;
  description: string;
  slug: string;
  date: string;
  updated?: string;
}) {
  const url = `${site.url}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "en-IN",
    author: { "@type": "Person", name: site.founder.name, url: `${site.url}/about` },
    publisher: { "@id": orgId },
  };
}
