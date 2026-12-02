import { driveMinutes } from "./drive";

export type TownType = "city" | "neighborhood";

export type Town = {
  slug: string;
  name: string;
  type: TownType;
  county: string;
  lat: number;
  lng: number;
  driveMinutes: number;
  nearby: string[];
  wiki: string | null;
  photo: "hills" | "forest" | "suburban" | "bungalow" | "executive" | "estate" | "springfield" | "deck";
};

const raw: Omit<Town, "driveMinutes">[] = [
  { slug: "springfield", name: "Springfield", type: "city", county: "greene", lat: 37.209, lng: -93.2923, nearby: ["nixa", "ozark", "republic", "battlefield"], wiki: "https://en.wikipedia.org/wiki/Springfield,_Missouri", photo: "springfield" },
  { slug: "nixa", name: "Nixa", type: "city", county: "christian", lat: 37.0434, lng: -93.2941, nearby: ["ozark", "springfield", "clever", "highlandville"], wiki: "https://en.wikipedia.org/wiki/Nixa,_Missouri", photo: "suburban" },
  { slug: "ozark", name: "Ozark", type: "city", county: "christian", lat: 37.0206, lng: -93.2063, nearby: ["nixa", "sparta", "springfield", "fremont-hills"], wiki: "https://en.wikipedia.org/wiki/Ozark,_Missouri", photo: "deck" },
  { slug: "republic", name: "Republic", type: "city", county: "greene", lat: 37.1201, lng: -93.4802, nearby: ["battlefield", "billings", "springfield", "clever"], wiki: "https://en.wikipedia.org/wiki/Republic,_Missouri", photo: "suburban" },
  { slug: "battlefield", name: "Battlefield", type: "city", county: "greene", lat: 37.1162, lng: -93.3683, nearby: ["republic", "springfield", "wilson-creek", "nixa"], wiki: "https://en.wikipedia.org/wiki/Battlefield,_Missouri", photo: "suburban" },
  { slug: "willard", name: "Willard", type: "city", county: "greene", lat: 37.3056, lng: -93.426, nearby: ["ash-grove", "springfield", "walnut-grove", "republic"], wiki: "https://en.wikipedia.org/wiki/Willard,_Missouri", photo: "forest" },
  { slug: "strafford", name: "Strafford", type: "city", county: "greene", lat: 37.2681, lng: -93.1171, nearby: ["springfield", "rogersville", "fair-grove", "fordland"], wiki: "https://en.wikipedia.org/wiki/Strafford,_Missouri", photo: "forest" },
  { slug: "rogersville", name: "Rogersville", type: "city", county: "webster", lat: 37.117, lng: -93.0558, nearby: ["springfield", "fordland", "strafford", "ozark"], wiki: "https://en.wikipedia.org/wiki/Rogersville,_Missouri", photo: "suburban" },
  { slug: "marshfield", name: "Marshfield", type: "city", county: "webster", lat: 37.3384, lng: -92.9071, nearby: ["fordland", "rogersville", "seymour", "strafford"], wiki: "https://en.wikipedia.org/wiki/Marshfield,_Missouri", photo: "forest" },
  { slug: "clever", name: "Clever", type: "city", county: "christian", lat: 37.0278, lng: -93.4705, nearby: ["nixa", "republic", "billings", "ozark"], wiki: "https://en.wikipedia.org/wiki/Clever,_Missouri", photo: "hills" },
  { slug: "rountree", name: "Rountree", type: "neighborhood", county: "greene", lat: 37.1898, lng: -93.2648, nearby: ["phelps-grove", "walnut-street", "southern-hills", "springfield"], wiki: null, photo: "bungalow" },
  { slug: "phelps-grove", name: "Phelps Grove", type: "neighborhood", county: "greene", lat: 37.2012, lng: -93.2764, nearby: ["rountree", "walnut-street", "southern-hills", "springfield"], wiki: null, photo: "bungalow" },
  { slug: "fremont-hills", name: "Fremont Hills", type: "city", county: "christian", lat: 37.0648, lng: -93.2568, nearby: ["ozark", "nixa", "highlandville", "springfield"], wiki: "https://en.wikipedia.org/wiki/Fremont_Hills,_Missouri", photo: "executive" },
  { slug: "southern-hills", name: "Southern Hills", type: "neighborhood", county: "greene", lat: 37.1665, lng: -93.2635, nearby: ["springfield", "phelps-grove", "spring-creek", "rountree"], wiki: null, photo: "estate" },
  { slug: "brentwood", name: "Brentwood", type: "neighborhood", county: "greene", lat: 37.186, lng: -93.34, nearby: ["springfield", "grant-beach", "woodhurst", "wilson-creek"], wiki: null, photo: "suburban" },
  { slug: "roberson", name: "Robberson", type: "neighborhood", county: "greene", lat: 37.2465, lng: -93.294, nearby: ["doling-park", "grant-beach", "springfield", "woodhurst"], wiki: null, photo: "suburban" },
  { slug: "doling-park", name: "Doling Park", type: "neighborhood", county: "greene", lat: 37.2338, lng: -93.3068, nearby: ["grant-beach", "roberson", "springfield", "brentwood"], wiki: null, photo: "suburban" },
  { slug: "grant-beach", name: "Grant Beach", type: "neighborhood", county: "greene", lat: 37.2242, lng: -93.3195, nearby: ["doling-park", "roberson", "brentwood", "springfield"], wiki: null, photo: "suburban" },
  { slug: "walnut-street", name: "Walnut Street", type: "neighborhood", county: "greene", lat: 37.2082, lng: -93.2828, nearby: ["phelps-grove", "rountree", "springfield", "woodhurst"], wiki: null, photo: "bungalow" },
  { slug: "woodhurst", name: "Woodhurst", type: "neighborhood", county: "greene", lat: 37.189, lng: -93.255, nearby: ["walnut-street", "springfield", "phelps-grove", "roberson"], wiki: null, photo: "suburban" },
  { slug: "del-lago", name: "Del Lago Estates", type: "neighborhood", county: "taney", lat: 36.623, lng: -93.23, nearby: ["hollister", "branson", "forsyth", "ozark"], wiki: null, photo: "estate" },
  { slug: "highland-springs", name: "Highland Springs", type: "neighborhood", county: "greene", lat: 37.142, lng: -93.278, nearby: ["spring-creek", "southern-hills", "springfield", "battlefield"], wiki: null, photo: "executive" },
  { slug: "spring-creek", name: "Spring Creek", type: "neighborhood", county: "greene", lat: 37.138, lng: -93.235, nearby: ["southern-hills", "highland-springs", "springfield", "ozark"], wiki: null, photo: "suburban" },
  { slug: "wilson-creek", name: "Wilson's Creek", type: "neighborhood", county: "greene", lat: 37.1156, lng: -93.4103, nearby: ["battlefield", "republic", "springfield", "brentwood"], wiki: "https://en.wikipedia.org/wiki/Wilson%27s_Creek_National_Battlefield", photo: "hills" },
  { slug: "fair-grove", name: "Fair Grove", type: "city", county: "greene", lat: 37.3834, lng: -93.151, nearby: ["strafford", "springfield", "walnut-grove", "marshfield"], wiki: "https://en.wikipedia.org/wiki/Fair_Grove,_Missouri", photo: "forest" },
  { slug: "ash-grove", name: "Ash Grove", type: "city", county: "greene", lat: 37.3175, lng: -93.581, nearby: ["willard", "walnut-grove", "springfield", "bolivar"], wiki: "https://en.wikipedia.org/wiki/Ash_Grove,_Missouri", photo: "forest" },
  { slug: "walnut-grove", name: "Walnut Grove", type: "city", county: "greene", lat: 37.4106, lng: -93.5466, nearby: ["ash-grove", "willard", "fair-grove", "bolivar"], wiki: "https://en.wikipedia.org/wiki/Walnut_Grove,_Missouri", photo: "forest" },
  { slug: "sparta", name: "Sparta", type: "city", county: "christian", lat: 36.9956, lng: -93.0838, nearby: ["ozark", "highlandville", "rogersville", "forsyth"], wiki: "https://en.wikipedia.org/wiki/Sparta,_Missouri", photo: "hills" },
  { slug: "billings", name: "Billings", type: "city", county: "christian", lat: 37.0639, lng: -93.5533, nearby: ["clever", "republic", "mount-vernon", "aurora"], wiki: "https://en.wikipedia.org/wiki/Billings,_Missouri", photo: "hills" },
  { slug: "highlandville", name: "Highlandville", type: "city", county: "christian", lat: 36.9417, lng: -93.2832, nearby: ["nixa", "ozark", "fremont-hills", "sparta"], wiki: "https://en.wikipedia.org/wiki/Highlandville,_Missouri", photo: "hills" },
  { slug: "seymour", name: "Seymour", type: "city", county: "webster", lat: 37.1478, lng: -92.7688, nearby: ["fordland", "marshfield", "rogersville", "springfield"], wiki: "https://en.wikipedia.org/wiki/Seymour,_Missouri", photo: "forest" },
  { slug: "fordland", name: "Fordland", type: "city", county: "webster", lat: 37.1564, lng: -92.9402, nearby: ["marshfield", "seymour", "rogersville", "strafford"], wiki: "https://en.wikipedia.org/wiki/Fordland,_Missouri", photo: "forest" },
  { slug: "bolivar", name: "Bolivar", type: "city", county: "polk", lat: 37.6145, lng: -93.4105, nearby: ["walnut-grove", "buffalo", "willard", "ash-grove"], wiki: "https://en.wikipedia.org/wiki/Bolivar,_Missouri", photo: "suburban" },
  { slug: "mount-vernon", name: "Mount Vernon", type: "city", county: "lawrence", lat: 37.1037, lng: -93.8188, nearby: ["aurora", "billings", "republic", "ash-grove"], wiki: "https://en.wikipedia.org/wiki/Mount_Vernon,_Missouri", photo: "suburban" },
  { slug: "aurora", name: "Aurora", type: "city", county: "lawrence", lat: 36.9709, lng: -93.7174, nearby: ["mount-vernon", "billings", "crane", "clever"], wiki: "https://en.wikipedia.org/wiki/Aurora,_Missouri", photo: "suburban" },
  { slug: "kimberling-city", name: "Kimberling City", type: "city", county: "stone", lat: 36.6428, lng: -93.4244, nearby: ["reeds-spring", "branson", "crane", "hollister"], wiki: "https://en.wikipedia.org/wiki/Kimberling_City,_Missouri", photo: "deck" },
  { slug: "reeds-spring", name: "Reeds Spring", type: "city", county: "stone", lat: 36.7456, lng: -93.3835, nearby: ["kimberling-city", "branson", "crane", "highlandville"], wiki: "https://en.wikipedia.org/wiki/Reeds_Spring,_Missouri", photo: "hills" },
  { slug: "crane", name: "Crane", type: "city", county: "stone", lat: 36.9039, lng: -93.5716, nearby: ["aurora", "reeds-spring", "billings", "kimberling-city"], wiki: "https://en.wikipedia.org/wiki/Crane,_Missouri", photo: "hills" },
  { slug: "branson", name: "Branson", type: "city", county: "taney", lat: 36.6437, lng: -93.2185, nearby: ["hollister", "forsyth", "reeds-spring", "kimberling-city"], wiki: "https://en.wikipedia.org/wiki/Branson,_Missouri", photo: "hills" },
  { slug: "hollister", name: "Hollister", type: "city", county: "taney", lat: 36.6231, lng: -93.2157, nearby: ["branson", "del-lago", "forsyth", "ozark"], wiki: "https://en.wikipedia.org/wiki/Hollister,_Missouri", photo: "estate" },
  { slug: "forsyth", name: "Forsyth", type: "city", county: "taney", lat: 36.6853, lng: -93.1196, nearby: ["branson", "hollister", "sparta", "ozark"], wiki: "https://en.wikipedia.org/wiki/Forsyth,_Missouri", photo: "hills" },
  { slug: "buffalo", name: "Buffalo", type: "city", county: "dallas", lat: 37.6445, lng: -93.0946, nearby: ["bolivar", "fair-grove", "marshfield", "walnut-grove"], wiki: "https://en.wikipedia.org/wiki/Buffalo,_Missouri", photo: "forest" },
];

export const towns: Town[] = raw.map((town) => ({
  ...town,
  driveMinutes: driveMinutes(town.lat, town.lng),
}));

export const townBySlug = Object.fromEntries(towns.map((town) => [town.slug, town]));

export const footerTowns = [
  "springfield",
  "nixa",
  "ozark",
  "republic",
  "branson",
  "willard",
  "battlefield",
  "marshfield",
  "bolivar",
  "clever",
];
