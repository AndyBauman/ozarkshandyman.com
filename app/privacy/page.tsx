import { staticPage } from "@/lib/static-page";

const page = staticPage("/privacy/");
export const metadata = page.metadata;
export default function Page() {
  return page.page;
}
