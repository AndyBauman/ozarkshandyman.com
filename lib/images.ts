export type Photo = { src: string; alt: string; width: number; height: number };

export const photos = {
  hills: {
    src: "/assets/images/ozarks-hills.jpg",
    alt: "Rolling hills and scattered homes in the Ozarks near Springfield, Missouri",
    width: 1600,
    height: 1067,
  },
  forest: {
    src: "/assets/images/ozarks-forest.jpg",
    alt: "Oak and hickory woods typical of the Missouri Ozarks",
    width: 1600,
    height: 1067,
  },
  suburban: {
    src: "/assets/images/suburban-home.jpg",
    alt: "A suburban house with a lawn, the kind of home common around Springfield",
    width: 1600,
    height: 1067,
  },
  bungalow: {
    src: "/assets/images/craftsman-bungalow.jpg",
    alt: "A craftsman bungalow with a front porch and wood trim",
    width: 1600,
    height: 1067,
  },
  executive: {
    src: "/assets/images/executive-home.jpg",
    alt: "A larger traditional house on a wooded lot",
    width: 1600,
    height: 1067,
  },
  estate: {
    src: "/assets/images/traditional-estate.jpg",
    alt: "A traditional house with a broad lawn and mature trees",
    width: 1600,
    height: 1067,
  },
  interior: {
    src: "/assets/images/refined-interior.jpg",
    alt: "A furnished living room with finished walls and trim",
    width: 1600,
    height: 1067,
  },
  drywall: {
    src: "/assets/images/drywall-repair.jpg",
    alt: "An interior wall where drywall has been patched",
    width: 1600,
    height: 1067,
  },
  door: {
    src: "/assets/images/door-repair.jpg",
    alt: "An interior door, hinges, and hardware",
    width: 1600,
    height: 1067,
  },
  fence: {
    src: "/assets/images/fence-repair.jpg",
    alt: "A wood privacy fence and gate beside a house",
    width: 1600,
    height: 1067,
  },
  deck: {
    src: "/assets/images/deck-outdoor.jpg",
    alt: "A backyard deck with boards and a railing",
    width: 1600,
    height: 1067,
  },
  trim: {
    src: "/assets/images/trim-carpentry.jpg",
    alt: "Painted interior trim and finish carpentry",
    width: 1600,
    height: 1067,
  },
  cabinets: {
    src: "/assets/images/kitchen-cabinets.jpg",
    alt: "Kitchen cabinets and door hardware",
    width: 1600,
    height: 1067,
  },
  tile: {
    src: "/assets/images/tile-backsplash.jpg",
    alt: "A kitchen tile backsplash",
    width: 1600,
    height: 1067,
  },
  bath: {
    src: "/assets/images/bath-caulk.jpg",
    alt: "Bathroom tile and a caulk joint",
    width: 1600,
    height: 1067,
  },
  screen: {
    src: "/assets/images/screen-porch.jpg",
    alt: "A screened porch with window and door screens",
    width: 1600,
    height: 1067,
  },
  gutter: {
    src: "/assets/images/gutter-exterior.jpg",
    alt: "A house eave with gutters along the roofline",
    width: 1600,
    height: 1067,
  },
  paint: {
    src: "/assets/images/interior-paint.jpg",
    alt: "An interior wall during a paint touch-up",
    width: 1600,
    height: 1067,
  },
  closet: {
    src: "/assets/images/closet-shelving.jpg",
    alt: "Closet shelving and storage",
    width: 1600,
    height: 1067,
  },
  tv: {
    src: "/assets/images/tv-mounting.jpg",
    alt: "A television mounted on a living room wall",
    width: 1600,
    height: 1067,
  },
  detail: {
    src: "/assets/images/handyman-detail.jpg",
    alt: "Small interior repair work in a lived-in room",
    width: 1600,
    height: 1067,
  },
  rental: {
    src: "/assets/images/rental-interior.jpg",
    alt: "An empty room ready for rental turnover repairs",
    width: 1600,
    height: 1067,
  },
  presale: {
    src: "/assets/images/pre-sale-staging.jpg",
    alt: "A clean living room prepared for a home showing",
    width: 1600,
    height: 1067,
  },
  exterior: {
    src: "/assets/images/estate-exterior.jpg",
    alt: "The front exterior and siding of a traditional house",
    width: 1600,
    height: 1067,
  },
  springfield: {
    src: "/assets/images/springfield-home.jpg",
    alt: "A Springfield-area house with a front yard",
    width: 1600,
    height: 1067,
  },
} as const satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
