import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  logging: {
    incomingRequests: false,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
