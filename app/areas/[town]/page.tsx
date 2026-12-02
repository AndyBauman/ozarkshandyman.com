import type { Metadata } from "next";
import { DocPage } from "@/components/DocPage";
import { metadataFor } from "@/lib/meta";
import { requireDoc } from "@/lib/pages";
import { towns } from "@/lib/towns";

export function generateStaticParams() {
  return towns.map((town) => ({ town: town.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ town: string }> }): Promise<Metadata> {
  const { town } = await params;
  return metadataFor(requireDoc(`/areas/${town}/`));
}

export default async function Page({ params }: { params: Promise<{ town: string }> }) {
  const { town } = await params;
  return <DocPage doc={requireDoc(`/areas/${town}/`)} />;
}
