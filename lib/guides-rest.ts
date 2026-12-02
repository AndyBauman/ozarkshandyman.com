import type { GuideInfo } from "./content-types";

const published = "2026-12-01";

function guide(partial: Omit<GuideInfo, "published" | "updated"> & { updated?: string }): GuideInfo {
  return { ...partial, published, updated: partial.updated ?? published };
}

export const guidesRest: GuideInfo[] = [
  guide({
    slug: "gutter-cleaning-schedule-ozarks",
    title: "Gutter Cleaning Schedule for Ozarks Trees",
    description:
      "When to clean gutters under Ozarks oaks and hickories around Springfield, and when the problem is a repair instead. Send photos for an estimate.",
    h1: "When should Ozarks gutters be cleaned?",
    quick:
      "Houses under mature oaks and hickories around Springfield usually need gutter cleaning after leaf drop and a spring check after storms. Newer subdivisions with small trees can go longer. Cleaning removes debris. Sagging, open corners, and rotten fascia are repairs. Send photos of the outlet and any overflow stain.",
    image: "gutter",
    serviceSlugs: ["gutter-cleaning", "gutter-repair", "siding-repair"],
    sourceIds: ["nws-sgf", "ozarks-wiki"],
    table: {
      caption: "A practical Ozarks gutter calendar",
      headers: ["Season", "What happens", "What to do"],
      rows: [
        ["Fall", "Oak and hickory leaves drop", "Clean after the main drop"],
        ["Winter", "Freeze and thaw, ice in packed troughs", "Do not chip ice off a high eave"],
        ["Spring", "Storms and seed", "Check downspouts"],
        ["Summer", "Overflow stains show up in hard rain", "Repair the joint if cleaning already happened"],
      ],
    },
    sections: [
      { h2: "Why Springfield trees set the schedule", paragraphs: ["The Ozarks are oak-hickory woods, and Springfield yards keep those trees over roofs in Rountree, Southern Hills, Willard, and older north-side blocks. A national twice-a-year slogan is less useful than looking at your own canopy.", "Nixa and Republic houses with young trees clog at the downspout more than they clog along the whole run. The photo of the outlet tells you which problem you have."] },
      { h2: "Storms are not a cleaning plan", paragraphs: ["The National Weather Service office in Springfield warns on thunderstorms for this part of the Ozarks. A storm can dump a season of debris at once or pull a hanger loose. Those are different jobs.", "If water pours over the front lip on a clear trough, stop cleaning as the diagnosis and look at pitch and hangers."] },
      { h2: "Guards", paragraphs: ["Guards change the clog. Seed and shingle grit still pack at the drop. We do not sell a guard as a way to stop maintenance.", "If a guard has to come off to clean, say so. Some are fastened in a way that makes a simple cleaning a longer visit."] },
      { h2: "Safety", paragraphs: ["We do not clean an eave we cannot reach safely. Steep roofs and slick valleys are a no.", "Do not climb a wet ladder after a storm to prove the gutter is full. A photo from a porch is enough to start the estimate."] },
      { h2: "Lake and ridge houses", paragraphs: ["Branson, Hollister, and Kimberling City houses still collect leaf litter, and wind adds debris that Springfield cul-de-sacs do not see. The drive is part of the estimate.", "Downspouts on Ozark slopes should discharge away from the uphill foundation. Cleaning does not fix a missing extension."] },
      { h2: "How to ask", paragraphs: ["Send the town, a photo of the stain or the packed drop, and how many stories. Say if you also see a separated corner.", "You get an estimate before the work is scheduled. There is no same-day gutter promise."] },
    ],
    faqs: [
      { q: "Is twice a year always right?", a: "No. Trees decide. A bare new roof can go longer than a Rountree bungalow." },
      { q: "Should I clean before or after the last leaves?", a: "After the main drop, then look again in spring if seed is heavy." },
      { q: "Can cleaning stop fascia rot?", a: "It can stop the overflow that starts rot. It cannot repair wood that is already soft." },
      { q: "Do you clean and repair together?", a: "When the estimate includes both." },
      { q: "Are gutter guards worth buying from you?", a: "We do not sell them." },
      { q: "What photo is enough?", a: "The outlet at the ground and the overflow line on the fascia." },
    ],
  }),
  guide({
    slug: "pressure-washing-vs-soft-washing",
    title: "Pressure Washing vs Soft Washing",
    description:
      "Pressure washing versus soft washing for Springfield concrete, vinyl, and painted wood, so the wash does not etch mortar or drive water behind siding. Send photos for an estimate.",
    h1: "When should Springfield siding be soft washed?",
    quick:
      "Use pressure on Springfield concrete. Soft-wash vinyl, painted wood, and older mortar so you do not etch the surface or force water behind laps. North walls grow mildew in this humidity. Roofs are not part of the wash. Send a photo of the material, not just the dirt.",
    image: "exterior",
    serviceSlugs: ["pressure-washing", "siding-repair", "deck-repair"],
    sourceIds: ["nws-sgf"],
    table: {
      caption: "Method by surface",
      headers: ["Surface", "Method", "Risk of the wrong tip"],
      rows: [
        ["Driveway", "Pressure", "Low, if you stay off the siding"],
        ["Vinyl", "Soft wash", "Water behind the laps"],
        ["Painted fence", "Soft or light", "Lifting dead paint"],
        ["Older brick", "Low pressure", "Etched mortar"],
        ["Roof", "Not us", "Lost granules"],
      ],
    },
    sections: [
      { h2: "Concrete can take pressure", paragraphs: ["Drives, walks, and garage aprons in Springfield and Republic are the jobs a stronger tip is for. Oil spots may need a different cleaner than mildew, and the estimate should say if they will remain.", "Keep the wand off the bottom course of siding while you do the walk. That is how a concrete job becomes a wall leak."] },
      { h2: "Vinyl and paint", paragraphs: ["Vinyl on Nixa and Battlefield houses should be washed gently. High pressure forces water up under the lap.", "Painted wood fences in Southern Hills often have coating that is already tired. A hard tip will advertise that by stripping it."] },
      { h2: "Mildew is the climate", paragraphs: ["Shaded north walls and the area under a deck stay damp. Mildew is organic. It comes back. A wash is maintenance, not a coating.", "If the paint is chalking off, washing will look worse. We would rather say so."] },
      { h2: "Brick neighborhoods", paragraphs: ["Spring Creek's brick houses from the mid-1980s, and older brick elsewhere, do not need a tip that cuts mortar. Low pressure is the point.", "We do not tuckpoint. We wash."] },
      { h2: "What we will not wash", paragraphs: ["Roofs are out. So are historic soft surfaces we cannot test safely.", "Winter washes that will freeze on the walk are delayed. There is no same-day promise."] },
      { h2: "How to ask", paragraphs: ["Name the surface and send a wide photo plus a close-up of the stain. Say if plants sit against the wall.", "The estimate names the method. That is the thing to read before you approve it."] },
    ],
    faqs: [
      { q: "Will pressure cleaning remove all stains?", a: "Mildew on a sound surface, usually. Rust and deep oil, not always." },
      { q: "Do you use a bleach mix?", a: "A diluted wash for organic growth when plants and the surface allow it. The estimate says so." },
      { q: "Can you wash a deck?", a: "Lightly, if the boards are sound." },
      { q: "Is soft washing slower?", a: "It is the correct method on siding. Speed is not the goal." },
      { q: "Will you wash before a sale?", a: "Walks and an entry, yes, if the surface can take it." },
      { q: "What about a rental?", a: "Concrete between tenants is a common add-on, not a whole-house repaint." },
    ],
  }),
  guide({
    slug: "pre-listing-repair-checklist-springfield",
    title: "Pre-Listing Repair Checklist",
    description:
      "A pre-listing repair checklist for Springfield sellers: doors, caulk, patches, gates, and rails, with trade items kept separate. Send photos for an estimate.",
    h1: "What belongs on a Springfield pre-listing repair list?",
    quick:
      "Before Springfield listing photos, fix what a camera and a first walk will notice: doors that stick, open caulk, drywall holes, a gate that drags, a loose rail. Do not hide damage. Do not expect a handyman list to replace a roofer, an electrician, or a plumber. Send the numbered list and photos for one estimate.",
    image: "presale",
    serviceSlugs: ["pre-sale-home-prep", "punch-list", "drywall-repair"],
    sourceIds: ["springfield-bds"],
    table: {
      caption: "Pre-listing sort",
      headers: ["Item", "Handyman list", "Other trade"],
      rows: [
        ["Door will not latch", "Yes", ""],
        ["Tub caulk", "Yes", ""],
        ["Active plumbing leak", "", "Plumber"],
        ["Panel problem", "", "Electrician"],
        ["Soft deck ledger", "", "Deck builder"],
        ["Scuffed wall", "Touch-up if paint matches", "Painter if the wall needs a full coat"],
      ],
    },
    sections: [
      { h2: "Start with the walk a stranger takes", paragraphs: ["Entry door, the first bath, the kitchen hardware, and the back gate. Those four catch a large share of visible small repairs in Springfield houses.", "Interior photos punish thick patches and fresh caulk smeared over mildew. Removal and a clean bead matter."] },
      { h2: "Do not promise a price lift", paragraphs: ["Nobody on this site knows what your house will sell for after a latch is fixed. Agents and appraisers have that conversation. We price the repair.", "Concealing rot or a leak is not a listing service. We will not do it."] },
      { h2: "Inspection items are a second list", paragraphs: ["Some sellers do a short list before photos and a second list after the inspection. Keep them separate so the estimate matches the moment.", "Highlight only the lines you want priced. A 40-page report is not a scope."] },
      { h2: "Neighborhood differences", paragraphs: ["Rountree trim and plaster-adjacent walls need a lighter hand than orange-peel drywall in Nixa. Say which house you have.", "Spring Creek's brick and mid-1980s hardware fail at caulk and hinges more than at the brick itself."] },
      { h2: "Timing", paragraphs: ["Accept the estimate while the date you care about is still open. We do not advertise a 24-hour rescue.", "Vacant houses need access instructions. Occupied houses need a note about people and pets."] },
      { h2: "Permits", paragraphs: ["A patch is not a permit. Opening a wall to move a bath is. Springfield Building Development Services is the city office.", "We refer licensed trades."] },
    ],
    faqs: [
      { q: "Can a listing agent email the pre-listing checklist?", a: "Yes. The seller still approves the estimate before work is scheduled." },
      { q: "Do you stage?", a: "No." },
      { q: "Will you meet the photographer?", a: "No. Finish the agreed list beforehand." },
      { q: "Should I paint everything?", a: "Not by default. Spots after patches, if the paint matches. Whole rooms are a painter." },
      { q: "What if the inspection adds a roof?", a: "Hire a roofer. Leave it off our list." },
      { q: "Are small towns included?", a: "Yes. Name the town. Travel is in the estimate." },
    ],
  }),
  guide({
    slug: "rental-turnover-checklist-springfield",
    title: "Rental Turnover Checklist",
    description:
      "A Springfield rental turnover checklist for holes, doors, caulk, and hardware between tenants, with leaks and HVAC kept for licensed trades. Send photos for an estimate.",
    h1: "What should a Springfield rental turnover list include?",
    quick:
      "A Springfield turnover list should include holes, doors that will not latch, bath and kitchen caulk, cabinet hinges, and screens. It should not include drain backups, no-cool calls, or panel work. Those go to licensed trades. Send room-by-room photos and say whether the unit is vacant.",
    image: "rental",
    serviceSlugs: ["rental-property-repairs", "drywall-repair", "door-repair"],
    sourceIds: ["springfield-bds"],
    table: {
      caption: "Turnover sort",
      headers: ["Finding", "Put it on our list", "Call someone else"],
      rows: [
        ["Anchor holes", "Yes", ""],
        ["Latch miss", "Yes", ""],
        ["Tub caulk", "Yes", ""],
        ["No hot water", "", "Plumber"],
        ["Breaker trips", "", "Electrician"],
        ["Tenant furniture still inside", "", "You, before we arrive"],
      ],
    },
    sections: [
      { h2: "Write the list by room", paragraphs: ["Number the rooms and match the photos. 'Back bedroom' is not a scope when the house has three.", "Central Springfield rentals near Phelps Grove and houses in Nixa use the same format."] },
      { h2: "Vacant means vacant", paragraphs: ["Say if someone is still living there. We do not surprise a tenant.", "Notice is your job. Lockbox instructions go in the email for that visit only."] },
      { h2: "Paint", paragraphs: ["Spot paint on patches can be part of the list if you have the paint. A full unit repaint is a painter unless the area is truly small and written that way.", "Do not expect a touch-up to erase a smoke-stained ceiling."] },
      { h2: "What not to leave behind", paragraphs: ["We haul debris from our repair, not a tenant's furniture.", "We do not do evictions, legal notices, or make-ready cleaning."] },
      { h2: "Two units", paragraphs: ["A duplex can be one trip if both lists arrive together.", "We do not sell a monthly portfolio contract."] },
      { h2: "Trades", paragraphs: ["Springfield Building Development Services treats plumbing and electrical changes as trade work. A handyman turnover does not include them.", "If we find an active leak, we stop that item and tell you."] },
    ],
    faqs: [
      { q: "Can you start from photos?", a: "Yes. That is the usual way for an out-of-town owner." },
      { q: "Will you send completion photos?", a: "If you ask." },
      { q: "Do you rekey locks?", a: "We can install a lockset you bought. Re-keying is a locksmith." },
      { q: "How fast is a turn?", a: "After the estimate is accepted. No promised vacancy date." },
      { q: "Are Section 8 or other programs different?", a: "The repair list is the same. Paperwork for a program is yours." },
      { q: "What if damage is large?", a: "We price what is in scope. We do not write the claim." },
    ],
  }),
  guide({
    slug: "permit-springfield-greene-christian",
    title: "Do You Need a Permit in Springfield?",
    description:
      "How Springfield, Greene County, and Christian County split building permits, and which small repairs are still not a permit. Send photos for an estimate.",
    h1: "Do you need a permit for a small repair?",
    quick:
      "A door adjustment, a drywall patch, or a recaulk is not the same project as a new circuit, a moved drain, or a deck rebuild. Inside Springfield, Building Development Services handles permits and trade certifications. Unincorporated Greene and Christian counties publish their own building rules. We do not pull permits, and we refer licensed trade work.",
    image: "springfield",
    serviceSlugs: ["small-home-repairs", "deck-repair", "bathroom-updates"],
    sourceIds: ["springfield-bds", "greene-building", "christian-building"],
    table: {
      caption: "Where to ask, checked December 1, 2026",
      headers: ["Place", "Office", "What their page says"],
      rows: [
        ["Springfield city", "Building Development Services", "Permits for most construction, additions, remodeling, and trade work"],
        ["Unincorporated Greene", "Resource Management", "2012 International Codes, no same-day permits"],
        ["Unincorporated Christian", "Resource Management in Ozark", "In-person applications, 2012 IBC and IRC"],
        ["Lawrence County, unincorporated", "County planning page", "No county building code; septic permits still exist"],
      ],
    },
    sections: [
      { h2: "Springfield city limits", paragraphs: ["Building Development Services says permits are required for nearly all new construction, additions, remodeling, or repair, including mechanical, electrical, and plumbing, and that some work is exempt. The exemption is their call, not ours.", "Trade certifications for electrical, plumbing, gas, and mechanical work are part of what that department monitors. A handyman punch list does not include those trades."] },
      { h2: "Greene County outside the cities", paragraphs: ["Resource Management on Boonville publishes building regulations for unincorporated Greene County and states that it does not issue same-day permits or same-day inspections.", "Republic, Battlefield, Willard, and the other cities can have their own rules inside their limits. The county page is not a city hall."] },
      { h2: "Christian County", paragraphs: ["The county building office is in Ozark and says unincorporated permits are applied for in person. It cites the 2012 IBC and IRC.", "Nixa, Ozark, Clever, Highlandville, Sparta, Billings, and Fremont Hills are cities. Fremont Hills is not a Springfield neighborhood."] },
      { h2: "Farther counties", paragraphs: ["Bolivar publishes a city building department that includes sheds and accessory structures. Taney County lists residential permits and accessory buildings over 100 square feet. Stone County posts a planning packet in Galena.", "Lawrence County says unincorporated land has no building code and still requires septic permits. Dallas and Webster counties did not publish a building department we could confirm. Ask locally. Do not treat silence as legal advice."] },
      { h2: "Decks are the common border", paragraphs: ["Replacing a soft board on a sound frame is a repair. A new deck or a failed ledger is a build, and Christian County even publishes a deck handout.", "We repair. We do not pull the permit for a rebuild."] },
      { h2: "How we handle the line", paragraphs: ["If your photos show trade or structural work, the email says so and we do not price it as a handyman item.", "Bring the address. City versus county is an address question."] },
    ],
    faqs: [
      { q: "Can you tell me I do not need a permit?", a: "No. We can point to the office. The office decides." },
      { q: "Does a drywall patch need a permit?", a: "Ordinary patches are repairs. We still refer work that opens wiring or plumbing." },
      { q: "Who do I call in Springfield?", a: "Building Development Services. The page lists the Busch Building and the permit desk." },
      { q: "Are you licensed as a plumber or electrician?", a: "No. Missouri does not make us a stand-in for those trades, and we do not claim a license we do not have." },
      { q: "What if I already started?", a: "Stop and call the office if the work is the kind they permit. We will not finish an illegal trade install." },
      { q: "Do rules change?", a: "Yes. This page was checked against the linked offices on December 1, 2026. Read the current page before you build." },
    ],
  }),
];

export default guidesRest;
