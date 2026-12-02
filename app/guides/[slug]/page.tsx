import type { Metadata } from "next";
import { DocPage } from "@/components/DocPage";
import { guides } from "@/lib/guides";
import { metadataFor } from "@/lib/meta";
import { requireDoc } from "@/lib/pages";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return metadataFor(requireDoc(`/guides/${slug}/`));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <DocPage doc={requireDoc(`/guides/${slug}/`)} />;
}
