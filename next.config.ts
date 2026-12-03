import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Vercel image optimization quota is exhausted (402); serve originals directly.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
