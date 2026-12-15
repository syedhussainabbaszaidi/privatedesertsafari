import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/smartpointtourism",
  assetPrefix: "/smartpointtourism",
  trailingSlash: true,
  images: { unoptimized: true }
};

export default nextConfig;
