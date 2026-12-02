import { staticPage } from "@/lib/static-page";

const page = staticPage("/how-it-works/");
export const metadata = page.metadata;
export default function Page() {
  return page.page;
}
