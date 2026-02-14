import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sporton-be-production-0ce5.up.railway.app",
        pathname: "/uploads/**"
      }
    ],
  },
  /* config options here */
};

export default nextConfig;
