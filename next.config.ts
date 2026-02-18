import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.CLOUDFRONT_URL?.split("://")[1] || "**",
      },
    ],
  },
};

export default nextConfig;
