import type { ServiceInfo } from "./content-types";

const towns = ["springfield", "nixa", "ozark", "republic", "branson", "willard"];
const updated = "2026-12-01";

function base(partial: Omit<ServiceInfo, "updated" | "townSlugs"> & { townSlugs?: string[] }): ServiceInfo {
  return { updated, townSlugs: partial.townSlugs ?? towns, ...partial };
}

export const servicesB: ServiceInfo[] = [
  base({
    slug: "drywall-repair",
    name: "Drywall Repair",
    keyword: "Drywall repair Springfield MO",
    title: "Drywall Repair Springfield MO | Ozarks Handyman",
    description:
      "Drywall repair in Springfield, MO for holes, nail pops, cracks, and ceiling spots, with an honest note on texture match. Send photos for an estimate.",
    quick:
      "Drywall repair in Springfield patches holes, nail pops, seam cracks, and ceiling spots, then blends common orange-peel or knockdown texture as far as a small patch allows. A perfect invisible match is not always possible. Send a wide photo and a close-up for an email estimate before any work is scheduled.",
    image: "drywall",
    paragraphs: [
      "Drywall repair is one of the clearest handyman jobs in Springfield because the damage is visible and the scope can be photographed. A doorknob hole in a Nixa bedroom, a nail pop in a stairwell, and a ceiling stain after a leak was already fixed are different patches, but they are all patches.",
      "Texture is the part people underestimate. Orange peel in a 1990s Republic house can be spotted in. A skip-trowel ceiling or a wall that was skimmed once already may still show the repair at a raking angle. We say that before we start.",
      "Cracks that return at the same door corner sometimes mean the house is moving, not that the last patch was lazy. We repair the crack and we do not call it a structural repair. If the door is also out of square, that goes in the note.",
      "Water stains get primed only after the leak is actually fixed. Painting over an active drip is how a ceiling gets a second stain. We will ask what stopped the water.",
      "Dust control is ordinary care: floor covered, furniture moved or draped, sanding vacuumed. It is not a hazmat containment. If you need that, say so and we may not be the right trade.",
      "Springfield Building Development Services is not involved in a hole patch. It is involved if the work opens electrical or becomes a reconfiguration. We refer those.",
    ],
    included: ["Doorknob and anchor holes", "Nail pops and loose tape", "Corner and seam cracks", "Ceiling stains after the leak is fixed", "Orange peel and knockdown blending", "Small ceiling patches", "Garage and mudroom walls", "Rental turnover holes", "Patches around a removed TV mount", "Skim touch-ups before paint", "Access from a hallway or bedroom", "Primer on the patch"],
    excluded: ["Whole-room skim coat as a plaster restoration", "Mold remediation", "Active leak repair in the roof or pipe", "Matching a custom artistic texture", "Opening walls for wiring"],
    priceFactors: ["Hole size and whether it needs a backer", "Ceiling versus wall", "Texture type", "How many rooms", "Paint after the patch", "Height and furniture in the way"],
    compare: { caption: "Patch versus replace the sheet", headers: ["Damage", "Patch", "New sheet"], rows: [["Fist-size hole", "Backer and mud", "Unnecessary"], ["Crack along a taped seam", "Retape and finish", "Rarely"], ["Soft, sagging ceiling", "No", "After the leak and the board are dealt with"], ["Whole wall of failed texture", "Poor result", "Skim or new board by a finisher"]] },
    faqs: [
      { q: "How much does drywall repair cost in Springfield?", a: "We do not publish a rate card. A small hole is a different job from a ceiling with texture. Photos produce the estimate. National roundups are not our price." },
      { q: "Can you match orange peel?", a: "On a modest patch, usually well enough for a lived-in room. A critical raking light in a foyer may still show it." },
      { q: "Do you repair ceilings?", a: "Yes, when the board is sound and the leak is over. Sagging board is a replacement of that area." },
      { q: "Will you paint the patch?", a: "Primer, yes. Color match of a whole wall is an interior paint touch-up and should be on the list if you want it." },
      { q: "Can landlords send turnover holes?", a: "Yes. Label each room." },
      { q: "Do cracks mean foundation failure?", a: "Not by themselves. We repair drywall. A foundation opinion is a different inspection." },
      { q: "How long does mud take?", a: "Small patches can finish in one visit. Larger builds need drying time and may be a second stop. The estimate says which." },
      { q: "Do you work in Rountree plaster houses?", a: "Only where the surface is already drywall or the patch is small and stable. Full plaster restoration is another trade." },
      { q: "What about popcorn ceilings?", a: "We do not scrape popcorn. A small spot repair is possible only if the texture is still sound and you accept a visible difference." },
      { q: "What photos help?", a: "The whole wall and a close-up, with a coin or a hand in frame if the hole's size is unclear." },
    ],
    related: ["interior-paint-touchups", "punch-list", "rental-property-repairs", "small-home-repairs"],
  }),
  base({
    slug: "door-repair",
    name: "Door Repair",
    keyword: "Door repair Springfield MO",
    title: "Door Repair Springfield MO | Ozarks Handyman",
    description:
      "Door repair in Springfield, MO for sticking doors, loose hinges, strikes, and weatherstrip. New prehung units are quoted only when repair will not hold. Send photos for an estimate.",
    quick:
      "Door repair in Springfield fixes sticking, sagging, and latches that miss, which humidity and loose hinges cause all over the Ozarks. Longer screws into the stud and a strike move solve many doors. A warped slab or a rotten exterior frame is a replacement. Email a photo of the whole door and the hinge side.",
    image: "door",
    paragraphs: [
      "Ozarks humidity swells wood and paint-stacked doors from June through September, then the same door may rattle in January. That pattern shows up in Springfield bungalows and in new Nixa prehungs. The fix is usually the hinge and the strike, not a new door.",
      "A common failure is short factory screws in the top hinge. They hold in the jamb, not the stud, and the door sags. Three-inch screws into the stud pull it back. Planing the top is the last resort on a decent slab.",
      "Exterior doors get weatherstrip and a threshold adjustment when the daylight shows at the bottom. If the frame is rotten, we stop. That is a replacement and may be a permitted opening in your city.",
      "Bi-folds and closet doors are in scope: pivots, tracks, and alignment. Pocket doors are in scope only when the hardware is reachable without demolishing the wall.",
      "We can swap a knob or a deadbolt you bought, on the existing bore. Re-keying a lock by code, and any lock that is a security system, is a locksmith.",
      "Say if the door is the only exit from a room. We will not leave you without a way to close up for the night if a repair turns into a replacement that has to be ordered.",
    ],
    included: ["Hinge screws into the stud", "Strike plate moves", "Knob and lever swaps on existing bores", "Weatherstrip", "Threshold adjustments", "Bi-fold pivots and tracks", "Door stops and silent bumpers", "Casing that has pulled loose", "A note when the slab is warped", "Several doors on one list", "Exterior sweeps", "Latch alignment"],
    excluded: ["New prehung installation as a default", "Lock re-key and electronic access systems", "Rotten frame replacement", "Fire-door certification", "Garage door openers and springs"],
    priceFactors: ["How many doors", "Interior versus exterior", "Whether parts must be ordered", "Paint on a planed edge", "Access and whether the door is an only exit", "Travel"],
    compare: { caption: "Repair versus replace a door", headers: ["Symptom", "Repair", "Replace"], rows: [["Sags and rubs the latch side", "Long screws and strike", "Not yet"], ["Warped slab, gap changes as it closes", "Unlikely to hold", "New slab or prehung"], ["Rotten exterior frame", "No", "New frame, ask the city about the opening"], ["Bi-fold off the pivot", "Yes", "Only if the door is broken"]] },
    faqs: [
      { q: "Why do Springfield doors stick in summer?", a: "Humidity swells wood and painted edges. Winter heat shrinks them. Hinges and strikes are the first adjustment." },
      { q: "Can you plane a door?", a: "If hardware will not solve it and the slab is solid. The raw edge needs paint after, or it will swell again." },
      { q: "Do you replace exterior doors?", a: "Only when repair is dishonest. Many of those jobs belong with a door installer, and some need a permit." },
      { q: "Can you do a whole-house tune-up?", a: "Yes. That is a better visit than one door." },
      { q: "What about a door that will not latch?", a: "Usually the strike is in the wrong place or the latch is worn. Both are repairs." },
      { q: "Do you fix storm doors?", a: "Closers, screens, and sweeps, yes. A bent frame often is not worth it." },
      { q: "Will you work in rentals?", a: "Yes. Tell us if a tenant is home." },
      { q: "Can you match an old knob?", a: "We install the one you provide or a common replacement. Antique restoration is not the job." },
      { q: "What photos?", a: "Door closed, the rub mark, the hinge screws, and the strike." },
      { q: "Is a garage door included?", a: "The pedestrian door, yes. Torsion springs and openers, no. Those injure people when they are guessed at." },
    ],
    related: ["window-repair", "trim-molding", "punch-list", "small-home-repairs"],
  }),
  base({
    slug: "fence-repair",
    name: "Fence Repair",
    keyword: "Fence repair Springfield MO",
    title: "Fence Repair Springfield MO | Ozarks Handyman",
    description:
      "Fence repair in Springfield, MO for gates, pickets, loose rails, and leaned sections after wind or wet soil. Full replacements are referred when posts are rotten. Send photos for an estimate.",
    quick:
      "Fence repair in Springfield puts gates back in line, replaces pickets and rails, and braces a section whose posts are still sound. Wind and wet soil are the usual causes on open lots in Republic, Willard, and Battlefield. If the posts are rotten, that section is a rebuild. Email a photo down the run.",
    image: "fence",
    paragraphs: [
      "A gate that drags is the most common fence call from Springfield to Nixa. The hinge post leans, the latch misses, and someone has been lifting the gate for a year. A brace and new hinges fix that when the post in the ground is still solid.",
      "Wet springs and clay-heavy Ozarks yards move posts. We do not need a soil lab to see a post that rocks. If it rocks, resetting or replacing that post is the repair. Shimming the latch again is not.",
      "New cedar next to grayed cedar will not match. We will say so. Stain is your choice after the wood dries, and we do not promise a color match.",
      "Storms lay a section flat. One section with sound neighbors is a repair. A whole line on the ground is a fence company. Send the length.",
      "Chain link is case by case: a gate latch, yes. A new commercial enclosure, no. We focus on wood privacy and picket fences around houses.",
      "Property lines are yours to know. We will not set a fence on a neighbor's side of a line you are unsure about.",
    ],
    included: ["Gate bracing and hinge replacement", "Latch alignment", "Picket and board replacement", "Rail sistering when the post is good", "One or two post replacements", "Cap boards", "Storm-damaged sections of limited length", "Pet-damaged lower boards", "Hardware upgrades you supply", "A clear no when the line should be replaced"],
    excluded: ["Whole-yard new fences", "Masonry columns", "Electric gates", "Surveying the property line", "Farm fencing by the acre"],
    priceFactors: ["Number of posts that must come out of the ground", "Gate size", "Board style and whether it is still sold", "Access for digging", "Dumping the old wood", "Travel to outlying towns"],
    compare: { caption: "Repair versus a new fence", headers: ["Condition", "Repair", "Replace"], rows: [["Gate drags, posts solid", "Brace and hardware", "No"], ["One rotten end post", "That post", "Not the whole yard"], ["Most posts soft at the soil", "No", "New fence"], ["Boards gray but straight", "Optional pickets", "Not required"]] },
    faqs: [
      { q: "Can you fix a sagging gate in Springfield?", a: "Yes, if the hinge post is sound. Photos of the post at the ground decide it." },
      { q: "Will new boards match?", a: "In size, often. In color, not until they weather or you stain them." },
      { q: "Do you set posts in concrete?", a: "When a post is replaced, yes, unless the existing footing can be reused honestly." },
      { q: "What about HOA fences?", a: "You get the material approved. We install the repair you were allowed to make." },
      { q: "Can you repair a fence after wind in Republic?", a: "Sections and gates, yes. A flattened yard, no." },
      { q: "Do you repair fences in Branson?", a: "Yes, on house lots, with the drive in the estimate." },
      { q: "Who hauls old boards?", a: "We can include haul-away of the pieces we remove. A pile you already made is extra and must be in the email." },
      { q: "Is a leaning fence dangerous?", a: "It can fall. Send the photo and do not prop it with something that will hurt someone." },
      { q: "Do you paint or stain?", a: "Not as part of a wet repair. Stain after the wood dries, as a separate ask." },
      { q: "What photos?", a: "The gate, both posts, and a view down the damaged run." },
    ],
    related: ["deck-repair", "siding-repair", "pressure-washing", "small-home-repairs"],
  }),
];
