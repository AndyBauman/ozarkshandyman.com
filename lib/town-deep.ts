import { groupA } from "./deep/group-a";
import { groupB } from "./deep/group-b";
import { groupC } from "./deep/group-c";
import { groupC2 } from "./deep/group-c2";
import { groupD } from "./deep/group-d";
import { groupE } from "./deep/group-e";
import type { TownDeep } from "./town-types";

export const townDeep: Record<string, TownDeep> = {
  ...groupA,
  ...groupB,
  ...groupC,
  ...groupC2,
  ...groupD,
  ...groupE,
};

export function requireTownDeep(slug: string): TownDeep {
  const deep = townDeep[slug];
  if (!deep) throw new Error(`Missing town deep content for ${slug}`);
  return deep;
}
