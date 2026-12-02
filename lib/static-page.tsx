import { DocPage } from "@/components/DocPage";
import { metadataFor } from "@/lib/meta";
import { requireDoc } from "@/lib/pages";

export function staticPage(path: string) {
  const doc = requireDoc(path);
  return { metadata: metadataFor(doc), page: <DocPage doc={doc} /> };
}
