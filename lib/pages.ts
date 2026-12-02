import { counties, countyBySlug } from "./counties";
import type { Block, Doc } from "./content-types";
import { guides, guideBySlug } from "./guides";
import { homeFaqs, homeParagraphs } from "./home";
import { photos } from "./images";
import { scopeLine, processSteps, site } from "./site";
import { serviceBySlug, serviceHref, services } from "./services";
import { requireTownDeep, townDeep } from "./town-deep";
import { footerTowns, townBySlug, towns } from "./towns";
import type { Faq } from "./town-types";

export const priorityTowns = ["springfield", "nixa", "ozark", "republic", "branson", "willard", "marshfield", "bolivar"];
export const priorityServices = [
  "window-repair",
  "gutter-cleaning",
  "pressure-washing",
  "gutter-repair",
  "siding-repair",
  "fence-repair",
  "deck-repair",
  "drywall-repair",
  "door-repair",
  "small-home-repairs",
];

const permitSources = ["springfield-bds", "greene-building", "christian-building"];

function townTitle(name: string): string {
  const title = `Handyman in ${name}, MO | Repairs & Small Jobs`;
  return title.length <= 60 ? title : `Handyman in ${name}, MO | Small Repairs`;
}

function clampDescription(text: string, unique: string): string {
  const ending = " Send photos for an estimate.";
  let core = text.replace(/\s+/g, " ").trim().replace(/\s*Send photos for an estimate\.?$/i, "").replace(/[.\s]+$/, "");
  const extras = [unique, "Local repair notes are on this page", "The scope is written out before work is scheduled"];
  for (const extra of extras) {
    if (`${core}.${ending}`.length >= 140) break;
    core = `${core}. ${extra}`.replace(/\s+/g, " ").trim().replace(/\.+$/, "");
  }
  const maxCore = 155 - ending.length;
  if (core.length > maxCore) core = core.slice(0, maxCore).replace(/\s+\S*$/, "").replace(/[,:;]+$/, "");
  let value = `${core}.${ending}`;
  if (value.length > 160) value = `${value.slice(0, 156).replace(/\s+\S*$/, "")}.`;
  if (value.length < 140) value = `${value.replace(/\.+$/, "")}. Ask with photos.`;
  if (value.length > 160) value = value.slice(0, 160);
  return value;
}

function fitQuick(text: string, place: string): string {
  let parts = text.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (parts.length < 40) {
    parts = parts.concat(
      `Send photos of the ${place} house and the list. The email reply is an estimate before any work is scheduled.`.split(" "),
    );
  }
  if (parts.length < 40) parts = parts.concat("Small jobs and punch lists are welcome in the same note.".split(" "));
  if (parts.length > 60) parts = parts.slice(0, 60);
  const sentence = parts.join(" ");
  return /[.!?]$/.test(sentence) ? sentence : `${sentence}.`;
}

function finalize(doc: Doc): Doc {
  const place = doc.geoName.replace(", Missouri", "");
  const blocks = doc.blocks.map((block) =>
    block.type === "quick" && (doc.kind === "service" || doc.kind === "town" || doc.kind === "guide")
      ? { ...block, text: fitQuick(block.text, place) }
      : block,
  );
  return { ...doc, blocks, description: clampDescription(doc.description, doc.h1) };
}

export function comboPath(town: string, service: string): string {
  return `/areas/${town}/${service}/`;
}

export function allCombos(): { town: string; service: string }[] {
  const combos: { town: string; service: string }[] = [];
  for (const town of priorityTowns) {
    const deep = requireTownDeep(town);
    for (const service of priorityServices) {
      if (deep.angles?.[service]) combos.push({ town, service });
    }
  }
  return combos;
}

function links(title: string, pairs: { href: string; label: string }[]): Block {
  return { type: "links", title, links: pairs };
}

