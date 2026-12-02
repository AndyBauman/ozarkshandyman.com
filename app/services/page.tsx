import { DocPage } from "@/components/DocPage";
import { metadataFor } from "@/lib/meta";
import { requireDoc } from "@/lib/pages";

const doc = requireDoc("/services/");
export const metadata = metadataFor(doc);

export default function Page() {
  return <DocPage doc={doc} />;
}
