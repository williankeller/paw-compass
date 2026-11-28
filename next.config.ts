import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PawCompass 1.0 was a pet-places directory, retired in Sept 2026. Its
  // indexed URLs go to the closest living page instead of a 404.
  async redirects() {
    return [
      { source: "/pet-places", destination: "/", permanent: true },
      { source: "/place/:slug*", destination: "/", permanent: true },
      { source: "/discover/:slug*", destination: "/guides", permanent: true },
      { source: "/city/:slug*", destination: "/", permanent: true },
      { source: "/add-new-place", destination: "/", permanent: true },
      { source: "/category/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
