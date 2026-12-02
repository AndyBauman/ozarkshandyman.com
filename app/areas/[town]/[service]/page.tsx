import type { Metadata } from "next";
import { DocPage } from "@/components/DocPage";
import { metadataFor } from "@/lib/meta";
import { allCombos, requireDoc } from "@/lib/pages";

export function generateStaticParams() {
  return allCombos().map((combo) => ({ town: combo.town, service: combo.service }));
}

export async function generateMetadata({ params }: { params: Promise<{ town: string; service: string }> }): Promise<Metadata> {
  const { town, service } = await params;
  return metadataFor(requireDoc(`/areas/${town}/${service}/`));
}

export default async function Page({ params }: { params: Promise<{ town: string; service: string }> }) {
  const { town, service } = await params;
  return <DocPage doc={requireDoc(`/areas/${town}/${service}/`)} />;
}
