import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb", 
    },
  },
  images: {
    domains: [
      "flagcdn.com",
      "ipapi.co",
      "img.money.co.uk",
      "picsum.photos",
      "a0.muscache.com",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "a0.muscache.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
