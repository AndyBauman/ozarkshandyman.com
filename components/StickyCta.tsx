import { site } from "@/lib/site";

export function StickyCta() {
  return (
    <div className="sticky-cta">
      <a href="/contact/#estimate">Request estimate</a>
      {site.phone ? <a href={`tel:${site.phone}`}>Call</a> : null}
    </div>
  );
}
