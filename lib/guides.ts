import type { GuideInfo } from "./content-types";
import { guidesRest } from "./guides-rest";
import { guidesRest2 } from "./guides-rest-2";

const published = "2026-12-01";

export const guides: GuideInfo[] = [
  ...guidesRest,
  ...guidesRest2,
  {
    slug: "handyman-cost-springfield-mo",
    title: "Handyman Cost in Springfield, MO (2026)",
    description:
      "What changes a handyman price in Springfield, MO in 2026: access, materials, list length, and travel. No invented rate card. Send photos for an estimate.",
    h1: "What changes handyman cost in Springfield, MO?",
    quick:
      "Ozarks Handyman does not publish a Springfield rate card or a national average as if it were our price. A clear estimate comes from photos and the list. Cost moves with how many items you have, whether parts are on hand, access, and how far the house is from Springfield. Licensed trade work is priced by those contractors, not by this page.",
    updated: published,
    published,
    image: "detail",
    serviceSlugs: ["small-home-repairs", "punch-list", "drywall-repair"],
    sourceIds: ["springfield-bds", "nws-sgf"],
    table: {
      caption: "What usually moves the estimate",
      headers: ["Factor", "Lower", "Higher"],
      rows: [
        ["List length", "One door or one patch", "A whole-house punch list"],
        ["Parts", "You already bought the hinge", "We have to source an odd balance"],
        ["Access", "First floor, vacant", "Stairs, occupied, gated"],
        ["Discovery", "Damage matches the photo", "Rot or a leak behind the patch"],
        ["Travel", "Springfield neighborhood", "Branson, Bolivar, Seymour, Buffalo"],
      ],
    },
    sections: [
      {
        h2: "Why this page does not list a dollar range",
        paragraphs: [
          "A Springfield handyman price that is honest has to describe the job. A published range copied from a national article is not a quote for your door, your deck, or your second-story gutter. We will not print one and imply it is what we charge.",
          "The estimate you can use is the email that names the items, the materials, and the travel. If the photos are not enough, we say what is missing instead of padding a number.",
        ],
      },
      {
        h2: "What the list itself does to the price",
        paragraphs: [
          "One sticking door in Rountree is a different visit from a Nixa turnover with holes, caulk, and a gate. Bundling items usually makes more sense than spacing them across weeks, because the trip happens once.",
          "Add the items you already know about. A gate mentioned after arrival is how estimates change. Changes get a revised number before the extra work starts.",
        ],
      },
      {
        h2: "Materials, matches, and parts that are no longer sold",
        paragraphs: [
          "Vinyl siding, cabinet hinges, and window balances are cheap until the profile is discontinued. Time spent matching is part of the job. If a match is impossible, the estimate should say the patch will show.",
          "Bring the paint can if you have it. A hardware-store guess at a faded wall is a way to spend money and still see the spot.",
        ],
      },
      {
        h2: "Access in Springfield houses",
        paragraphs: [
          "First-floor vacant rooms are simpler than a furnished stairwell, a gated Highland Springs entry, or a Branson house with a caretaker. Write the constraint down. It belongs in the price, not in a surprise.",
          "We will not add a ladder risk to keep a number small. Some second-story gutters and some fireplace mounts are a no.",
        ],
      },
      {
        h2: "Travel from downtown Springfield",
        paragraphs: [
          "Neighborhoods inside Springfield are a short computed drive from Park Central Square. Nixa, Ozark, Republic, and Battlefield are still local. Marshfield, Bolivar, Buffalo, Kimberling City, and Branson are real drives. Those minutes are computed from coordinates and a road factor, and the estimate includes them.",
          "A tiny list in Seymour may not be worth the trip. We would rather say that in the email than pretend every town is the same price.",
        ],
      },
      {
        h2: "When the handyman price is the wrong question",
        paragraphs: [
          "Electrical, plumbing, gas, HVAC, and structural work that needs a license or a permit is not cheaper because it is folded into a handyman visit. Springfield Building Development Services handles trade certifications and permits inside the city. Greene County and Christian County publish their own building rules.",
          "A soft deck ledger, a panel problem, or a shower pan leak will cost more with the right trade than a patch that fails. We refer those.",
        ],
      },
      {
        h2: "How to ask for a number you can accept",
        paragraphs: [
          "Send your name, email, the town, a numbered list, and photos in the same order. Ask for the items you want, not a tour of the house. You get a clear estimate before anything is scheduled.",
          "There is no same-day flag and no advertised free-estimate promotion. The reply is the estimate, or a note that the work belongs with a licensed contractor.",
        ],
      },
    ],
    faqs: [
      { q: "Do you publish hourly rates?", a: "No. The estimate is for the list you sent." },
      { q: "Are photos enough?", a: "Usually, for doors, patches, gates, and similar items. Gutters and decks sometimes need a second photo of the outlet or the underside." },
      { q: "Do you charge more in Christian County?", a: "Travel is part of the estimate. There is not a separate county tax in our quote." },
      { q: "Can the price change on site?", a: "Only if the damage does not match the photos, and only after you approve a change." },
      { q: "Who pays for materials?", a: "They are in the estimate, or you supply them if you said you would." },
      { q: "Is a permit fee included?", a: "We do not pull trade permits, so we do not collect those fees." },
    ],
  },
  {
    slug: "window-repair-vs-replacement",
    title: "Window Repair vs Replacement",
    description:
      "When to repair a Springfield window and when to call a window company: balances, screens, fogged glass, and rotten frames. Send photos for an estimate.",
    h1: "Should a Springfield window be repaired or replaced?",
    quick:
      "Repair a Springfield window when the frame is square and the failure is a balance, lock, weatherstrip, screen, or a simple pane. Replace it, through a window company, when the insulated glass is fogged, the frame is rotten, or you are changing the opening. Send photos of the whole window before you buy a houseful of new units.",
    updated: published,
    published,
    image: "screen",
    serviceSlugs: ["window-repair", "screen-repair", "caulking-weather-sealing"],
    sourceIds: ["springfield-bds"],
    table: {
      caption: "Repair or replace",
      headers: ["Problem", "Usual path", "Who"],
      rows: [
        ["Sash drops", "New balances", "Handyman repair"],
        ["Torn screen", "Mesh and spline", "Handyman repair"],
        ["Fogged double pane", "New unit or window", "Window company"],
        ["Rotten sill", "New frame or sash", "Window company"],
        ["Opening gets larger", "Permit question", "City and a window contractor"],
      ],
    },
    sections: [
      { h2: "What repair actually covers", paragraphs: ["Balances, locks, stops, weatherstrip, and screens are the repair list on wood sash in Rountree and on vinyl in Nixa. The frame stays.", "A cracked single pane in an old sash can be a glass cut. Tempered and odd shapes may not be."] },
      { h2: "What fogged glass means", paragraphs: ["Moisture between two panes means the seal failed. Caulk on the edge does not dry the glass. That unit is a window-company order.", "Do not let a handyman visit turn into a custom-glass business. We will tell you to stop at the repair line."] },
      { h2: "Old wood windows", paragraphs: ["Painted-shut sash in central Springfield can often be freed. Rotted rails and lead paint are the stop. We do not abate lead.", "If the window is a character piece you want to keep, repair is the first question. Replacement is the question when the wood is gone."] },
      { h2: "Newer vinyl", paragraphs: ["Builder vinyl fails at balances and locks more than it fails at the frame. A house of fogged units is a replacement project even if one lock is also loose.", "Parts for a ten-year-old window are sometimes still sold and sometimes not. The estimate depends on that, not on a slogan."] },
      { h2: "Storms", paragraphs: ["Wind tears screens from Willard to Branson. Hail cracks glass. Photograph both. A screen is not a reason to replace the window.", "If water is coming through the wall, the flange and flashing are outside a sash repair."] },
      { h2: "Permits", paragraphs: ["Hardware repair is not a Springfield Building Development Services project. Changing the size of the opening can be. Ask the city before you reframe.", "We do not pull that permit."] },
    ],
    faqs: [
      { q: "Can one fogged window be repaired?", a: "The seal failure is a replacement of that glass unit, done by a window company." },
      { q: "Is a screen part of window repair?", a: "Yes. It is also on the screen repair page if that is the only issue." },
      { q: "Should I replace all windows if one fails?", a: "Not from one failed balance. A pattern of fogged units is a different decision." },
      { q: "Do you sell windows?", a: "No." },
      { q: "What photos decide it?", a: "Full window inside, hardware, and the outside frame." },
      { q: "Are upstairs windows included?", a: "When access is safe." },
    ],
  },
];

export const guideBySlug = Object.fromEntries(guides.map((guide) => [guide.slug, guide]));
