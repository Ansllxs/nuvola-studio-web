import type { NextConfig } from "next";

const config: NextConfig = {
  // Next dev rejects unknown dynamic paths before rendering the 404 in export mode.
  output: process.env.NODE_ENV === "development" ? undefined : "export",
  experimental: { globalNotFound: true },
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default config;
