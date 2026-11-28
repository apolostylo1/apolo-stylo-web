import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite compilar en otra carpeta sin pisar la del servidor de desarrollo.
  distDir: process.env.NEXT_DIST_DIR || ".next",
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
