import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "viz95ru4x3.ufs.sh",
      },
    ],
  },
};

export default nextConfig;
