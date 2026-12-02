import { ImageResponse } from "next/og";
import { OgCard } from "@/components/OgCard";
import { townDoc } from "@/lib/pages";
import { towns } from "@/lib/towns";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return towns.map((town) => ({ town: town.slug }));
}

export default async function Image({ params }: { params: Promise<{ town: string }> }) {
  const { town } = await params;
  return new ImageResponse(<OgCard title={townDoc(town).h1} />, { ...size });
}
