import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 is used by the screenshots in the Projects carousel, so they stay sharp.
    qualities: [75, 90],
  },
};

export default nextConfig;
