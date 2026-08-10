import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    // Linting is run separately in CI via `npm run lint`.
    ignoreDuringBuilds: false,
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "recharts", "framer-motion"],
  },
  images: {
    // Serve the smallest format each browser supports.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
