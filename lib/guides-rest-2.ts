import type { GuideInfo } from "./content-types";

const published = "2026-12-01";
const g = (partial: Omit<GuideInfo, "published" | "updated">): GuideInfo => ({ ...partial, published, updated: published });

export const guidesRest2: GuideInfo[] = [
  g({
    slug: "deck-repair-vs-rebuild",
    title: "Deck Repair vs Rebuild",
    description:
      "How to tell a Springfield deck repair from a rebuild: boards and rails versus a failed ledger or posts. Send underside photos for an estimate.",
    h1: "When is a Springfield deck a repair?",
    quick:
      "Repair a Springfield deck when joists and the ledger are solid and the problems are boards, fasteners, or rails. Rebuild when the ledger has left the house, posts are rotten, or you want a new structure. Christian County publishes a deck handout because new decks are a permitting topic. Email underside photos if you can take them safely.",
    image: "deck",
    serviceSlugs: ["deck-repair", "fence-repair", "pressure-washing"],
    sourceIds: ["christian-building", "springfield-bds", "greene-building"],
    table: { caption: "Repair or rebuild", headers: ["Sign", "Repair", "Rebuild"], rows: [["Popped screws", "Yes", "No"], ["One soft board", "Replace the board", "No"], ["Ledger gap", "No", "Yes, and ask about a permit"], ["Rail post mush at the base", "Usually no", "Yes"]] },
    sections: [
      { h2: "What a repair can honestly do", paragraphs: ["Refasten boards, replace the soft ones, and tighten a rail that is still connected to sound wood. That is the Springfield, Nixa, and Willard list we see most.", "Stairs on Ozark and Highlandville slopes need a photo of the stringer, not only the tread."] },
      { h2: "What ends the repair", paragraphs: ["A ledger pulling off the band joist is a structural separation. Screwing the deck back on from the top is not a repair.", "Posts that crush at the ground will not hold a new rail for long."] },
      { h2: "Permits", paragraphs: ["Christian County posts a deck handout. Springfield and Greene County treat new construction and many rebuilds as permitted work. Read the office that matches the address.", "We do not pull the permit and we do not build the new deck."] },
      { h2: "Composite and mismatched boards", paragraphs: ["A discontinued board cannot be patched invisibly. We will say so before buying a near match.", "Washing a soft board frays it. Wash only sound wood, and lightly."] },
      { h2: "Safety", paragraphs: ["Do not keep using a rail that folds. Put that in the first line of the email.", "We will not crawl a rotten underside to get a photo you can take from a safe edge, and we will not ask you to either."] },
      { h2: "How to ask", paragraphs: ["Send top, rail, stairs, and underside or ledger. Name the town.", "The estimate will say repair, or it will say this is a rebuild."] },
    ],
    faqs: [
      { q: "Can you replace a few boards?", a: "Yes, if the joist will hold a new screw." },
      { q: "Do you build decks?", a: "No." },
      { q: "Will you hide a bad ledger for a sale?", a: "No." },
      { q: "Are dock boards included?", a: "No." },
      { q: "Can you stain the same day?", a: "No. Wood has to dry." },
      { q: "Which photo matters most?", a: "The ledger and the post bases." },
    ],
  }),
  g({
    slug: "ozarks-home-maintenance-calendar",
    title: "Ozarks Home Maintenance Calendar",
    description:
      "A Springfield and Ozarks home maintenance calendar for freeze-thaw, humidity, storms, and leaf drop, limited to small repairs. Send a seasonal list for an estimate.",
    h1: "What home maintenance actually matters in the Ozarks?",
    quick:
      "Ozarks houses deal with humid summers, freeze-thaw winters, spring storms, and oak-hickory leaf drop. The useful calendar is doors and caulk in humid months, gutters after leaves, and a look at rails and siding after storms. It is not a contract. Email the season's list for an estimate. Licensed trades stay with licensed trades.",
    image: "hills",
    serviceSlugs: ["small-home-repairs", "gutter-cleaning", "caulking-weather-sealing"],
    sourceIds: ["nws-sgf", "ozarks-wiki"],
    table: { caption: "Seasonal small-repair focus", headers: ["Season", "Houses feel", "List to photograph"], rows: [["Spring", "Storms and seed", "Gutters, screens, siding corners"], ["Summer", "Humidity", "Sticking doors, bath caulk"], ["Fall", "Leaf drop", "Gutters and downspouts"], ["Winter", "Freeze-thaw", "Drafty doors, loose exterior trim"]] },
    sections: [
      { h2: "Humidity season", paragraphs: ["Doors that latched in April rub in July from Springfield bungalows to Nixa prehungs. Hinges and strikes come before planing.", "Bath caulk fails in the same months because the joint is wet and the house is moving a little."] },
      { h2: "Storm season", paragraphs: ["The National Weather Service in Springfield covers severe thunderstorm warnings for the Ozarks, including Greene, Christian, Webster, and Taney counties.", "After wind or hail, photograph gutters, screens, vinyl corners, and fences. Do not start on the roof."] },
      { h2: "Leaf drop", paragraphs: ["Mature trees in Southern Hills, Rountree, Willard, and Marshfield fill gutters. Clean after the drop, not on a calendar clipped from another climate.", "A cleaning that reveals an open miter becomes a repair estimate, not an automatic new gutter system."] },
      { h2: "Freeze and thaw", paragraphs: ["Water left in a packed gutter and soft deck boards both show winter. We do not chip ice off a high eave.", "Exterior caulk should wait for temperatures the product allows."] },
      { h2: "Lake houses and empty houses", paragraphs: ["Branson and Kimberling City houses that sit closed still need screens, doors, and caulk before someone arrives. We do not start HVAC or wells.", "There is no retainer. Send the list when you need it."] },
      { h2: "What never belongs on this calendar", paragraphs: ["Panel checks, gas lines, and furnace service are licensed trades.", "A maintenance list is not a home inspection and not a warranty."] },
    ],
    faqs: [
      { q: "Do you sell a yearly plan?", a: "No. Each season's list is its own estimate." },
      { q: "Is spring the only storm season?", a: "It is the famous one. Storms also happen later. React to the house, not only the month." },
      { q: "Should every house clean gutters in November?", a: "Houses under big trees, yes after leaf drop. New roofs with no canopy, not automatically." },
      { q: "Can one email cover doors and gutters?", a: "Yes. That is better than two trips." },
      { q: "Do you service furnaces on this calendar?", a: "No." },
      { q: "Which towns?", a: "The towns listed on the area pages. Name yours." },
    ],
  }),
  g({
    slug: "after-hail-small-repairs",
    title: "After-Hail Small Repair Checklist",
    description:
      "Small repairs to photograph after hail around Springfield: gutters, screens, siding corners, and not the roof. Send photos for an estimate.",
    h1: "What small repairs are worth listing after hail?",
    quick:
      "After hail around Springfield, photograph gutter dents, torn screens, and cracked vinyl corners. Those can be handyman repairs when the metal, mesh, and wall are otherwise sound. Roofing is a roofer. We do not write insurance estimates. Send wide photos of each damaged side.",
    image: "exterior",
    serviceSlugs: ["siding-repair", "gutter-repair", "screen-repair"],
    sourceIds: ["nws-sgf"],
    table: { caption: "After hail", headers: ["Item", "Might be our repair", "Someone else"], rows: [["Cracked vinyl corner", "Yes, if the wall is dry", "Whole elevation"], ["Dented gutter that still drains", "Often leave it", ""], ["Gutter pulled off", "Rehang if fascia is sound", "Gutter company if the run is crushed"], ["Roof granules and bruises", "", "Roofer"], ["Torn screen", "Yes", ""]] },
    sections: [
      { h2: "Separate the roof from the rest", paragraphs: ["Hail marketing lumps every exterior into one claim. A screen and a roof are not the same trade.", "We will not caulk a shingle and call it a repair."] },
      { h2: "Gutters", paragraphs: ["Cosmetic dents that do not stop water are not an emergency. A crushed trough or an open corner is.", "Leaf-filled gutters should be cleaned before you decide the dent is the leak."] },
      { h2: "Siding", paragraphs: ["Corners and a few panels are a patch when the profile exists and the sheathing is dry.", "A bright new piece on a faded wall will show. The estimate says that."] },
      { h2: "Screens and glass", paragraphs: ["Mesh is a screen repair. Cracked glass may be a window repair if the sash is simple. Fogged units are a window company.", "Second-story work still has to be safe."] },
      { h2: "Insurance", paragraphs: ["Your insurer and your roofer handle the claim. We price a repair. We do not adjust the loss.", "Do not ask us to damage something so it looks worse."] },
      { h2: "Where storms are called", paragraphs: ["Warnings come from the National Weather Service in Springfield for the Ozarks counties we serve, including Taney and Stone as well as Greene.", "Republic and Battlefield open lots show fence and west-wall damage. Tree-covered streets show gutters."] },
    ],
    faqs: [
      { q: "Should I call the day of the storm?", a: "Email photos when it is safe. There is no same-day promise." },
      { q: "Will you meet an adjuster?", a: "No." },
      { q: "Can you patch siding before the roof is done?", a: "Sometimes. If the wall is wet from a roof leak, no." },
      { q: "Do you replace roofs?", a: "No." },
      { q: "What photos?", a: "Each side of the house, wide, plus the specific crack or dent." },
      { q: "Are Branson storms included?", a: "Yes, for house repairs, with travel in the estimate." },
    ],
  }),
  g({
    slug: "siding-repair-patch-or-replace",
    title: "Siding Repair: Patch or Replace?",
    description:
      "When Springfield siding can be patched and when a wall should be replaced, including hail cracks and color match. Send photos for an estimate.",
    h1: "Can Springfield siding be patched?",
    quick:
      "Patch Springfield siding when a few vinyl pieces or a short run of wood are cracked and the wall behind them is dry. Replace the wall, with a siding contractor, when the courses are shattered, the sheathing is soft, or a new piece will never blend on a faded elevation. Send a wide photo and a close-up.",
    image: "exterior",
    serviceSlugs: ["siding-repair", "caulking-weather-sealing", "gutter-repair"],
    sourceIds: ["nws-sgf", "springfield-bds"],
    table: { caption: "Patch or replace", headers: ["Condition", "Patch", "Replace the wall"], rows: [["One corner cap", "Yes", "No"], ["Several courses, profile sold", "Often", "If color will not blend"], ["Soft sheathing", "No", "After the wall is fixed"], ["Asbestos tiles", "No", "Specialist"]] },
    sections: [
      { h2: "Vinyl corners are the common patch", paragraphs: ["Wind and hail crack outside corners on Nixa, Republic, and Springfield houses while the field panels survive.", "J-channel that has unlocked can sometimes be reset. A channel full of broken lock legs cannot."] },
      { h2: "Color", paragraphs: ["Faded vinyl and a new box of siding do not match. We will not promise they will.", "If you need the wall to look uniform in listing photos, a larger replacement by a siding company may be the honest path."] },
      { h2: "Wood", paragraphs: ["Older houses can take a short board when the profile is ordinary and the cavity is dry.", "Rotted bottoms and missing housewrap are not a caulk job."] },
      { h2: "Water", paragraphs: ["If we open a piece and the sheathing is wet or soft, we stop. The leak is above or behind, often a roof or flashing issue.", "Caulk over a broken panel is how water stays in the wall."] },
      { h2: "Permits and scope", paragraphs: ["Piece repairs are usually not a building-department project. Re-siding can be. Ask Springfield Building Development Services or your city.", "We do not wrap houses."] },
      { h2: "How to ask", paragraphs: ["Photograph each damaged wall from the yard, then the crack. Name the town.", "Say if you have leftover siding from the build. That is the best match."] },
    ],
    faqs: [
      { q: "Can you match builder vinyl?", a: "Sometimes. Leftover pieces from your garage are better than a store guess." },
      { q: "Does this siding guide include asbestos removal?", a: "No. Asbestos siding is left to a contractor who handles that material." },
      { q: "Is fiber cement a patch?", a: "Small chips only. Plank replacement and painting are often a siding contractor." },
      { q: "Will insurance buy the patch?", a: "We do not know. We price the repair." },
      { q: "Can you do one elevation?", a: "A few pieces, yes. A full wall of new siding, no." },
      { q: "What if the gutter is also loose?", a: "Put it on the same list. It is a related repair, not the same one." },
    ],
  }),
  g({
    slug: "punch-list-after-home-inspection",
    title: "Punch List After a Home Inspection",
    description:
      "How Springfield buyers and sellers should split an inspection list into handyman repairs and licensed trades. Send the highlighted lines for an estimate.",
    h1: "Which inspection items belong on a handyman list?",
    quick:
      "After a Springfield home inspection, put doors, drywall, caulk, hardware, screens, and sound deck boards on a handyman list. Leave the panel, the plumbing leaks, the roof, the HVAC, and structural items with licensed contractors. Highlight the lines you want priced and send photos. We do not negotiate the sale.",
    image: "detail",
    serviceSlugs: ["punch-list", "pre-sale-home-prep", "door-repair"],
    sourceIds: ["springfield-bds"],
    table: { caption: "Inspection line sort", headers: ["Report language", "Us", "Licensed trade"], rows: [["Door sticks", "Yes", ""], ["Open caulk at tub", "Yes", ""], ["Double-tapped breaker", "", "Electrician"], ["Active supply leak", "", "Plumber"], ["Roof shingles failing", "", "Roofer"], ["Deck ledger separated", "", "Deck builder"]] },
    sections: [
      { h2: "The report is not a scope", paragraphs: ["A 40-page inspection is a list of observations. Your job is to highlight what you want done. Our job is to price the highlighted lines that are actually handyman work.", "We will mark the lines that are not, instead of quietly skipping them."] },
      { h2: "Buyers and sellers", paragraphs: ["Sellers often want the small visible items done. Buyers sometimes want a credit instead. We do not advise which. We repair what we are hired to repair.", "The person who approves the estimate should be the owner or the party actually paying."] },
      { h2: "Safety items first", paragraphs: ["A rail that moves and a door that will not latch from the inside matter more than a scuff.", "We still will not rebuild a failed deck ledger as if it were a punch item."] },
      { h2: "Photos beat the paragraph", paragraphs: ["Inspection photos are a start. A closer photo of the hinge or the caulk joint is better.", "Number your highlights to match the files."] },
      { h2: "Timing and access", paragraphs: ["Occupied houses need a plan. Vacant houses need a key instruction.", "There is no same-day inspection-response service."] },
      { h2: "Permits", paragraphs: ["If the negotiation adds a bath move or a new circuit, that leaves our list and goes to the trade and possibly Springfield Building Development Services.", "We do not attend the re-inspection as your contractor of record for trade work."] },
    ],
    faqs: [
      { q: "Can you quote from the PDF alone?", a: "Only if the photos in it show the item. Otherwise send clearer ones." },
      { q: "Will you talk to the inspector?", a: "No." },
      { q: "Do you certify the repair for the lender?", a: "No. We complete the agreed list." },
      { q: "Can you do a buyer walk-through list after closing?", a: "Yes. That is a normal punch list." },
      { q: "What if both sides want different items?", a: "One approver, one list." },
      { q: "Are rural inspections different?", a: "The sort is the same. Septic and well findings are not handyman items." },
    ],
  }),
];
