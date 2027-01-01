import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  logging: {
    incomingRequests: false,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
