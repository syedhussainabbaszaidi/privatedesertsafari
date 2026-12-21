import type { NextConfig } from "next";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "/privatedesertsafari").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },

  // Production hardening
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  compress: true,

  compiler: {
    removeConsole: {
      exclude: ["error"],
    },
  },
};

export default nextConfig;
