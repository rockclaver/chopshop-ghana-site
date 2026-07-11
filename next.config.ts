import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "chopshopgh.com",
        pathname: "/storage/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
