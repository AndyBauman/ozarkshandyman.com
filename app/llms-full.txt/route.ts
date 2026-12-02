import { allDocs } from "@/lib/pages";
import { absUrl, scopeLine, site } from "@/lib/site";

export function GET() {
  const chunks = [`# ${site.name}`, "", site.description, "", scopeLine, ""];
  for (const doc of allDocs()) {
    if (doc.noindex) continue;
    chunks.push(`## ${doc.h1}`, absUrl(doc.path), "");
    for (const block of doc.blocks) {
      if (block.type === "quick" || block.type === "p" || block.type === "h2") chunks.push(block.text, "");
      if (block.type === "faq") {
        for (const faq of block.items) chunks.push(`Q: ${faq.q}`, `A: ${faq.a}`, "");
      }
    }
  }
  return new Response(chunks.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
