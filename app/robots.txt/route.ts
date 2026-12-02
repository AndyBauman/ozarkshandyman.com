import { site } from "@/lib/site";

const bots = ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];

export function GET() {
  const body = bots.map((bot) => `User-agent: ${bot}\nAllow: /`).join("\n\n") + `\n\nSitemap: ${site.url}/sitemap.xml\n`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
