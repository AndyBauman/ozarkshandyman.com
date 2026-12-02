import type { Metadata } from "next";
import { DocPage } from "@/components/DocPage";
import { counties } from "@/lib/counties";
import { metadataFor } from "@/lib/meta";
import { requireDoc } from "@/lib/pages";

export function generateStaticParams() {
  return counties.map((county) => ({ county: county.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ county: string }> }): Promise<Metadata> {
  const { county } = await params;
  return metadataFor(requireDoc(`/counties/${county}/`));
}

export default async function Page({ params }: { params: Promise<{ county: string }> }) {
  const { county } = await params;
  return <DocPage doc={requireDoc(`/counties/${county}/`)} />;
}
