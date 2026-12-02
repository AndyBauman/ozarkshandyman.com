import { servicesA } from "./services-a";
import { servicesB } from "./services-b";
import { servicesC } from "./services-c";
import { servicesD } from "./services-d";
import type { ServiceInfo } from "./content-types";

export const services: ServiceInfo[] = [...servicesA, ...servicesB, ...servicesC, ...servicesD];

export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]));

export const footerServices = [
  "window-repair",
  "gutter-cleaning",
  "pressure-washing",
  "bathroom-updates",
  "kitchen-updates",
  "siding-repair",
  "gutter-repair",
  "fence-repair",
];

export function serviceHref(slug: string): string {
  return `/services/${slug}/`;
}
