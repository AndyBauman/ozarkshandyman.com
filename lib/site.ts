export const site = {
  name: "Ozarks Handyman",
  url: "https://ozarkshandyman.com",
  tagline: "Small repairs and punch lists for Springfield and the Ozarks",
  description:
    "Ozarks Handyman handles small home repairs, punch lists, and exterior upkeep for homeowners and landlords in Springfield, Missouri and nearby Ozarks towns.",
  phone: "",
  email: "",
  leadToEmail: "balcodesign@gmail.com",
  serviceArea:
    "Springfield and nearby towns in Greene, Christian, Webster, Polk, Lawrence, Stone, Taney, and Dallas counties.",
  statcounter: { project: 13335412, security: "9c65a881" },
  indexNowKey: "7f3c9a2e1b8d4c6f0a5e9d2b7c4f1a83",
  freeEstimates: false,
  sameDay: false,
  responsePromise: false,
  priceRange: "$$",
  businessId: "https://ozarkshandyman.com/#business",
  websiteId: "https://ozarkshandyman.com/#website",
  updated: "2026-12-01",
} as const;

export const scopeLine =
  "Electrical, plumbing, gas, HVAC and structural work that needs a licensed trade or a city permit is referred to a licensed contractor.";

export const processSteps = [
  "Send your list and photos.",
  "We review it and reply by email.",
  "You get a clear estimate before any work is scheduled.",
  "The work is done and checked.",
] as const;

export function absUrl(path: string): string {
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  if (withSlash === "/") return `${site.url}/`;
  return `${site.url}${withSlash.startsWith("/") ? withSlash : `/${withSlash}`}`;
}
