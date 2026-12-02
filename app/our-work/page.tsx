import { staticPage } from "@/lib/static-page";

const page = staticPage("/our-work/");
export const metadata = page.metadata;
export default function Page() {
  return page.page;
}
