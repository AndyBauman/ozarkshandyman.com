import { allDocs } from "@/lib/pages";
import { absUrl, site } from "@/lib/site";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Ozarks Handyman estimates small home repairs from photos for Springfield, Missouri and nearby Ozarks towns. Electrical, plumbing, gas, HVAC, and structural work that needs a licensed trade or a city permit is referred to a licensed contractor.",
    "",
    "Contact is the estimate form. There is no published phone number.",
    "",
    "## Pages",
    ...allDocs()
      .filter((doc) => !doc.noindex)
      .map((doc) => `- [${doc.h1}](${absUrl(doc.path)}): ${doc.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
