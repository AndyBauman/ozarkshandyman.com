import { allDocs } from "../lib/pages";
import { absUrl, site } from "../lib/site";

async function main() {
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
  console.log(response.status, body, urlList.length);
  if (!response.ok) process.exit(1);
}

main();
