export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  accessed: string;
};

const accessed = "2026-12-01";

export const sources: Source[] = [
  {
    id: "springfield-bds",
    title: "Building Development Services",
    publisher: "City of Springfield, Missouri",
    url: "https://www.springfieldmo.gov/163/Building-Development-Services",
    accessed,
  },
  {
    id: "greene-building",
    title: "Building Regulations",
    publisher: "Greene County Resource Management",
    url: "https://greenecountymo.gov/resource_management/building_regulations",
    accessed,
  },
  {
    id: "christian-building",
    title: "Building Regulations",
    publisher: "Christian County, Missouri",
    url: "https://www.christiancountymo.gov/building-regulations/",
    accessed,
  },
  {
    id: "lawrence-pz",
    title: "Planning and zoning",
    publisher: "Lawrence County, Missouri",
    url: "https://www.lawrencecountymo.org/planning-zoning",
    accessed,
  },
  {
    id: "bolivar-building",
    title: "Buildings and Inspections",
    publisher: "City of Bolivar, Missouri",
    url: "https://www.bolivar.mo.us/community-development/page/buildings-inspections",
    accessed,
  },
  {
    id: "stone-pz",
    title: "Planning and Zoning",
    publisher: "Stone County, Missouri",
    url: "https://www.stonecountymo.gov/P%20and%20Z.htm",
    accessed,
  },
  {
    id: "taney-pz",
    title: "Planning and Zoning",
    publisher: "Taney County, Missouri",
    url: "https://www.taneycounty.org/index.php?department=15&section=departments",
    accessed,
  },
  {
    id: "nws-sgf",
    title: "NWS Springfield services guide (October 2026)",
    publisher: "National Weather Service",
    url: "https://www.weather.gov/sgf/",
    accessed,
  },
  {
    id: "ozarks-wiki",
    title: "Ozarks",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Ozarks",
    accessed,
  },
  {
    id: "spring-creek-hoa",
    title: "Spring Creek neighborhood",
    publisher: "Spring Creek Property Owners Association",
    url: "https://springcreekspringfield.com/",
    accessed,
  },
  {
    id: "wilson-wiki",
    title: "Wilson's Creek National Battlefield",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Wilson%27s_Creek_National_Battlefield",
    accessed,
  },
  {
    id: "fremont-wiki",
    title: "Fremont Hills, Missouri",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Fremont_Hills,_Missouri",
    accessed,
  },
];

export const sourceById = Object.fromEntries(sources.map((source) => [source.id, source]));
