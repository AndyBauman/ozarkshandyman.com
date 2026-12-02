import { staticPage } from "@/lib/static-page";

const page = staticPage("/thank-you/");
export const metadata = page.metadata;
export default function Page() {
  return page.page;
}
