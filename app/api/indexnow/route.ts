import { allDocs } from "@/lib/pages";
import { absUrl, site } from "@/lib/site";

export async function POST(request: Request) {
  if (request.headers.get("x-indexnow-key") !== site.indexNowKey) {
    return Response.json({ ok: false }, { status: 401 });
  }
  const urlList = allDocs()
    .filter((doc) => !doc.noindex)
    .map((doc) => absUrl(doc.path));
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      host: "ozarkshandyman.com",
      key: site.indexNowKey,
      keyLocation: `${site.url}/${site.indexNowKey}.txt`,
      urlList,
    }),
  });
  const body = await response.text();
  return Response.json({ ok: response.ok, status: response.status, body, count: urlList.length });
}