export function homeDoc(): Doc {
  const blocks: Block[] = [
    { type: "quick", text: site.description + " Send a list and photos. We reply by email with a clear estimate before any work is scheduled." },
    { type: "h2", text: "What does a handyman in Springfield, MO actually fix?" },
    ...homeParagraphs.map((text) => ({ type: "p" as const, text })),
    { type: "h2", text: "Which repairs can you send photos for?" },
    {
      type: "ul",
      items: services.map((service) => `${service.name}: ${service.quick.split(". ").slice(0, 1)[0]}.`),
    },
    links(
      "Services",
      services.map((service) => ({ href: serviceHref(service.slug), label: service.name })),
    ),
    { type: "h2", text: "Which Ozarks towns are on this site?" },
    {
      type: "p",
      text: "Every town page has its own housing notes, landmarks, and repair reasons. Drive times are computed from downtown Springfield, not copied from a brochure.",
    },
    links(
      "Towns",
      towns.map((town) => ({ href: `/areas/${town.slug}/`, label: town.name })),
    ),
    { type: "h2", text: "How does an estimate work?" },
    { type: "steps" },
    { type: "scope" },
    { type: "h2", text: "Questions people ask before they send a list" },
    { type: "faq", items: homeFaqs },
    { type: "form", heading: "Send the Springfield list", city: "Springfield", service: "" },
    { type: "sources", ids: permitSources.concat(["nws-sgf", "ozarks-wiki"]) },
  ];
  return {
    path: "/",
    title: "Handyman Springfield MO | Ozarks Handyman",
    description:
      "Handyman services in Springfield, MO for punch lists, doors, gutters, and small repairs across the Ozarks. Send photos for an estimate.",
    h1: "Handyman services in Springfield, MO",
    kind: "home",
    updated: site.updated,
    crumbs: [{ name: "Home", href: "/" }],
    blocks,
    image: "hills",
    geoName: "Springfield, Missouri",
    schema: "home",
  };
}

export function serviceIndexDoc(): Doc {
  return {
    path: "/services/",
    title: "Handyman Services Springfield MO | Ozarks",
    description:
      "Handyman services in Springfield, MO, from window and gutter repair to punch lists and small updates. Scope is listed on each page. Send photos for an estimate.",
    h1: "Handyman services in Springfield and the Ozarks",
    kind: "service-index",
    updated: site.updated,
    crumbs: [
      { name: "Home", href: "/" },
      { name: "Services", href: "/services/" },
    ],
    image: "detail",
    geoName: "Springfield, Missouri",
    schema: "page",
    blocks: [
      {
        type: "quick",
        text: "These are the repair types Ozarks Handyman estimates from photos. Each page states what is included and what is referred to a licensed trade. Pick the closest match, or send a mixed list and name the town.",
      },
      {
        type: "p",
        text: "Window repair, gutter cleaning, pressure washing, siding, doors, drywall, fences, and decks are the searches with the most local demand. Bathroom and kitchen pages are updates that keep the existing plumbing, not full remodels.",
      },
      ...services.map((service) => ({ type: "p" as const, text: `${service.name}. ${service.quick}` })),
      links(
        "All services",
        services.map((service) => ({ href: serviceHref(service.slug), label: service.name })),
      ),
      { type: "scope" },
      { type: "form", heading: "Not sure which service?", city: "Springfield" },
    ],
  };
}

export function serviceDoc(slug: string): Doc {
  const service = serviceBySlug[slug];
  if (!service) throw new Error(slug);
  const townLinks = service.townSlugs.map((town) => {
    const record = townBySlug[town];
    const href = service.townSlugs.includes(town) && priorityTowns.includes(town) && priorityServices.includes(slug) && requireTownDeep(town).angles?.[slug]
      ? comboPath(town, slug)
      : `/areas/${town}/`;
    return { href, label: `${service.name} notes for ${record.name}` };
  });
  return {
    path: serviceHref(slug),
    title: service.title,
    description: service.description,
    h1: service.keyword,
    kind: "service",
    updated: service.updated,
    crumbs: [
      { name: "Home", href: "/" },
      { name: "Services", href: "/services/" },
      { name: service.name, href: serviceHref(slug) },
    ],
    image: service.image,
    geoName: "Springfield, Missouri",
    schema: "service",
    serviceSlug: slug,
    blocks: [
      { type: "quick", text: service.quick },
      { type: "h2", text: `What does ${service.name.toLowerCase()} include?` },
      ...service.paragraphs.map((text) => ({ type: "p" as const, text })),
      { type: "ul", items: service.included },
      { type: "h2", text: "What is out of scope?" },
      { type: "ul", items: service.excluded },
      { type: "p", text: scopeLine },
      { type: "h2", text: "What changes the estimate?" },
      { type: "ul", items: service.priceFactors },
      { type: "table", caption: service.compare.caption, headers: [...service.compare.headers], rows: service.compare.rows.map((row) => [...row]) },
      { type: "h2", text: `How does ${service.name.toLowerCase()} change by town?` },
      ...service.townSlugs.map((townSlug) => {
        const town = townBySlug[townSlug];
        const deep = requireTownDeep(townSlug);
        const angle = deep.angles?.[slug];
        const text = angle
          ? `${town.name}: ${angle} ${deep.housingEra}`
          : `${town.name}: ${deep.housingEra} ${deep.repairs[0].name} is common here because ${deep.repairs[0].reason}`;
        return { type: "p" as const, text };
      }),
      { type: "h2", text: "Which towns have a page for this?" },
      {
        type: "p",
        text: `The same repair shows up differently in Springfield bungalows, Nixa builder houses, Ozark hillside lots, Republic fences, Willard acreage, and Branson lake-country homes. Use the town link if you want the local notes, and still put your street in the form.`,
      },
      links("Town notes", townLinks),
      links(
        "Related repairs",
        service.related.map((related) => ({ href: serviceHref(related), label: serviceBySlug[related].name })),
      ),
      { type: "steps" },
      { type: "h2", text: `What should a ${service.name.toLowerCase()} email include?` },
      {
        type: "p",
        text: `Write the town first, then the rooms, then ${service.name.toLowerCase()} in plain language. A useful note for houses in ${service.townSlugs.map((slug) => townBySlug[slug].name).join(", ")} says whether someone will be there, whether a gate or an alley is the way in, and whether the item is on a second floor. Photograph the whole area and a close-up of the failure. If you already know a part is special-order, say that in the first lines. The estimate cannot be honest from a city name alone, and it should not assume a remodel you did not ask for.`,
      },
      {
        type: "p",
        text: `The reply separates work that fits this page from work that does not. ${service.excluded[0]} ${service.excluded[1] || ""} Those limits are the same in Springfield as they are in the other towns linked here. ${scopeLine} If the photo shows rot, a failed connection, or a wet wall, the email will say so instead of pricing a patch that will not hold. Number every extra item so a punch list does not hide inside one sentence.`,
      },
      {
        type: "p",
        text: `Materials are named when they are obvious from the photos and left open when they are not. Access changes the time: a clear driveway is not a fenced back yard, and a vacant rental is not an occupied house. There is no same-day claim and no promised number of hours for the reply. You get a clear estimate before any ${service.name.toLowerCase()} work is scheduled, and the finished check is against that list.`,
      },
      { type: "h2", text: `${service.name} questions` },
      { type: "faq", items: service.faqs },
      { type: "form", heading: `Request a ${service.name.toLowerCase()} estimate`, service: service.name, city: "Springfield" },
      { type: "sources", ids: permitSources },
    ],
  };
}

