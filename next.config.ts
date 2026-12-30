import type { NextConfig } from "next";

const api = process.env.VERCEL_ENV === "production"
  ? "https://api.lupea.app:8443/api"
  : process.env.NEXT_PUBLIC_STRAPI_API_URL ?? "http://localhost:1337/api";

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_LUPEA_API_URL: api },
  async rewrites() {
    if (!api || new URL(api).origin !== "https://api.lupea.app:8443") return [];
    return [{ source: "/uploads/:path*", destination: "https://api.lupea.app:8443/uploads/:path*" }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.lupea.app",
        port: "8443",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "peaceful-acoustics-7f7ce4f047.media.strapiapp.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
        port: "",
        pathname: "/api/portraits/**",
      },
    ],
  },
};

export default nextConfig;
