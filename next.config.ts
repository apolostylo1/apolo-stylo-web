import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Fotos de productos subidas al bucket público "productos" de Supabase.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/productos/**",
      },
    ],
  },
};

export default nextConfig;
