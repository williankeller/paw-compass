export function websiteJsonLd(base: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PawCompass",
    url: base,
  };
}

export function organizationJsonLd(base: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PawCompass",
    url: base,
    logo: `${base}/images/logo/pawcompass-logo.png`,
  };
}
