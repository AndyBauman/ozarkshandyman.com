import type { PhotoKey } from "./images";
import type { Faq } from "./town-types";

export type ServiceInfo = {
  slug: string;
  name: string;
  keyword: string;
  title: string;
  description: string;
  quick: string;
  image: PhotoKey;
  paragraphs: string[];
  included: string[];
  excluded: string[];
  priceFactors: string[];
  compare: { caption: string; headers: [string, string, string]; rows: [string, string, string][] };
  faqs: Faq[];
  related: string[];
  updated: string;
  townSlugs: string[];
};

export type GuideInfo = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  quick: string;
  updated: string;
  published: string;
  image: PhotoKey;
  sections: { h2: string; paragraphs: string[] }[];
  table?: { caption: string; headers: string[]; rows: string[][] };
  faqs: Faq[];
  serviceSlugs: string[];
  sourceIds: string[];
};

export type Block =
  | { type: "quick"; text: string }
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: "faq"; items: Faq[] }
  | { type: "links"; title: string; links: { href: string; label: string }[] }
  | { type: "sources"; ids: string[] }
  | { type: "scope" }
  | { type: "steps" }
  | { type: "form"; city?: string; service?: string; heading: string };

export type Doc = {
  path: string;
  title: string;
  description: string;
  h1: string;
  kind: "home" | "service" | "service-index" | "town" | "town-index" | "combo" | "county" | "guide" | "guide-index" | "page";
  updated: string;
  crumbs: { name: string; href: string }[];
  blocks: Block[];
  image?: PhotoKey;
  geoName: string;
  noindex?: boolean;
  schema: "home" | "service" | "town" | "combo" | "guide" | "page";
  serviceSlug?: string;
  townSlug?: string;
};
