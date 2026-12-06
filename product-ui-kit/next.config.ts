import type { NextConfig } from "next";

// The playground for the kit. Nothing here ships to a demo: copy kit/ (and a sample, if useful) into the demo's own app.
const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keeps screenshots clean; errors still show
  devIndicators: false,
};

export default config;
