import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF (~20% menor) para navegadores compatíveis, WebP como fallback.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  experimental: {
    // Importação de roteiros e backups. A Vercel aceita até 4,5 MB.
    serverActions: { bodySizeLimit: "4mb" },
  },
};

export default nextConfig;
