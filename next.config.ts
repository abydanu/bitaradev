import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.6"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80, 85],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.bitaradev.web.id" }],
        destination: "https://bitaradev.web.id/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;