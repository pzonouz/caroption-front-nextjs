import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    cpus: 1,
  },
  // turbopack: {
  //
  //   root: "/home/peyman/projects/pzonouz-caroption-frontend-nextjs-mui",
  // },
  typescript: {
    ignoreBuildErrors: true,
  },
  allowedDevOrigins: ["192.168.1.105", "192.168.122.1"],
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "",
        pathname: "/media/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "",
        pathname: "/null/**",
      },
      {
        protocol: "https",
        hostname: "caroptionshop.ir",
        port: "",
        pathname: "/media/**",
      },
    ],
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;
