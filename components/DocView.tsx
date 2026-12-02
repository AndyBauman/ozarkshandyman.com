import Image from "next/image";
import Link from "next/link";
import { EstimateForm } from "./EstimateForm";
import type { Doc } from "@/lib/content-types";
import { photos } from "@/lib/images";
import { processSteps, scopeLine, site } from "@/lib/site";
import { sourceById } from "@/lib/sources";

export function DocView({ doc }: { doc: Doc }) {
  const photo = doc.image ? photos[doc.image] : undefined;
  return (
    <article className="doc">
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          {doc.crumbs.map((crumb, index) => (
            <li key={crumb.href}>
              {index < doc.crumbs.length - 1 ? <Link href={crumb.href}>{crumb.name}</Link> : <span aria-current="page">{crumb.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <h1>{doc.h1}</h1>
      {doc.kind === "home" ? (
        <ul className="trust">
          <li>Send photos. Get a clear estimate before work.</li>
          <li>Small jobs and punch lists are welcome.</li>
          <li>Serving Springfield and 30+ Ozarks towns.</li>
        </ul>
      ) : null}
      {photo ? (
        <div className="hero-photo">
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 800px) 100vw, 760px" priority={doc.path === "/"} />
        </div>
      ) : null}
      {doc.blocks.map((block, index) => {
        if (block.type === "quick") {
          return (
            <p className="quick-answer" key={index}>
              {block.text}
            </p>
          );
        }
        if (block.type === "h2") return <h2 key={index}>{block.text}</h2>;
        if (block.type === "p") return <p key={index}>{block.text}</p>;
        if (block.type === "ul") {
          return (
            <ul key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "table") {
          return (
            <table key={index}>
              <caption>{block.caption}</caption>
              <thead>
                <tr>
                  {block.headers.map((header, headerIndex) => (
                    <th key={headerIndex} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        if (block.type === "faq") {
          return (
            <div className="faq-list" key={index}>
              {block.items.map((faq) => (
                <details key={faq.q} open>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          );
        }
        if (block.type === "links") {
          return (
            <nav className="link-list" key={index} aria-label={block.title}>
              <h2>{block.title}</h2>
              <ul>
                {block.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          );
        }
        if (block.type === "scope") return <p className="scope" key={index}>{scopeLine}</p>;
        if (block.type === "steps") {
          return (
            <ol className="steps" key={index}>
              {processSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          );
        }
        if (block.type === "sources") {
          return (
            <section className="sources" key={index}>
              <h2>Sources</h2>
              <ul>
                {block.ids.map((id) => {
                  const source = sourceById[id];
                  if (!source) return null;
                  return (
                    <li key={id}>
                      <a href={source.url}>{source.title}</a> — {source.publisher}. Accessed {source.accessed}.
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        }
        if (block.type === "form") {
          return <EstimateForm key={index} heading={block.heading} city={block.city} service={block.service} />;
        }
        return null;
      })}
      <p className="updated">Updated {doc.updated}. {site.name}.</p>
    </article>
  );
}
