import { ImageResponse } from "next/og";
import { OgCard } from "@/components/OgCard";
import { guides } from "@/lib/guides";
import { guideDoc } from "@/lib/pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return new ImageResponse(<OgCard title={guideDoc(slug).h1} />, { ...size });
}