export function areasIndexDoc(): Doc {
  return {
    path: "/areas/",
    title: "Handyman Areas near Springfield, MO",
    description:
      "Handyman areas around Springfield, MO, including Nixa, Ozark, Republic, Branson, and smaller Ozarks towns. Each page has local repair notes. Send photos for an estimate.",
    h1: "Towns and neighborhoods we estimate in",
    kind: "town-index",
    updated: site.updated,
    crumbs: [
      { name: "Home", href: "/" },
      { name: "Areas", href: "/areas/" },
    ],
    image: "hills",
    geoName: "Springfield, Missouri",
    schema: "page",
    blocks: [
      {
        type: "quick",
        text: "These pages cover real towns and neighborhoods around Springfield. Drive times are computed from downtown. Housing notes and repair reasons are written for that place, including corrections where an older label was wrong.",
      },
      ...towns.map((town) => ({
        type: "p" as const,
        text: `${town.name} (${town.type === "city" ? "city" : "area"}, ${countyBySlug[town.county].name}). About ${town.driveMinutes} minutes from downtown Springfield by the computed road estimate. ${requireTownDeep(town.slug).housingEra}`,
      })),
      links(
        "Open a town page",
        towns.map((town) => ({ href: `/areas/${town.slug}/`, label: town.name })),
      ),
      links(
        "Counties",
        counties.map((county) => ({ href: `/counties/${county.slug}/`, label: county.name })),
      ),
    ],
  };
}

