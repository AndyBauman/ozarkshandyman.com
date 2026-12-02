import { DocView } from "./DocView";
import { JsonLd } from "./JsonLd";
import type { Doc } from "@/lib/content-types";
import { pageGraph } from "@/lib/schema";

export function DocPage({ doc }: { doc: Doc }) {
  return (
    <>
      <JsonLd data={pageGraph(doc)} />
      <DocView doc={doc} />
    </>
  );
}
