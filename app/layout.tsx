import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { StickyCta } from "@/components/StickyCta";
import { businessGraph } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: "%s" },
  description: site.description,
  applicationName: site.name,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <JsonLd data={businessGraph()} />
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <StickyCta />
        <Script id="statcounter-config" strategy="afterInteractive">
          {`var sc_project=${site.statcounter.project};var sc_invisible=1;var sc_security="${site.statcounter.security}";`}
        </Script>
        <Script src="https://www.statcounter.com/counter/counter.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
