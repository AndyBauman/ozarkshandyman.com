"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/services/", label: "Services" },
  { href: "/areas/", label: "Areas" },
  { href: "/guides/", label: "Guides" },
  { href: "/how-it-works/", label: "How it works" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Estimate" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-bar">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            OH
          </span>
          <span>Ozarks Handyman</span>
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