export function townDoc(slug: string): Doc {
  const town = townBySlug[slug];
  const deep = requireTownDeep(slug);
  const county = countyBySlug[town.county];
  const faqs: Faq[] = deep.faqs;
  return {
    path: `/areas/${slug}/`,
    title: townTitle(town.name),
    description: `Handyman repairs in ${town.name}, MO. ${deep.quick}`,
    h1: `Handyman in ${town.name}, MO`,
    kind: "town",
    updated: "2026-12-01",
    crumbs: [
      { name: "Home", href: "/" },
      { name: "Areas", href: "/areas/" },
      { name: town.name, href: `/areas/${slug}/` },
    ],
    image: town.photo,
    geoName: `${town.name}, Missouri`,
    schema: "town",
    townSlug: slug,
    blocks: [
      { type: "quick", text: fitQuick(deep.quick, town.name) },
      { type: "h2", text: `What kind of houses are in ${town.name}?` },
      { type: "p", text: deep.housingEra },
      ...deep.paragraphs.map((text) => ({ type: "p" as const, text })),
      { type: "h2", text: `Which landmarks help locate ${town.name}?` },
      { type: "ul", items: deep.landmarks },
      {
        type: "p",
        text: `${town.name} is about ${town.driveMinutes} minutes from downtown Springfield using a computed road estimate from Park Central Square. It is a planning figure, not a live traffic time. The point sits at ${town.lat.toFixed(3)}, ${town.lng.toFixed(3)}.`,
      },
      { type: "h2", text: `What repairs come up in ${town.name}, and why?` },
      ...deep.repairs.map((repair) => ({ type: "p" as const, text: `${repair.name} in ${town.name}: ${repair.reason}` })),
      { type: "scope" },
      { type: "h2", text: `Which repairs can be estimated in ${town.name}?` },
      links(
        "Services",
        services.map((service) => ({
          href: priorityServices.includes(service.slug) && priorityTowns.includes(slug) && deep.angles?.[service.slug] ? comboPath(slug, service.slug) : serviceHref(service.slug),
          label: service.name,
        })),
      ),
      links(
        "Nearby",
        town.nearby.map((near) => ({ href: `/areas/${near}/`, label: townBySlug[near].name })),
      ),
      links("County", [{ href: `/counties/${county.slug}/`, label: county.name }]),
      { type: "steps" },
      { type: "h2", text: `How should a ${town.name} list be written?` },
      {
        type: "p",
        text: `Start with ${town.name} and enough street context to plan the trip inside ${county.name}. ${deep.landmarks.join(" ")} A computed drive from downtown Springfield is about ${town.driveMinutes} minutes. That number comes from map coordinates and a road factor. It is a planning figure, not a live traffic promise, and it is not a price.`,
      },
      {
        type: "p",
        text: `${deep.repairs.map((repair) => `If the ${town.name} list includes ${repair.name.toLowerCase()}, photograph it, because ${repair.reason}`).join(" ")} ${scopeLine}`,
      },
      {
        type: "p",
        text: `Small jobs are welcome in ${town.name}. A single door, a short punch list, or one exterior item can be the whole email. Say if the house is vacant, if a landlord is approving the estimate, or if the photos are for a sale. This page does not invent reviews, a license, a street address for the business, or a count of finished jobs.`,
      },
      { type: "h2", text: `${town.name} questions` },
      { type: "faq", items: faqs },
      { type: "form", heading: `Send a ${town.name} list`, city: town.name },
      { type: "sources", ids: county.sourceIds },
    ],
  };
}

export function comboDoc(townSlug: string, serviceSlug: string): Doc {
  const town = townBySlug[townSlug];
  const service = serviceBySlug[serviceSlug];
  const deep = requireTownDeep(townSlug);
  const angle = deep.angles?.[serviceSlug];
  if (!angle) throw new Error(`Missing angle ${townSlug} ${serviceSlug}`);
  const county = countyBySlug[town.county];
  const repair = deep.repairs[priorityServices.indexOf(serviceSlug) % deep.repairs.length];
  const title = `${service.name} in ${town.name}, MO | Ozarks`;
  const faqs: Faq[] = [
    {
      q: `Can you do ${service.name.toLowerCase()} in ${town.name}?`,
      a: `${angle} Send the ${town.name} address and photos before any work is scheduled.`,
    },
    {
      q: `What ${town.name} houses change about ${service.name.toLowerCase()}?`,
      a: `${deep.housingEra} ${repair.name} comes up here because ${repair.reason}`,
    },
    {
      q: `What should ${town.name} photos of ${service.name.toLowerCase()} show?`,
      a: `Show the whole item and a close-up, plus enough of the ${deep.landmarks[0].replace(/\.$/, "")} context only if it explains access. ${service.priceFactors[0]} affects the estimate.`,
    },
    {
      q: `What ${service.name.toLowerCase()} work is referred out in ${town.name}?`,
      a: `${service.excluded[0]}. ${scopeLine} ${county.name} notes are on the county page.`,
    },
  ];
  return {
    path: comboPath(townSlug, serviceSlug),
    title: title.length <= 60 ? title : `${service.name} in ${town.name} | Ozarks`,
    description: `${service.name} in ${town.name}, MO, with local notes on houses and access.`,
    h1: `${service.name} in ${town.name}, MO`,
    kind: "combo",
    updated: "2026-12-01",
    crumbs: [
      { name: "Home", href: "/" },
      { name: town.name, href: `/areas/${townSlug}/` },
      { name: service.name, href: comboPath(townSlug, serviceSlug) },
    ],
    image: service.image,
    geoName: `${town.name}, Missouri`,
    schema: "combo",
    townSlug,
    serviceSlug,
    blocks: [
      {
        type: "quick",
        text: `${service.name} in ${town.name} follows the same scope as the main service page, with local houses in mind. ${angle}`.slice(0, 420),
      },
      { type: "h2", text: `How does ${town.name} change this repair?` },
      { type: "p", text: angle },
      { type: "p", text: deep.paragraphs[0] },
      { type: "p", text: deep.paragraphs[Math.min(2, deep.paragraphs.length - 1)] },
      { type: "p", text: `${repair.name} is a common neighbor to this job in ${town.name} because ${repair.reason}` },
      { type: "h2", text: "What is included, and what is not?" },
      ...service.paragraphs.slice(0, 3).map((text) => ({ type: "p" as const, text })),
      { type: "ul", items: service.included },
      { type: "ul", items: service.excluded },
      { type: "table", caption: service.compare.caption, headers: [...service.compare.headers], rows: service.compare.rows.map((row) => [...row]) },
      { type: "scope" },
      {
        type: "p",
        text: `Computed drive time from downtown Springfield to ${town.name} is about ${town.driveMinutes} minutes. Landmarks: ${deep.landmarks.join(" ")}`,
      },
      links("More", [
        { href: serviceHref(serviceSlug), label: `${service.name} overview` },
        { href: `/areas/${townSlug}/`, label: `${town.name} handyman page` },
        { href: `/counties/${county.slug}/`, label: county.name },
      ]),
      { type: "faq", items: faqs },
      { type: "form", heading: `${service.name} in ${town.name}`, city: town.name, service: service.name },
      { type: "sources", ids: county.sourceIds },
    ],
  };
}

