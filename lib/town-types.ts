export type Faq = { q: string; a: string };

export type TownDeep = {
  quick: string;
  landmarks: string[];
  housingEra: string;
  repairs: { name: string; reason: string }[];
  paragraphs: string[];
  faqs: Faq[];
  /** Extra local sentences for town × service pages. Priority towns only. */
  angles?: Record<string, string>;
};
