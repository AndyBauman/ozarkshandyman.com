import { allDocs } from "../lib/pages";
import { pageGraph } from "../lib/schema";
import { scopeLine } from "../lib/site";
import { footerServices, serviceHref } from "../lib/services";
import { footerTowns } from "../lib/towns";
import type { Doc } from "../lib/content-types";

function words(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function docWords(doc: Doc): number {
  let count = words(doc.h1);
  for (const block of doc.blocks) {
    if (block.type === "quick" || block.type === "h2" || block.type === "p") count += words(block.text);
    if (block.type === "ul") count += block.items.reduce((sum, item) => sum + words(item), 0);
    if (block.type === "table") {
      count += words(block.caption);
      count += block.headers.reduce((sum, item) => sum + words(item), 0);
      count += block.rows.flat().reduce((sum, item) => sum + words(item), 0);
    }
    if (block.type === "faq") count += block.items.reduce((sum, item) => sum + words(item.q) + words(item.a), 0);
    if (block.type === "links") count += words(block.title) + block.links.reduce((sum, link) => sum + words(link.label), 0);
    if (block.type === "sources") count += block.ids.length;
    if (block.type === "scope") count += words(scopeLine);
    if (block.type === "steps") count += 24;
    if (block.type === "form") count += words(block.heading);
  }
  return count;
}

function paragraphText(doc: Doc): string {
  return doc.blocks
    .filter((block) => block.type === "p")
    .map((block) => (block.type === "p" ? block.text : ""))
    .join(" ");
}

function shingles(text: string): Set<string> {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const set = new Set<string>();
  for (let index = 0; index <= tokens.length - 5; index += 1) set.add(tokens.slice(index, index + 5).join(" "));
  return set;
}

function jaccard(left: Set<string>, right: Set<string>): number {
  let intersection = 0;
  for (const item of left) if (right.has(item)) intersection += 1;
  const union = left.size + right.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

const docs = allDocs();
const errors: string[] = [];
const titles = new Map<string, string>();
const descriptions = new Map<string, string>();
const paths = new Set(docs.map((doc) => doc.path));
const floors: Record<string, number> = { home: 1500, service: 1200, town: 800, combo: 500, guide: 1500 };

const extraLinks = [
  ...footerServices.map(serviceHref),
  ...footerTowns.map((slug) => `/areas/${slug}/`),
  "/how-it-works/",
  "/our-work/",
  "/reviews/",
  "/about/",
  "/contact/",
  "/privacy/",
  "/services/",
  "/areas/",
  "/guides/",
  "/faq/",
];

for (const href of extraLinks) {
  if (!paths.has(href)) errors.push(`Broken footer or header link ${href}`);
}

const faqSeen = new Map<string, string>();

for (const doc of docs) {
  if (doc.title.length > 60) errors.push(`Title ${doc.title.length} > 60 on ${doc.path}: ${doc.title}`);
  if (doc.description.length > 160) errors.push(`Description ${doc.description.length} > 160 on ${doc.path}`);
  if (doc.description.length < 140 && doc.path !== "/thank-you/") errors.push(`Description ${doc.description.length} < 140 on ${doc.path}`);
  if (!doc.path.endsWith("/") && doc.path !== "/") errors.push(`Canonical path needs a trailing slash: ${doc.path}`);
  if (titles.has(doc.title)) errors.push(`Duplicate title on ${doc.path} and ${titles.get(doc.title)}`);
  titles.set(doc.title, doc.path);
  if (descriptions.has(doc.description)) errors.push(`Duplicate description on ${doc.path} and ${descriptions.get(doc.description)}`);
  descriptions.set(doc.description, doc.path);
  const floor = floors[doc.kind];
  if (floor && docWords(doc) < floor) errors.push(`${doc.path} has ${docWords(doc)} words, needs ${floor}`);
  if (doc.kind === "service" || doc.kind === "town" || doc.kind === "guide") {
    const quick = doc.blocks.find((block) => block.type === "quick");
    const count = quick && quick.type === "quick" ? words(quick.text) : 0;
    if (count < 40 || count > 60) errors.push(`Quick answer ${count} words on ${doc.path}`);
  }
  for (const block of doc.blocks) {
    if (block.type === "links") {
      for (const link of block.links) {
        if (link.href.startsWith("/") && !paths.has(link.href)) errors.push(`Broken link ${link.href} on ${doc.path}`);
      }
    }
    if (block.type === "faq" && doc.path !== "/faq/") {
      for (const faq of block.items) {
        const key = `${faq.q} ${faq.a}`;
        const prior = faqSeen.get(key);
        if (prior) errors.push(`Duplicate FAQ on ${doc.path} and ${prior}: ${faq.q}`);
        faqSeen.set(key, doc.path);
      }
    }
  }
  for (const crumb of doc.crumbs) {
    if (!paths.has(crumb.href)) errors.push(`Broken crumb ${crumb.href} on ${doc.path}`);
  }
  const graph = pageGraph(doc) as { "@graph"?: { "@type"?: string; mainEntity?: { name?: string; acceptedAnswer?: { text?: string } }[] }[] };
  const faqNode = graph["@graph"]?.find((node) => node["@type"] === "FAQPage");
  const visible = doc.blocks.filter((block) => block.type === "faq").flatMap((block) => (block.type === "faq" ? block.items : []));
  const schemaFaqs = Array.isArray(faqNode?.mainEntity)
    ? faqNode.mainEntity.map((question) => `${question.name} ${question.acceptedAnswer?.text}`)
    : [];
  const visibleKeys = visible.map((faq) => `${faq.q} ${faq.a}`);
  if (schemaFaqs.join("\n") !== visibleKeys.join("\n")) errors.push(`FAQ schema does not match visible FAQs on ${doc.path}`);
}

const towns = docs.filter((doc) => doc.kind === "town");
const townShingles = towns.map((doc) => ({ path: doc.path, set: shingles(paragraphText(doc)) }));
for (let left = 0; left < townShingles.length; left += 1) {
  for (let right = left + 1; right < townShingles.length; right += 1) {
    const score = jaccard(townShingles[left].set, townShingles[right].set);
    if (score > 0.4) errors.push(`Town overlap ${score.toFixed(2)} between ${townShingles[left].path} and ${townShingles[right].path}`);
  }
}

if (errors.length) {
  const groups = new Map<string, number>();
  for (const error of errors) {
    const key = error.startsWith("Description")
      ? error.includes(">")
        ? "description long"
        : "description short"
      : error.startsWith("Title")
        ? "title"
        : error.startsWith("Quick")
          ? "quick"
          : error.includes("words, needs")
            ? "words"
            : error.startsWith("Duplicate title")
              ? "dup title"
              : error.startsWith("Duplicate description")
                ? "dup description"
                : error.startsWith("Duplicate FAQ")
                  ? "dup faq"
                  : error.startsWith("Town overlap")
                    ? "shingle"
                    : error.startsWith("Broken")
                      ? "link"
                      : error.startsWith("FAQ schema")
                        ? "faq schema"
                        : "other";
    groups.set(key, (groups.get(key) || 0) + 1);
  }
  console.error([...groups.entries()].map(([key, count]) => `${key}: ${count}`).join("\n"));
  console.error(errors.join("\n"));
  console.error(`${errors.length} SEO checks failed`);
  process.exit(1);
}
console.log(`SEO checks passed for ${docs.length} pages`);