export function countyDoc(slug: string): Doc {
  const county = countyBySlug[slug];
  const inCounty = towns.filter((town) => town.county === slug);
  return {
    path: `/counties/${slug}/`,
    title: `Handyman in ${county.name}, MO | Ozarks`,
    description: `Handyman repairs in ${county.name}, MO, with the permit office and the towns we cover.`,
    h1: `Handyman repairs in ${county.name}`,
    kind: "county",
    updated: "2026-12-01",
    crumbs: [
      { name: "Home", href: "/" },
      { name: "Areas", href: "/areas/" },
      { name: county.name, href: `/counties/${slug}/` },
    ],
    image: "hills",
    geoName: `${county.name}, Missouri`,
    schema: "page",
    blocks: [
      { type: "quick", text: `${county.name} is served town by town, not as one identical page. The county seat is ${county.seat}. ${county.permitNote}` },
      { type: "h2", text: `What housing is typical in ${county.name}?` },
      { type: "p", text: county.housing },
      { type: "h2", text: "Where do permits start?" },
      { type: "p", text: county.permitNote },
      { type: "scope" },
      { type: "h2", text: "Towns on this site" },
      ...inCounty.map((town) => ({ type: "p" as const, text: `${town.name}: ${requireTownDeep(town.slug).housingEra}` })),
      links(
        "Town pages",
        inCounty.map((town) => ({ href: `/areas/${town.slug}/`, label: town.name })),
      ),
      links(
        "Services",
        services.slice(0, 8).map((service) => ({ href: serviceHref(service.slug), label: service.name })),
      ),
      { type: "sources", ids: county.sourceIds },
    ],
  };
}

export function guideIndexDoc(): Doc {
  return {
    path: "/guides/",
    title: "Springfield Handyman Guides | Ozarks",
    description:
      "Guides on Springfield handyman costs, permits, gutters, decks, hail repairs, and punch lists, with sources and limits stated. Send photos for an estimate.",
    h1: "Guides for Springfield and Ozarks repairs",
    kind: "guide-index",
    updated: site.updated,
    crumbs: [
      { name: "Home", href: "/" },
      { name: "Guides", href: "/guides/" },
    ],
    geoName: "Springfield, Missouri",
    schema: "page",
    blocks: [
      { type: "quick", text: "These guides answer a specific repair question for Springfield and nearby towns. They are not our price list and they are not a permit. Each one ends with the services it relates to." },
      ...guides.map((guide) => ({ type: "p" as const, text: `${guide.h1} ${guide.quick}` })),
      links(
        "All guides",
        guides.map((guide) => ({ href: `/guides/${guide.slug}/`, label: guide.h1 })),
      ),
    ],
  };
}

