import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/PortaolioAre",
  assetPrefix: "/PortaolioAre/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
