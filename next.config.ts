import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static marketing site: export plain files that any static host can
  // serve, with no Next.js runtime required.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