export function guideDoc(slug: string): Doc {
  const guide = guideBySlug[slug];
  const blocks: Block[] = [
    { type: "quick", text: guide.quick },
    ...guide.sections.flatMap((section) => [
      { type: "h2" as const, text: section.h2 },
      ...section.paragraphs.map((text) => ({ type: "p" as const, text })),
    ]),
  ];
  if (guide.table) blocks.push({ type: "table", ...guide.table });
  const primary = guide.serviceSlugs[0];
  blocks.push({ type: "h2", text: "How this shows up in Ozarks towns" });
  for (const townSlug of priorityTowns) {
    const town = townBySlug[townSlug];
    const deep = requireTownDeep(townSlug);
    const angle = deep.angles?.[primary];
    const county = countyBySlug[town.county];
    blocks.push({
      type: "p",
      text: angle
        ? `${town.name}, ${county.name}. ${deep.housingEra} For this guide, the local note is: ${angle} People locate the area by ${deep.landmarks[0].replace(/\.$/, "")}. Computed drive time from downtown Springfield is about ${town.driveMinutes} minutes. That figure is for planning a visit, not a promise about traffic.`
        : `${town.name}, ${county.name}. ${deep.paragraphs[0]} ${deep.paragraphs[1]} A repair that keeps coming up is ${deep.repairs[0].name}, because ${deep.repairs[0].reason} Computed drive time from downtown Springfield is about ${town.driveMinutes} minutes.`,
    });
  }
  blocks.push({
    type: "p",
    text: `Read this guide as a way to sort the list before you email photos. It is not a bid, not a permit, and not a claim about what a repair will do to a sale price or an insurance claim. ${scopeLine} The estimate still comes from the photos of your house, whether that house is in Springfield or in ${townBySlug[priorityTowns[priorityTowns.length - 1]].name}.`,
  });
  blocks.push({
    type: "p",
    text: `${guide.h1} The sections on this page are ${guide.sections.map((section) => section.h2.replace(/\?$/, "")).join("; ")}. None of those sections is a quote. Match the photos to the question in the title, name the town, and number the rooms if the list is mixed. A homeowner, a landlord, and a seller can use the same form. Say which one you are. The reply is an email estimate before any work is scheduled, and the finished check follows that list rather than a project that was never written down.`,
  });
  blocks.push({
    type: "p",
    text: `If the photos are dark, shot through a screen, or missing the whole item, the first reply may ask for another set before a number is useful. That request is still part of the estimate. It is not a site visit, and it is not a promise that every line on a long ${guide.title.toLowerCase()} list will be accepted.`,
  });
  blocks.push(
    { type: "scope" },
    links(
      "Related services",
      guide.serviceSlugs.map((service) => ({ href: serviceHref(service), label: serviceBySlug[service].name })),
    ),
    { type: "faq", items: guide.faqs },
    { type: "form", heading: "Send photos for an estimate", city: "Springfield" },
    { type: "sources", ids: guide.sourceIds },
  );
  return {
    path: `/guides/${slug}/`,
    title: guide.title,
    description: guide.description,
    h1: guide.h1,
    kind: "guide",
    updated: guide.updated,
    crumbs: [
      { name: "Home", href: "/" },
      { name: "Guides", href: "/guides/" },
      { name: guide.h1, href: `/guides/${slug}/` },
    ],
    image: guide.image,
    geoName: "Springfield, Missouri",
    schema: "guide",
    blocks,
  };
}

function page(partial: Omit<Doc, "geoName" | "schema" | "updated"> & { geoName?: string; schema?: Doc["schema"]; updated?: string }): Doc {
  return {
    geoName: "Springfield, Missouri",
    schema: "page",
    updated: site.updated,
    ...partial,
  };
}

