export type County = {
  slug: string;
  name: string;
  seat: string;
  wiki: string;
  permitUrl: string | null;
  permitNote: string;
  sourceIds: string[];
  housing: string;
};

export const counties: County[] = [
  {
    slug: "greene",
    name: "Greene County",
    seat: "Springfield",
    wiki: "https://en.wikipedia.org/wiki/Greene_County,_Missouri",
    permitUrl: "https://greenecountymo.gov/resource_management/building_regulations",
    permitNote:
      "Inside Springfield, Building Development Services handles permits and trade certifications for electrical, plumbing, gas, and mechanical work. In unincorporated Greene County, Resource Management issues building permits and says it uses the 2012 International Codes. The county page also says it does not offer same-day permits or same-day inspections.",
    sourceIds: ["springfield-bds", "greene-building", "nws-sgf"],
    housing:
      "Greene County mixes Springfield's older grid, mid-century neighborhoods, and newer houses on the west and south edges. Willard, Republic, Battlefield, Strafford, Fair Grove, Ash Grove, and Walnut Grove sit in the same county, so a short list in town and a deck on a larger lot are both common.",
  },
  {
    slug: "christian",
    name: "Christian County",
    seat: "Ozark",
    wiki: "https://en.wikipedia.org/wiki/Christian_County,_Missouri",
    permitUrl: "https://www.christiancountymo.gov/building-regulations/",
    permitNote:
      "Christian County Resource Management permits construction in unincorporated areas and says permits are applied for in person at the Ozark office. The county says it uses the 2012 IBC and IRC. Cities such as Nixa, Ozark, Clever, Sparta, Billings, Highlandville, and Fremont Hills run their own rules inside city limits.",
    sourceIds: ["christian-building"],
    housing:
      "Christian County is the growth side of the Springfield metro. Nixa and Ozark have large stretches of newer family houses, while Clever, Highlandville, Sparta, Billings, and Fremont Hills are smaller. Decks, privacy fences, and builder-grade hardware show up often because so many houses date from the last thirty years.",
  },
  {
    slug: "webster",
    name: "Webster County",
    seat: "Marshfield",
    wiki: "https://en.wikipedia.org/wiki/Webster_County,_Missouri",
    permitUrl: null,
    permitNote:
      "Webster County does not publish a county building-permit office we could confirm. Marshfield and Rogersville issue their own city permits. Seymour and Fordland should be checked with city hall before any work that changes structure, wiring, or plumbing. Septic questions belong with the county health unit, not with a handyman visit.",
    sourceIds: ["nws-sgf"],
    housing:
      "Webster County is east of Springfield along Interstate 44 and the ridges toward Seymour. Marshfield is the county seat. Houses here are often on larger lots, with more wood decks, outbuildings, and gravel drives than a south Springfield subdivision.",
  },
  {
    slug: "polk",
    name: "Polk County",
    seat: "Bolivar",
    wiki: "https://en.wikipedia.org/wiki/Polk_County,_Missouri",
    permitUrl: "https://www.bolivar.mo.us/community-development/page/buildings-inspections",
    permitNote:
      "The City of Bolivar Building Department permits new construction, remodels, and changes inside Bolivar, including sheds, garages, and accessory structures. For a house outside Bolivar city limits, confirm Polk County's current rule before assuming a permit is or is not required.",
    sourceIds: ["bolivar-building"],
    housing:
      "Bolivar is the main town, with Southwest Baptist University and a ring of older in-town houses plus newer edges. Rural Polk County homes often have longer drives, detached buildings, and decks that take more weather than a Springfield cul-de-sac.",
  },
  {
    slug: "lawrence",
    name: "Lawrence County",
    seat: "Mount Vernon",
    wiki: "https://en.wikipedia.org/wiki/Lawrence_County,_Missouri",
    permitUrl: "https://www.lawrencecountymo.org/planning-zoning",
    permitNote:
      "Lawrence County's own planning page says the county has no zoning and no building codes in unincorporated areas, and that a permit is required for a septic system. Cities such as Mount Vernon and Aurora may still require their own permits inside city limits.",
    sourceIds: ["lawrence-pz"],
    housing:
      "Mount Vernon and Aurora anchor Lawrence County, southwest of Springfield. Housing runs from older downtown blocks to ranch houses and small-town newer additions. Wind across open ground is harder on fences and gutters than in a sheltered Springfield neighborhood.",
  },
  {
    slug: "stone",
    name: "Stone County",
    seat: "Galena",
    wiki: "https://en.wikipedia.org/wiki/Stone_County,_Missouri",
    permitUrl: "https://www.stonecountymo.gov/P%20and%20Z.htm",
    permitNote:
      "Stone County Planning and Zoning in Galena publishes a building-permit packet for contractors. Kimberling City, Reeds Spring, and Crane also have their own city questions. Lake houses and steep lots add access and drainage issues that a flat Springfield yard does not.",
    sourceIds: ["stone-pz", "nws-sgf"],
    housing:
      "Stone County wraps Table Rock Lake. Kimberling City and Reeds Spring have a mix of full-time houses and seasonal homes. Crane is a smaller town off the main lake traffic. Decks, screens, and exterior caulk take more sun and wind here than they do in town.",
  },
  {
    slug: "taney",
    name: "Taney County",
    seat: "Forsyth",
    wiki: "https://en.wikipedia.org/wiki/Taney_County,_Missouri",
    permitUrl: "https://www.taneycounty.org/index.php?department=15&section=departments",
    permitNote:
      "Taney County Planning and Zoning in Forsyth lists residential building permits for construction, placement, additions, and accessory buildings over 100 square feet, plus separate commercial permits. Branson and Hollister may apply additional city rules inside their limits.",
    sourceIds: ["taney-pz", "nws-sgf"],
    housing:
      "Branson, Hollister, and Forsyth sit among lakes and tourist corridors. The housing mix includes older in-town houses, cabin-style homes, and newer subdivisions such as the Del Lago Estates name that shows up in Hollister ZIP 65672 listing data. Vacation use means some houses sit empty between visits and need a punch list before guests or a sale.",
  },
  {
    slug: "dallas",
    name: "Dallas County",
    seat: "Buffalo",
    wiki: "https://en.wikipedia.org/wiki/Dallas_County,_Missouri",
    permitUrl: null,
    permitNote:
      "We could not confirm a Dallas County building-permit page on December 1, 2026. Start with Buffalo City Hall for work inside the city, and with the county health department for septic systems. Do not treat a handyman estimate as a permit decision.",
    sourceIds: ["nws-sgf"],
    housing:
      "Buffalo is the county seat, north of Springfield on the way toward the Osage plains. Houses are a small-town mix of older streets and newer edges, with more acreage properties than in Nixa or Ozark.",
  },
];

export const countyBySlug = Object.fromEntries(counties.map((county) => [county.slug, county]));
