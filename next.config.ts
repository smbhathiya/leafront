import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/api/export": ["./components/templates/**/*", "./lib/templates/types.ts", "./LICENSE"],
  },
};

export default nextConfig;