export function staticDocs(): Doc[] {
  return [
    page({
      path: "/how-it-works/",
      title: "How an Estimate Works | Ozarks Handyman",
      description:
        "How Ozarks Handyman estimates work: send a list and photos, get a reply by email, approve the scope, then the work is done and checked. Send photos for an estimate.",
      h1: "How an estimate works",
      kind: "page",
      crumbs: [
        { name: "Home", href: "/" },
        { name: "How it works", href: "/how-it-works/" },
      ],
      blocks: [
        { type: "quick", text: "Send the list and photos. We review them and reply by email. You get a clear estimate before any work is scheduled. Then the work on that estimate is done and checked. There is no same-day promise and no advertised response time." },
        { type: "h2", text: "What do you send?" },
        { type: "p", text: "Your name, email, the town, and a numbered list. Photos should show the whole door, gate, wall, or gutter plus a close-up. Phone is optional. Up to four photos can be attached. They are reduced in the browser so the message stays a size the form can send." },
        { type: "p", text: "Say if someone is living there, if a gate code is required for that visit, and if you already bought a part. One person should approve the estimate." },
        { type: "steps" },
        { type: "h2", text: "What does the estimate include?" },
        { type: "p", text: "The items we can actually do, the obvious materials, and travel when the house is outside a short Springfield trip. If a photo shows a licensed trade or a rebuild, that item is named and left off our scope." },
        { type: "scope" },
        { type: "h2", text: "What is not promised?" },
        { type: "ul", items: ["A reply within a set number of hours", "Same-day or 24/7 service", "A free-estimate promotion", "A license, insurance certificate, or review count", "A change to your sale price or insurance claim"] },
        { type: "p", text: "Extra items found on site need a revised estimate before they are added. The finished check is against the list you approved, not against a remodel that was never written down." },
        { type: "form", heading: "Send the list", city: "Springfield" },
      ],
    }),
    page({
      path: "/about/",
      title: "About Ozarks Handyman | Springfield, MO",
      description:
        "Ozarks Handyman does small repairs for Springfield and nearby Ozarks towns. The process is photos, an email estimate, then the work. Send photos for an estimate.",
      h1: "About Ozarks Handyman",
      kind: "page",
      crumbs: [
        { name: "Home", href: "/" },
        { name: "About", href: "/about/" },
      ],
      blocks: [
        { type: "quick", text: site.description },
        { type: "p", text: "The point of the business is to take a clear small-repair list and do that list. It is not a directory, a lead marketplace, or a franchise. It is also not a general contractor for additions, roofs, or trade permits." },
        { type: "p", text: "We do not publish staff names, a street address, a phone number, years in business, or a review total, because those details are not being claimed here. When any of them are real and ready to show, the site can add them without changing the scope of the work." },
        { type: "steps" },
        { type: "scope" },
        { type: "p", text: "Local pages exist so a Nixa builder house is not described as a Rountree bungalow, and so Fremont Hills is labeled as the Christian County city it is. If a page is wrong about a boundary, the useful response is a correction, not a slogan." },
        { type: "form", heading: "Introduce the job", city: "Springfield" },
      ],
    }),
    page({
      path: "/reviews/",
      title: "Reviews | Ozarks Handyman",
      description:
        "Ozarks Handyman publishes reviews only when they are real. None are invented on this page. You can still send photos for an estimate.",
      h1: "Reviews",
      kind: "page",
      crumbs: [
        { name: "Home", href: "/" },
        { name: "Reviews", href: "/reviews/" },
      ],
      blocks: [
        { type: "quick", text: "This page is for real reviews only. There are no invented customers, star counts, or quotes on it. A missing review is not zero stars. It means we are not making one up." },
        { type: "p", text: "If you had work done and want to send a written note, email it with the form and say it is a review. We will not rewrite you into a testimonial you did not write, and we will not post it without a clear yes." },
        { type: "p", text: "The rest of the site stands on scope, process, and local facts instead of a rating badge. That is intentional." },
      ],
    }),
    page({
      path: "/our-work/",
      title: "Typical Handyman Projects | Ozarks",
      description:
        "Typical handyman project scopes for Springfield homes: problem, usual fix, and what changes price. These are examples, not claimed jobs. Send photos for an estimate.",
      h1: "Typical projects",
      kind: "page",
      crumbs: [
        { name: "Home", href: "/" },
        { name: "Typical projects", href: "/our-work/" },
      ],
      blocks: [
        { type: "quick", text: "These are example scopes, not finished jobs, not customer names, and not before-and-after claims. Each one is a problem, a typical fix, and what changes the price. Your estimate comes from your photos." },
        { type: "h2", text: "Example: sticking interior door" },
        { type: "p", text: "Problem: a prehung door rubs in humid weather. Typical fix: longer hinge screws into the stud and a strike adjustment. Price changes if the slab is warped or the frame is rotten. This is an example scope, not a completed project." },
        { type: "h2", text: "Example: drywall hole" },
        { type: "p", text: "Problem: a doorknob hole in a bedroom. Typical fix: a backer, mud, and texture blend. Price changes with ceiling work and with a texture that will not disappear. Example scope only." },
        { type: "h2", text: "Example: dragging gate" },
        { type: "p", text: "Problem: a privacy gate drops after wind or wet soil. Typical fix: brace and new hinges if the post is sound. Price changes if the post has to come out of the ground. Example scope only." },
        { type: "h2", text: "Example: gutter corner" },
        { type: "p", text: "Problem: water stains the fascia at a miter. Typical fix: clean the debris, then seal and refasten if the metal meets. Price changes if the fascia is soft. Example scope only." },
        { type: "h2", text: "Example: bath caulk and a vanity hinge" },
        { type: "p", text: "Problem: a failed tub bead and a sagging vanity door. Typical fix: remove the old caulk, lay a new bead, and replace the hinge if the box is sound. Price changes if the cabinet is swollen from a leak. Example scope only." },
        { type: "p", text: "None of these examples has a date, an address, or a customer. Photos on the site are stock illustrations of the kind of work, not documentation of a specific Ozarks job." },
        { type: "form", heading: "Send your actual list", city: "Springfield" },
      ],
    }),
    page({
      path: "/privacy/",
      title: "Privacy | Ozarks Handyman",
      description:
        "How Ozarks Handyman handles estimate photos and emails: the form sends them by email, and they are used to reply about the repair. Send photos for an estimate.",
      h1: "Privacy",
      kind: "page",
      crumbs: [
        { name: "Home", href: "/" },
        { name: "Privacy", href: "/privacy/" },
      ],
      blocks: [
        { type: "quick", text: "The estimate form collects your name, email, optional phone, town, a description, and up to four photos. Those details are emailed so we can reply about the repair. They are not sold as a marketing list." },
        { type: "p", text: "Photos are reduced in your browser before they are sent. The message goes by email to the business inbox. Email is not a private vault. Do not send someone else's sensitive documents." },
        { type: "p", text: "A hidden field is used to catch automated spam. If you fill it, the note is ignored. Server logs may include the fact that a form was submitted." },
        { type: "p", text: "StatCounter counts page views in aggregate. It is not used to build a customer profile for ads on this site. The thank-you page is marked noindex." },
        { type: "p", text: "To ask about a message you already sent, use the same form and say you are asking about a previous note. There is no separate account to delete because the site does not create accounts." },
      ],
    }),
    page({
      path: "/contact/",
      title: "Request an Estimate | Ozarks Handyman",
      description:
        "Request a handyman estimate in Springfield, MO. Send your list, town, and photos. We reply by email before any work is scheduled. Send photos for an estimate.",
      h1: "Request an estimate",
      kind: "page",
      crumbs: [
        { name: "Home", href: "/" },
        { name: "Contact", href: "/contact/" },
      ],
      blocks: [
        { type: "quick", text: "Use the form for every estimate. Include the town, the list, and photos. We reply by email. There is no phone number on the site yet, and there is no promised reply window." },
        { type: "steps" },
        { type: "scope" },
        { type: "form", heading: "Estimate form", city: "Springfield" },
      ],
    }),
    page({
      path: "/thank-you/",
      title: "Estimate request sent | Ozarks Handyman",
      description: "Your estimate request was received. We reply by email. You do not need to send the form again unless you have more photos.",
      h1: "Request received",
      kind: "page",
      noindex: true,
      crumbs: [
        { name: "Home", href: "/" },
        { name: "Thank you", href: "/thank-you/" },
      ],
      blocks: [
        { type: "quick", text: "The form went through. We reply by email to the address you entered. You do not need to submit again unless you have more photos or another item." },
        { type: "p", text: "If the address was typed wrong, send the form once more with the correction in the first line." },
      ],
    }),
  ];
}

