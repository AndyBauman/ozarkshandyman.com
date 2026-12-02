import type { Graph } from "schema-dts";

function asGraph(value: unknown): Graph {
  return value as Graph;
}
import { counties } from "./counties";
import type { Doc } from "./content-types";
import { photos } from "./images";
import { absUrl, site } from "./site";
import { serviceBySlug } from "./services";
import { guides } from "./guides";
import { towns } from "./towns";

function faqsOf(doc: Doc): { q: string; a: string }[] {
  return doc.blocks.flatMap((block) => (block.type === "faq" ? block.items : []));
}

export function businessGraph(): Graph {
  return asGraph({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": site.businessId,
        name: site.name,
        description: site.description,
        url: site.url,
        image: `${site.url}${photos.hills.src}`,
        logo: `${site.url}/logo.svg`,
        priceRange: site.priceRange,
        areaServed: [
          ...towns.map((town) =>
            town.wiki
              ? { "@type": "City" as const, name: `${town.name}, Missouri`, sameAs: town.wiki }
              : { "@type": "City" as const, name: `${town.name}, Missouri` },
          ),
          ...counties.map((county) => ({
            "@type": "AdministrativeArea" as const,
            name: `${county.name}, Missouri`,
            sameAs: county.wiki,
          })),
        ],
        potentialAction: {
          "@type": "ContactAction",
          name: "Request an estimate",
          target: absUrl("/contact/"),
        },
      },
      {
        "@type": "WebSite",
        "@id": site.websiteId,
        name: site.name,
        url: site.url,
        description: site.description,
        publisher: { "@id": site.businessId },
      },
    ],
  });
}

export function pageGraph(doc: Doc): Graph {
  const crumbs = doc.crumbs.map((crumb, index) => ({
    "@type": "ListItem" as const,
    position: index + 1,
    name: crumb.name,
    item: absUrl(crumb.href),
  }));
  const graph: unknown[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs,
    },
    {
      "@type": "WebPage",
      "@id": `${absUrl(doc.path)}#webpage`,
      url: absUrl(doc.path),
      name: doc.h1,
      description: doc.description,
      dateModified: doc.updated,
      isPartOf: { "@id": site.websiteId },
      about: { "@id": site.businessId },
    },
  ];

  const faqs = faqsOf(doc);
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  if ((doc.schema === "service" || doc.schema === "combo") && doc.serviceSlug) {
    const service = serviceBySlug[doc.serviceSlug];
    graph.push({
      "@type": "Service",
      name: doc.schema === "combo" ? doc.h1 : service.name,
      description: service.quick,
      serviceType: service.name,
      url: absUrl(doc.path),
      provider: { "@id": site.businessId },
      areaServed: doc.geoName,
    });
  }

  if (doc.schema === "guide") {
    const guide = guides.find((item) => `/guides/${item.slug}/` === doc.path);
    graph.push({
      "@type": "Article",
      headline: doc.h1,
      description: doc.description,
      datePublished: guide?.published ?? doc.updated,
      dateModified: doc.updated,
      author: { "@id": site.businessId },
      publisher: { "@id": site.businessId },
      mainEntityOfPage: absUrl(doc.path),
    });
  }

  return asGraph({ "@context": "https://schema.org", "@graph": graph });
}
