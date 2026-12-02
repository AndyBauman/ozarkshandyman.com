import Link from "next/link";
import { footerTowns, townBySlug } from "@/lib/towns";
import { footerServices, serviceBySlug, serviceHref } from "@/lib/services";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-name">{site.name}</p>
          <p>{site.description}</p>
        </div>
        <div>
          <p className="footer-label">Services</p>
          <ul>
            {footerServices.map((slug) => (
              <li key={slug}>
                <Link href={serviceHref(slug)}>{serviceBySlug[slug].name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Towns</p>
          <ul>
            {footerTowns.map((slug) => (
              <li key={slug}>
                <Link href={`/areas/${slug}/`}>{townBySlug[slug].name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Site</p>
          <ul>
            <li>
              <Link href="/how-it-works/">How it works</Link>
            </li>
            <li>
              <Link href="/our-work/">Typical projects</Link>
            </li>
            <li>
              <Link href="/reviews/">Reviews</Link>
            </li>
            <li>
              <Link href="/about/">About</Link>
            </li>
            <li>
              <Link href="/contact/">Request an estimate</Link>
            </li>
            <li>
              <Link href="/privacy/">Privacy</Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        Electrical, plumbing, gas, HVAC and structural work that needs a licensed trade or a city permit is referred to a licensed contractor.
      </p>
    </footer>
  );
}
