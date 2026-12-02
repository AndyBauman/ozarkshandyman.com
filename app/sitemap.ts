import type { MetadataRoute } from "next";
import { allDocs } from "@/lib/pages";
import { absUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return allDocs()
    .filter((doc) => !doc.noindex)
    .map((doc) => ({
      url: absUrl(doc.path),
      lastModified: doc.updated,
    }));
}
