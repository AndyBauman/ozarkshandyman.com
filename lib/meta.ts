import type { Metadata } from "next";
import type { Doc } from "./content-types";
import { absUrl, site } from "./site";

export function metadataFor(doc: Doc): Metadata {
  return {
    title: { absolute: doc.title },
    description: doc.description,
    alternates: { canonical: absUrl(doc.path) },
    robots: doc.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: doc.title,
      description: doc.description,
      url: absUrl(doc.path),
      siteName: site.name,
      type: doc.kind === "guide" ? "article" : "website",
      locale: "en_US",
    },
    other: {
      "geo.region": "US-MO",
      "geo.placename": doc.geoName,
    },
  };
}
