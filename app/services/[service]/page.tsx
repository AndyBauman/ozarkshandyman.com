import type { Metadata } from "next";
import { DocPage } from "@/components/DocPage";
import { metadataFor } from "@/lib/meta";
import { requireDoc } from "@/lib/pages";
import { services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service } = await params;
  return metadataFor(requireDoc(`/services/${service}/`));
}

export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  return <DocPage doc={requireDoc(`/services/${service}/`)} />;
}
