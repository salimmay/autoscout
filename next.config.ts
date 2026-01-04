import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.automobile.tn',
      },
      {
        protocol: 'https',
        hostname: 'baniola.tn',
      },
      {
        protocol: 'https',
        hostname: '**.sparkauto.tn',
      },
      {
        protocol: 'https',
        hostname: 'autocentral.tn',
      },
      {
        protocol: 'https',
        hostname: '**.automax.tn',
      },
    ],
  },
};

export default nextConfig;