import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/privatedesertsafari",
  assetPrefix: "/privatedesertsafari",
  trailingSlash: true,
  images: { unoptimized: true },

  // Production hardening: do not publish browser source maps or framework headers.
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  compress: true,

  // Keep production browser bundles clean of development logging.
  compiler: {
    removeConsole: {
      exclude: ["error"]
    }
  }
};

export default nextConfig;
