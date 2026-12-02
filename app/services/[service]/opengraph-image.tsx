import { ImageResponse } from "next/og";
import { OgCard } from "@/components/OgCard";
import { serviceDoc } from "@/lib/pages";
import { services } from "@/lib/services";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((service) => ({ service: service.slug }));
}

export default async function Image({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const doc = serviceDoc(service);
  return new ImageResponse(<OgCard title={doc.h1} />, { ...size });
}
