import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawcompass.com";

// Third-party tags are opt-in through env vars, so forks and local dev send
// nothing to anyone. Both only load in production builds.
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;
const IMPACT_UTT_ID = process.env.NEXT_PUBLIC_IMPACT_UTT_ID;
const isProd = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PawCompass: Straight answers and tools for pet owners",
    template: "%s | PawCompass",
  },
  description:
    "Free pet care answers and tools: which foods are safe for dogs and cats, pet years to human years, and profiles for your companions. Checked against veterinary sources.",
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    siteName: "PawCompass",
    images: ["/images/logo/pawcompass-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PawCompass: Straight answers and tools for pet owners",
    description:
      "Which foods are safe for dogs and cats, pet years to human years, and more. Checked against veterinary sources.",
    images: ["/images/logo/pawcompass-logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Impact (affiliate network) site verification. Their scanner expects
            the value attribute, so it is spread past TypeScript's meta typing.
            React 19 hoists meta tags rendered here into the head. */}
        <meta
          name="impact-site-verification"
          {...{ value: "6f337c5e-fa6f-4789-a001-00919b429138" }}
        />
        {/* Compiled Bootstrap + theme bundle carried over from the Laravel build. */}
        <link rel="stylesheet" href="/css/styles.css" precedence="default" />
        {/* PawCompass colorful/playful overrides, must load after styles.css. */}
        <link rel="stylesheet" href="/css/custom.css" precedence="default" />
        <header className="header">
          <SiteHeader />
        </header>
        <main className="main">{children}</main>
        <footer className="footer">
          <SiteFooter />
        </footer>
        <BootstrapClient />
        {isProd && GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        {isProd && IMPACT_UTT_ID && (
          // Impact (Chewy affiliate) Universal Tracking Tag: loads the UTT and
          // records a page impression.
          <Script id="impact-utt" strategy="afterInteractive">
            {`(function(i,m,p,a,c,t){c.ire_o=p;c[p]=c[p]||function(){(c[p].a=c[p].a||[]).push(arguments)};t=a.createElement(m);var z=a.getElementsByTagName(m)[0];t.async=1;t.src=i;z.parentNode.insertBefore(t,z)})('https://utt.impactcdn.com/${IMPACT_UTT_ID}.js','script','impactStat',document,window);impactStat('trackImpression');`}
          </Script>
        )}
      </body>
    </html>
  );
}
