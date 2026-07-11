import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  },
};

export default nextConfig;
