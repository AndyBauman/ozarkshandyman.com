import { readFileSync } from "node:fs";

const required = [
  "/",
  "/services/",
  "/areas/",
  "/about/",
  "/reviews/",
  "/our-work/",
  "/faq/",
  "/contact/",
  "/privacy/",
  "/thank-you/",
  "/services/drywall-repair/",
  "/services/door-repair/",
  "/services/fence-repair/",
  "/services/deck-repair/",
  "/services/punch-list/",
  "/services/rental-property-repairs/",
  "/services/small-home-repairs/",
  "/services/trim-molding/",
  "/services/cabinet-repair/",
  "/services/tile-backsplash/",
  "/services/caulking-weather-sealing/",
  "/services/tv-mounting-fixtures/",
  "/services/custom-shelving-carpentry/",
  "/services/pre-sale-home-prep/",
  "/services/estate-maintenance/",
  "/services/gutter-repair/",
  "/services/screen-repair/",
  "/services/interior-paint-touchups/",
  "/areas/springfield/",
  "/areas/nixa/",
  "/areas/ozark/",
  "/areas/republic/",
  "/areas/battlefield/",
  "/areas/willard/",
  "/areas/strafford/",
  "/areas/rogersville/",
  "/areas/marshfield/",
  "/areas/clever/",
  "/areas/rountree/",
  "/areas/phelps-grove/",
  "/areas/fremont-hills/",
  "/areas/southern-hills/",
  "/areas/brentwood/",
  "/areas/roberson/",
  "/areas/doling-park/",
  "/areas/grant-beach/",
  "/areas/walnut-street/",
  "/areas/woodhurst/",
  "/areas/del-lago/",
  "/areas/highland-springs/",
  "/areas/spring-creek/",
  "/areas/wilson-creek/",
];

const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8")) as {
  routes?: Record<string, unknown>;
};

function normalize(path: string): string {
  if (path === "/") return "/";
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return withSlash;
}

const routes = new Set(Object.keys(manifest.routes || {}).map(normalize));
const missing = required.filter((path) => !routes.has(path));
if (missing.length) {
  console.error("Missing legacy URLs:");
  missing.forEach((path) => console.error(path));
  process.exit(1);
}
console.log(`Legacy URLs present: ${required.length}`);