export function faqDoc(): Doc {
  const seen = new Set<string>();
  const items: Faq[] = [];
  const consider = (faq: Faq) => {
    const key = `${faq.q} ${faq.a}`;
    if (seen.has(key)) return;
    seen.add(key);
    items.push(faq);
  };
  homeFaqs.forEach(consider);
  services.forEach((service) => service.faqs.forEach(consider));
  Object.values(townDeep).forEach((deep) => deep.faqs.forEach(consider));
  guides.forEach((guide) => guide.faqs.forEach(consider));
  allCombos().forEach((combo) => comboDoc(combo.town, combo.service).blocks.filter((block) => block.type === "faq").forEach((block) => block.type === "faq" && block.items.forEach(consider)));
  return page({
    path: "/faq/",
    title: "Handyman FAQ | Springfield and the Ozarks",
    description:
      "Handyman questions and answers for Springfield, MO and nearby Ozarks towns, collected from the service, town, and guide pages. Send photos for an estimate.",
    h1: "Frequently asked questions",
    kind: "page",
    crumbs: [
      { name: "Home", href: "/" },
      { name: "FAQ", href: "/faq/" },
    ],
    blocks: [
      { type: "quick", text: "These are the questions already answered on the service, town, and guide pages, with duplicate wording removed. The answer on the more specific page is the one to use if you are in that town or asking about that repair." },
      { type: "faq", items },
      { type: "form", heading: "Ask about your list", city: "Springfield" },
    ],
  });
}

function buildAllDocs(): Doc[] {
  return [
    homeDoc(),
    serviceIndexDoc(),
    ...services.map((service) => serviceDoc(service.slug)),
    areasIndexDoc(),
    ...towns.map((town) => townDoc(town.slug)),
    ...allCombos().map((combo) => comboDoc(combo.town, combo.service)),
    ...counties.map((county) => countyDoc(county.slug)),
    guideIndexDoc(),
    ...guides.map((guide) => guideDoc(guide.slug)),
    ...staticDocs(),
    faqDoc(),
  ].map(finalize);
}

let cachedDocs: Doc[] | undefined;

export function allDocs(): Doc[] {
  if (!cachedDocs) cachedDocs = buildAllDocs();
  return cachedDocs;
}

export function docByPath(path: string): Doc | undefined {
  const normal = path.endsWith("/") ? path : `${path}/`;
  return allDocs().find((doc) => doc.path === normal);
}

export function requireDoc(path: string): Doc {
  const doc = docByPath(path);
  if (!doc) throw new Error(`Missing page ${path}`);
  return doc;
}

export { photos, processSteps, scopeLine, footerTowns };
