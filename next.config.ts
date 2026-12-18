import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.sunlynksolar.com",
        pathname: "/**",
      },
    ],
  },
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/services", destination: "/solutions/solar-amc", permanent: true },
      { source: "/solar-amc", destination: "/solutions/solar-amc", permanent: true },
      { source: "/solutions/homes", destination: "/solutions/residential", permanent: true },
      { source: "/solutions/on-grid-solar", destination: "/on-grid-solar", permanent: true },
      { source: "/solutions/hybrid-solar", destination: "/hybrid-solar", permanent: true },
    ];
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
