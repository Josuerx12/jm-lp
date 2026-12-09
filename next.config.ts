import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF (~20% menor) para navegadores compatíveis, WebP como fallback.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
};

export default nextConfig;
