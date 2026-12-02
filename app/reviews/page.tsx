import { staticPage } from "@/lib/static-page";

const page = staticPage("/reviews/");
export const metadata = page.metadata;
export default function Page() {
  return page.page;
}
