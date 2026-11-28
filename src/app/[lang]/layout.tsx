import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";
import I18nProvider from "@/components/I18nProvider";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { LOCALES, LOCALE_INFO } from "@/lib/i18n";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import { clientMessages } from "@/lib/messages";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawcompass.com";

// Third-party tags are opt-in through env vars, so forks and local dev send
// nothing to anyone. Both only load in production builds.
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;
const IMPACT_UTT_ID = process.env.NEXT_PUBLIC_IMPACT_UTT_ID;
const isProd = process.env.NODE_ENV === "production";

export function generateStaticParams() {
  return LOCALES.map((l) => ({ lang: LOCALE_INFO[l].segment }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const alternates = localeAlternates(locale, "/");
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.siteTitle, template: "%s | PawCompass" },
    description: t.meta.siteDescription,
    manifest: "/manifest.json",
    openGraph: {
      ...alternates.openGraph,
      type: "website",
      siteName: "PawCompass",
      images: ["/images/logo/pawcompass-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.siteTitle,
      description: t.meta.twitterDescription,
      images: ["/images/logo/pawcompass-logo.png"],
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, t } = await getI18n();
  return (
    <html lang={locale}>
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
        <I18nProvider locale={locale} messages={clientMessages(t)}>
          <header className="header">
            <SiteHeader />
          </header>
          <main className="main">{children}</main>
          <footer className="footer">
            <SiteFooter />
          </footer>
        </I18nProvider>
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
