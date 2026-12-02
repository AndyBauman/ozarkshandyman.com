import Link from "next/link";

export default function NotFound() {
  return (
    <article className="doc">
      <h1>Page not found</h1>
      <p>That address is not on this site. The service list and the town list are the useful places to start.</p>
      <p>
        <Link href="/services/">Services</Link> · <Link href="/areas/">Areas</Link> · <Link href="/contact/">Request an estimate</Link>
      </p>
    </article>
  );
}
